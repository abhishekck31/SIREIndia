import json
import shutil
import tempfile
from datetime import date
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client, TestCase, override_settings
from PIL import Image

from portal import rules
from portal.models import Account, PlanRequest, Proof

TODAY = date(2027, 1, 3)


def picture(size=(300, 500), kind="PNG") -> SimpleUploadedFile:
    out = BytesIO()
    Image.new("RGB", size, "white").save(out, kind)
    return SimpleUploadedFile("shot.png", out.getvalue(), "image/png")


class PortalTest(TestCase):
    def setUp(self):
        folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, folder)
        settings = override_settings(PRIVATE_DIR=folder)
        settings.enable()
        self.addCleanup(settings.disable)
        self.folder = folder
        self.go_to(TODAY)
        self.admin = Client()
        owner = Account(login_id="owner", role=Account.ADMIN, name="Owner")
        owner.set_password("owner-pass-1")
        owner.save()
        self.post(self.admin, "login", role="admin", id="owner", password="owner-pass-1")

    def go_to(self, day: date):
        if getattr(self, "clock", None):
            self.clock.stop()
        self.clock = patch.object(rules, "today", return_value=day)
        self.clock.start()
        self.addCleanup(patch.stopall)

    def post(self, client, path, status=200, **data):
        response = client.post(f"/api/portal/{path}", json.dumps(data), content_type="application/json")
        self.assertEqual(response.status_code, status, response.content)
        return response.json()

    def get(self, client, path, status=200, **query):
        response = client.get(f"/api/portal/{path}", query)
        self.assertEqual(response.status_code, status, response.content)
        return response.json()

    def customer(self, name="Ramesh K.", plan="card", amount=5000, mobile="9999999999") -> tuple[Client, str]:
        """Ask for an account, have it approved, log in and choose a password."""
        visitor = Client()
        self.post(visitor, "requests", name=name, mobile=mobile, plan=plan, amount=amount)
        made = self.post(self.admin, f"admin/requests/{PlanRequest.objects.latest('pk').pk}/approve")
        login_id = made["customer"]["id"]
        self.post(visitor, "login", id=login_id, password=made["password"])
        self.post(visitor, "password", current=made["password"], new="my-own-secret")
        return visitor, login_id

    def first_payment(self, client) -> dict:
        return self.get(client, "dashboard")["plans"][0]["instalments"][0]

    def send(self, client, instalment_id, transaction_id="123456789012", upload=None, status=200):
        response = client.post(
            f"/api/portal/pay/{instalment_id}",
            {"transactionId": transaction_id, "screenshot": upload or picture()},
        )
        self.assertEqual(response.status_code, status, response.content)
        return Proof.objects.latest("pk") if status == 200 else response.json()
