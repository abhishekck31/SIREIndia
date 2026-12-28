from contextlib import contextmanager
from datetime import date, datetime, time
from io import BytesIO
from unittest.mock import patch

from django.conf import settings
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management.base import BaseCommand, CommandError
from django.utils import timezone
from PIL import Image, ImageDraw

from portal import rules, services
from portal.models import Account, PlanKind, PlanRequest, Proof

PASSWORD = "sample-demo-123"
CARD = [("Ramesh K.", 5000, 2), ("Lakshmi S.", 2000, 2), ("Manjunath B.", 1000, 1), ("Savitha R.", 10000, 2), ("Basavaraj H.", 3000, 1)]
INCOME = [("Suma N.", 200000, 11), ("Girish P.", 500000, 5), ("Naveen S.", 1000000, 8), ("Kavitha M.", 100000, 18)]


def sample_screenshot(amount: int, transaction_id: str) -> SimpleUploadedFile:
    picture = Image.new("RGB", (720, 1280), "#f8fafc")
    draw = ImageDraw.Draw(picture)
    draw.rectangle((0, 0, 720, 130), fill="#334155")
    draw.ellipse((290, 210, 430, 350), fill="#16a34a")
    draw.line((325, 282, 352, 308, 398, 254), fill="white", width=12)
    for y, size, words in [
        (45, 34, "SAMPLE PAYMENT"), (400, 44, "Payment successful"), (490, 84, f"Rs {amount:,}"),
        (700, 32, "Paid to: SIRE India (Sample)"), (780, 32, f"Transaction ID: {transaction_id}"), (1120, 40, "NOT A REAL PAYMENT"),
    ]:
        draw.text((360, y), words, fill="white" if y < 130 else "#0f172a", font_size=size, anchor="ma")
    out = BytesIO()
    picture.save(out, "PNG")
    return SimpleUploadedFile("sample.png", out.getvalue(), "image/png")


class Command(BaseCommand):
    help = "Fill an empty local database with made-up customers, as they would look on 11 Feb 2027."

    @contextmanager
    def on(self, day: date):
        """Do something as if it were 10:30 AM on that day, so the history reads right."""
        moment = timezone.make_aware(datetime.combine(day, time(10, 30)))
        with patch.object(rules, "today", return_value=day), patch.object(timezone, "now", return_value=moment):
            yield

    def start(self, admin: Account, name: str, kind: str, amount: int, on: date) -> Account:
        with self.on(on):
            services.request_plan(kind, amount, name, "+919999999999")
            request = PlanRequest.objects.latest("pk")
            customer, _ = services.approve_request(admin, request.pk, None, "")
        customer.set_password(PASSWORD)
        customer.must_change_password = False
        customer.save()
        return customer

    def pay(self, admin: Account, customer: Account, instalment, on: date, accept: bool = True):
        transaction_id = f"SAMPLE{on:%Y%m%d}{customer.login_id[-2:]}"
        with self.on(on):
            services.send_proof(customer, instalment, transaction_id, sample_screenshot(instalment.amount, transaction_id))
            if accept:
                services.accept_proof(admin, Proof.objects.latest("pk").pk, on)

    def handle(self, **options):
        if not settings.DEBUG:
            raise CommandError("Sample customers are for local development only (DEBUG=1).")
        if Account.objects.exists():
            raise CommandError("The database already has accounts. Use an empty one.")
        admin = Account(login_id="office", role=Account.ADMIN, name="Office")
        admin.set_password(PASSWORD)
        admin.save()

        for name, amount, paid in CARD:
            customer = self.start(admin, name, PlanKind.CARD, amount, date(2027, 1, 3))
            instalments = list(customer.plans.get().instalments.all())
            for number in range(paid):
                self.pay(admin, customer, instalments[number], date(2027, 1 + number, 5))
            if name == "Basavaraj H.":
                self.pay(admin, customer, instalments[1], date(2027, 2, 10), accept=False)

        for name, amount, day in INCOME:
            customer = self.start(admin, name, PlanKind.INCOME, amount, date(2027, 1, day))
            with self.on(date(2027, 1, day)):
                services.save_bank(customer, customer, name, "Sample Bank", "000000001234", "SMPL0000000")
            plan = customer.plans.get()
            self.pay(admin, customer, plan.instalments.get(), date(2027, 1, day))
            if day < 11:
                with self.on(date(2027, 2, day)):
                    services.mark_payout_paid(admin, plan.payouts.get(number=1).pk, f"SAMPLE202702{day:02d}01")

        with self.on(date(2027, 2, 11)):
            services.request_plan(PlanKind.INCOME, 200000, "Anitha V.", "+919999999998")
            services.request_plan(PlanKind.CARD, 5000, "Prakash M.", "+919999999997")
        self.stdout.write(self.style.SUCCESS(
            f"Ready. Run with DEMO_TODAY=2027-02-11. Admin 'office', customers SIRE-1001 to SIRE-1009, password '{PASSWORD}'."
        ))
