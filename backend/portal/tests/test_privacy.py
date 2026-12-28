import json

from django.conf import settings
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client, override_settings
from PIL import Image

from portal import screenshots
from portal.models import Account, Proof

from .base import PortalTest, picture

PAID = {**settings.PORTAL, "UPI_ID": "sample@upi", "BANK_ACCOUNT_NAME": "Sample", "BANK_NAME": "Sample Bank", "BANK_ACCOUNT_NUMBER": "000000000000", "BANK_IFSC": "SMPL0000000"}


class PrivacyTest(PortalTest):
    def test_customers_see_only_their_own_records(self):
        ramesh, _ = self.customer()
        lakshmi, _ = self.customer("Lakshmi S.", mobile="9999999998")
        month = self.first_payment(ramesh)
        proof = self.send(ramesh, month["id"])
        self.assertEqual(self.get(lakshmi, "dashboard")["customer"]["name"], "Lakshmi S.")
        self.get(lakshmi, f"pay/{month['id']}", status=404)
        self.send(lakshmi, month["id"], status=404)
        image = f"/api/portal/proofs/{proof.pk}/image"
        self.assertEqual(lakshmi.get(image).status_code, 404)
        self.assertEqual(Client().get(image).status_code, 401)
        for allowed in (ramesh, self.admin):
            response = allowed.get(image)
            self.assertEqual((response.status_code, response["Content-Type"]), (200, "image/jpeg"))
            self.assertIn("no-store", response["Cache-Control"])
            response.getvalue()

    def test_every_admin_address_refuses_customers_and_visitors(self):
        customer, login_id = self.customer()
        proof = self.send(customer, self.first_payment(customer)["id"])
        gets = ["requests", "payments", f"payments/{proof.pk}", "customers", f"customers/{login_id}", "payouts"]
        posts = ["requests/1/approve", "requests/1/reject", f"payments/{proof.pk}/accept", f"payments/{proof.pk}/reject",
                 f"payments/{proof.pk}/undo", f"customers/{login_id}/bank", f"customers/{login_id}/password",
                 "payouts/1/paid", "payouts/1/undo"]
        for client in (customer, Client()):
            for path in gets:
                self.get(client, f"admin/{path}", status=401)
            for path in posts:
                self.post(client, f"admin/{path}", status=401, reason="x", transactionId="123456")
        self.assertEqual(Proof.objects.get().status, Proof.PENDING)
        self.get(self.admin, "dashboard", status=401)

    def test_login_keeps_roles_apart_and_passwords_are_hashed(self):
        _, login_id = self.customer()
        self.assertNotIn("my-own-secret", Account.objects.get(login_id=login_id).password)
        self.post(Client(), "login", role="admin", id=login_id, password="my-own-secret", status=400)
        self.post(Client(), "login", id="owner", password="owner-pass-1", status=400)
        self.post(Client(), "login", id=login_id.lower(), password="my-own-secret")

    def test_password_guessing_is_slowed_down(self):
        _, login_id = self.customer()
        guesser = Client()
        for _ in range(5):
            self.post(guesser, "login", id=login_id, password="wrong", status=400)
        self.post(guesser, "login", id=login_id, password="my-own-secret", status=429)

    def test_first_login_must_choose_a_password(self):
        self.post(self.client, "requests", name="Ramesh K.", mobile="9999999999", plan="card", amount=5000)
        request_id = self.get(self.admin, "admin/requests")["requests"][0]["id"]
        made = self.post(self.admin, f"admin/requests/{request_id}/approve")
        self.post(self.client, "login", id=made["customer"]["id"], password=made["password"])
        self.get(self.client, "dashboard", status=403)
        self.post(self.client, "password", current=made["password"], new="12345678", status=400)
        self.post(self.client, "password", current=made["password"], new="my-own-secret")
        self.get(self.client, "dashboard")

    def test_a_reset_logs_the_customer_out(self):
        customer, login_id = self.customer()
        made = self.post(self.admin, f"admin/customers/{login_id}/password")
        self.get(customer, "dashboard", status=401)
        self.post(Client(), "login", id=login_id, password="my-own-secret", status=400)
        self.post(Client(), "login", id=login_id, password=made["password"])

    def test_only_an_admin_can_change_a_saved_bank_account(self):
        customer, login_id = self.customer("Suma N.", "income", 100000)
        bank = {"holder": "Suma N.", "bankName": "Sample Bank", "number": "0000 0000 1234", "ifsc": "smpl0000000"}
        self.post(customer, "bank", **{**bank, "ifsc": "WRONG"}, status=400)
        self.post(customer, "bank", **bank)
        self.post(customer, "bank", **{**bank, "number": "999999999999"}, status=403)
        self.assertEqual(self.get(customer, "dashboard")["bank"], {"holder": "Suma N.", "bankName": "Sample Bank", "number": "XXXX 1234", "ifsc": ""})
        self.post(self.admin, f"admin/customers/{login_id}/bank", **{**bank, "number": "999999995678"})
        self.assertEqual(self.get(self.admin, f"admin/customers/{login_id}")["bank"]["number"], "999999995678")

    def test_posts_need_the_site_token(self):
        strict = Client(enforce_csrf_checks=True)
        body = json.dumps({"role": "admin", "id": "owner", "password": "owner-pass-1"})
        self.assertEqual(strict.post("/api/portal/login", body, content_type="application/json").status_code, 403)
        strict.get("/api/portal/me")
        token = strict.cookies["sire_csrf"].value
        response = strict.post("/api/portal/login", body, content_type="application/json", headers={"X-CSRFToken": token})
        self.assertEqual(response.status_code, 200)

    def test_only_real_pictures_are_kept_and_hidden_data_is_dropped(self):
        customer, _ = self.customer()
        month = self.first_payment(customer)["id"]
        fake = SimpleUploadedFile("shot.png", b"<script>alert(1)</script>", "image/png")
        self.send(customer, month, upload=fake, status=400)
        self.send(customer, month, upload=picture((9000, 5000)), status=400)
        self.send(customer, month, transaction_id="<b>", status=400)
        proof = self.send(customer, month, upload=picture((1000, 4000), "JPEG"))
        with Image.open(screenshots.path(proof.image)) as saved:
            self.assertEqual((saved.format, max(saved.size), dict(saved.getexif())), ("JPEG", 2000, {}))

    def test_too_big_uploads_are_refused_before_reading(self):
        response = self.client.post("/api/portal/pay/1", b"x" * (6 * 1024 * 1024), content_type="application/octet-stream")
        self.assertEqual(response.status_code, 413)

    def test_payment_details_come_from_settings(self):
        card, _ = self.customer()
        income, _ = self.customer("Suma N.", "income", 200000)
        ids = [self.first_payment(c)["id"] for c in (card, income)]
        with override_settings(PORTAL={**PAID, "UPI_ID": ""}):
            self.assertIsNone(self.get(card, f"pay/{ids[0]}")["payTo"])
        with override_settings(PORTAL=PAID):
            upi = self.get(card, f"pay/{ids[0]}")["payTo"]
            self.assertIn("pa=sample@upi", upi["link"])
            self.assertIn("am=5000.00", upi["link"])
            self.assertTrue(upi["qr"].startswith("data:image/svg+xml"))
            self.assertEqual(self.get(income, f"pay/{ids[1]}")["payTo"]["type"], "bank")

    def test_bad_requests_are_refused_politely(self):
        for body in ({"plan": "card", "amount": 7000}, {"plan": "gold", "amount": 1000}, {"plan": "card", "amount": True}):
            self.post(self.client, "requests", name="A", mobile="9999999999", status=400, **body)
        self.post(self.client, "requests", name="A", mobile="123", plan="card", amount=1000, status=400)
        self.post(self.client, "requests", name="A", mobile="9999999999", plan="card", amount=1000, website="spam")
        self.assertEqual(self.get(self.admin, "admin/requests")["requests"], [])
