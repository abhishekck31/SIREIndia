from datetime import date

from django.conf import settings
from django.test import override_settings

from portal.models import Event, Payout, Plan, PlanRequest

from .base import PortalTest


class CardSchemeTest(PortalTest):
    def test_from_account_to_payment_done(self):
        customer, login_id = self.customer()
        self.assertEqual(login_id, "SIRE-1001")
        months = self.get(customer, "dashboard")["plans"][0]["instalments"]
        self.assertEqual([m["dueOn"] for m in months][:2] + [months[-1]["dueOn"]], ["2027-01-05", "2027-02-05", "2027-09-05"])
        self.assertEqual([m["status"] for m in months][:3], ["due", "upcoming", "upcoming"])
        self.assertEqual([m["canPay"] for m in months], [True] + [False] * 8)

        proof = self.send(customer, months[0]["id"])
        month = self.first_payment(customer)
        self.assertEqual((month["status"], month["transactionId"]), ("pending", "123456789012"))
        waiting = self.get(self.admin, "admin/payments")["waiting"]
        self.assertEqual([(w["customer"]["name"], w["amount"], w["month"]) for w in waiting], [("Ramesh K.", 5000, 1)])

        self.post(self.admin, f"admin/payments/{proof.pk}/accept")
        months = self.get(customer, "dashboard")["plans"][0]["instalments"]
        self.assertEqual([m["status"] for m in months][:3], ["done", "next", "upcoming"])
        history = self.get(self.admin, f"admin/customers/{login_id}")["history"]
        self.assertEqual((history[0]["by"], history[0]["text"]), ("Owner", "Marked done: Card Scheme Month 1, ₹5,000, ID 123456789012"))

    def test_a_wrong_payment_is_sent_back_and_can_be_sent_again(self):
        customer, _ = self.customer()
        month = self.first_payment(customer)
        proof = self.send(customer, month["id"])
        self.post(self.admin, f"admin/payments/{proof.pk}/reject", status=400)
        self.post(self.admin, f"admin/payments/{proof.pk}/reject", reason="Only ₹500 arrived")
        month = self.first_payment(customer)
        self.assertEqual((month["status"], month["reason"], month["canPay"]), ("sentBack", "Only ₹500 arrived", True))
        again = self.send(customer, month["id"], "999999999999")
        self.post(self.admin, f"admin/payments/{again.pk}/accept")
        self.assertEqual(self.first_payment(customer)["status"], "done")

    def test_a_payment_counts_once(self):
        customer, _ = self.customer()
        month = self.first_payment(customer)
        proof = self.send(customer, month["id"])
        self.send(customer, month["id"], status=409)
        self.assertEqual(len(list((self.folder / "screenshots").iterdir())), 1)
        self.post(self.admin, f"admin/payments/{proof.pk}/accept")
        self.post(self.admin, f"admin/payments/{proof.pk}/accept", status=409)
        self.post(self.admin, f"admin/payments/{proof.pk}/reject", reason="Late press", status=409)

    def test_late_months_show_overdue_and_can_all_be_paid(self):
        customer, _ = self.customer()
        self.go_to(date(2027, 2, 20))
        months = self.get(customer, "dashboard")["plans"][0]["instalments"]
        self.assertEqual([(m["status"], m["canPay"]) for m in months][:3], [("overdue", True), ("overdue", True), ("upcoming", False)])
        row = self.get(self.admin, "admin/customers")["customers"][0]
        self.assertEqual((row["month"], row["status"], row["paid"]), (1, "overdue", 0))

    def test_a_far_month_cannot_be_paid_yet(self):
        customer, _ = self.customer()
        months = self.get(customer, "dashboard")["plans"][0]["instalments"]
        self.get(customer, f"pay/{months[4]['id']}", status=409)

    def test_undo_puts_a_payment_back_to_pending(self):
        customer, _ = self.customer()
        proof = self.send(customer, self.first_payment(customer)["id"])
        self.post(self.admin, f"admin/payments/{proof.pk}/accept")
        self.post(self.admin, f"admin/payments/{proof.pk}/undo", reason="Pressed by mistake")
        self.assertEqual(self.first_payment(customer)["status"], "pending")

    def test_admin_is_told_when_a_transaction_id_was_used_before(self):
        first, _ = self.customer()
        second, _ = self.customer("Lakshmi S.", mobile="9999999998")
        self.send(first, self.first_payment(first)["id"])
        copy = self.send(second, self.first_payment(second)["id"])
        used = self.get(self.admin, f"admin/payments/{copy.pk}")["alsoUsedFor"]
        self.assertEqual([u["customer"]["name"] for u in used], ["Ramesh K."])


class IncomePlanTest(PortalTest):
    def start(self):
        customer, login_id = self.customer("Suma N.", "income", 200000)
        self.go_to(date(2027, 1, 11))
        proof = self.send(customer, self.first_payment(customer)["id"], "UTR2027011101")
        return customer, login_id, proof

    def test_from_one_payment_to_a_paid_payout(self):
        customer, login_id, proof = self.start()
        self.assertEqual(self.get(customer, "dashboard")["plans"][0]["payouts"], [])
        self.post(self.admin, f"admin/payments/{proof.pk}/accept", receivedOn="2027-01-11")
        plan = self.get(customer, "dashboard")["plans"][0]
        self.assertEqual(plan["startedOn"], "2027-01-11")
        self.assertEqual(len(plan["payouts"]), 20)
        self.assertEqual((plan["payouts"][0]["dueOn"], plan["payouts"][0]["amount"]), ("2027-02-11", 14400))
        self.assertEqual((plan["payouts"][-1]["dueOn"], plan["payouts"][-1]["amount"]), ("2028-09-11", 22000))
        self.assertEqual(sum(p["amount"] for p in plan["payouts"]), 364000)

        self.go_to(date(2027, 2, 11))
        due = self.get(self.admin, "admin/payouts")["payouts"]
        self.assertEqual([(p["status"], p["canMark"]) for p in due], [("dueToday", True)])
        self.post(self.admin, f"admin/payouts/{due[0]['id']}/paid", transactionId="UTR2027021101")
        self.post(self.admin, f"admin/payouts/{due[0]['id']}/paid", transactionId="UTR2027021102", status=409)
        payouts = self.get(customer, "dashboard")["plans"][0]["payouts"]
        self.assertEqual([p["status"] for p in payouts][:3], ["paid", "next", "upcoming"])
        self.assertEqual(payouts[0]["transactionId"], "UTR2027021101")

    def test_unpaid_payouts_stay_on_the_list_next_month(self):
        customer, _, proof = self.start()
        self.post(self.admin, f"admin/payments/{proof.pk}/accept", receivedOn="2027-01-11")
        self.go_to(date(2027, 3, 2))
        due = self.get(self.admin, "admin/payouts")["payouts"]
        self.assertEqual([(p["month"], p["status"]) for p in due], [(1, "overdue"), (2, "upcoming")])
        april = self.get(self.admin, "admin/payouts", month="2027-04")["payouts"]
        self.assertEqual([p["month"] for p in april], [3])

    def test_one_bank_transfer_cannot_pay_two_payouts_or_an_early_one(self):
        customer, _, proof = self.start()
        self.post(self.admin, f"admin/payments/{proof.pk}/accept", receivedOn="2027-01-11")
        first, second = Payout.objects.all()[:2]
        self.post(self.admin, f"admin/payouts/{first.pk}/paid", transactionId="UTR2027021101", status=400)
        self.go_to(date(2027, 3, 11))
        self.post(self.admin, f"admin/payouts/{first.pk}/paid", transactionId="UTR2027021101")
        self.post(self.admin, f"admin/payouts/{second.pk}/paid", transactionId="utr2027021101", status=400)

    def test_undo_received_removes_the_list_unless_a_payout_was_made(self):
        customer, _, proof = self.start()
        self.post(self.admin, f"admin/payments/{proof.pk}/accept")
        self.post(self.admin, f"admin/payments/{proof.pk}/undo", reason="Wrong customer")
        self.assertEqual((Payout.objects.count(), Plan.objects.get().started_on), (0, None))
        self.post(self.admin, f"admin/payments/{proof.pk}/accept")
        self.go_to(date(2027, 2, 11))
        first = Payout.objects.first()
        self.post(self.admin, f"admin/payouts/{first.pk}/paid", transactionId="UTR2027021101")
        self.post(self.admin, f"admin/payments/{proof.pk}/undo", reason="Too late", status=409)
        self.assertEqual(Payout.objects.count(), 20)
        self.post(self.admin, f"admin/payouts/{first.pk}/undo", reason="Transfer failed")
        self.assertIsNone(Payout.objects.get(pk=first.pk).paid_on)

    @override_settings(PORTAL={**settings.PORTAL, "PAYOUT_START_MONTHS": 2})
    def test_the_payout_start_is_a_setting(self):
        _, _, proof = self.start()
        self.post(self.admin, f"admin/payments/{proof.pk}/accept", receivedOn="2027-01-11")
        self.assertEqual(Payout.objects.first().due_on, date(2027, 3, 11))


class OneLoginTest(PortalTest):
    def test_a_customer_can_add_the_second_plan(self):
        customer, login_id = self.customer()
        self.post(customer, "another-plan", plan="income", amount=100000)
        waiting = self.get(self.admin, "admin/requests")["requests"]
        self.assertEqual(waiting[0]["customer"]["id"], login_id)
        made = self.post(self.admin, f"admin/requests/{waiting[0]['id']}/approve")
        self.assertEqual((made["customer"]["id"], made["password"]), (login_id, None))
        self.assertEqual([p["kind"] for p in self.get(customer, "dashboard")["plans"]], ["card", "income"])

    def test_admin_can_join_a_new_request_to_the_same_mobile_only(self):
        _, login_id = self.customer()
        self.post(self.client, "requests", name="Ramesh K.", mobile="+91 99999 99999", plan="income", amount=100000)
        self.post(self.client, "requests", name="Someone", mobile="8888888888", plan="income", amount=100000)
        same, other = self.get(self.admin, "admin/requests")["requests"]
        self.assertEqual([p["id"] for p in same["sameMobile"]], [login_id])
        self.post(self.admin, f"admin/requests/{other['id']}/approve", existingId=login_id, status=400)
        self.assertEqual(PlanRequest.objects.get(pk=other["id"]).status, "new")
        self.post(self.admin, f"admin/requests/{same['id']}/approve", existingId=login_id)
        self.assertEqual(Plan.objects.filter(account__login_id=login_id).count(), 2)

    def test_declined_request_makes_no_account(self):
        self.post(self.client, "requests", name="Someone", mobile="8888888888", plan="card", amount=1000)
        self.post(self.admin, f"admin/requests/{PlanRequest.objects.get().pk}/reject")
        self.assertEqual(self.get(self.admin, "admin/customers")["customers"], [])

    def test_history_cannot_be_changed(self):
        self.customer()
        event = Event.objects.first()
        event.text = "Nothing happened"
        self.assertRaises(TypeError, event.save)
        self.assertRaises(TypeError, event.delete)
