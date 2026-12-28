"""Every change to a customer's money records happens here.

Each function runs in one transaction, writes a line of history, and changes a row only
if it is still in the state the person saw. Two admins pressing the same button at the
same time can't count a payment twice.
"""

import re
import secrets
from datetime import date, timedelta

from django.conf import settings
from django.contrib.auth.hashers import make_password
from django.db import IntegrityError, transaction
from django.utils import timezone

from . import rules, screenshots
from .http import ApiError
from .models import Account, BankAccount, Event, Instalment, Payout, Plan, PlanKind, PlanRequest, Proof

ALREADY_CHANGED = "Someone has already updated this. Please reload the page."
FIRST_CUSTOMER_NUMBER = 1001


def rupees(amount: int) -> str:
    """100000 -> ₹1,00,000"""
    digits = str(amount)
    head, tail = digits[:-3], digits[-3:]
    while head:
        head, tail = head[:-2], f"{head[-2:]},{tail}"
    return f"₹{tail}"


def day(value: date) -> str:
    return value.strftime("%d %b %Y")


def record(actor: Account | None, customer: Account | None, text: str) -> None:
    Event.objects.create(actor=actor, customer=customer, text=text)


def clean_mobile(raw: str) -> str:
    digits = re.sub(r"[\s\-()]", "", raw)
    if re.fullmatch(r"(\+?91|0)?[6-9]\d{9}", digits):
        return "+91" + digits[-10:]
    if re.fullmatch(r"\+(?!91)[1-9]\d{7,14}", digits):
        return digits
    raise ApiError("Please enter a valid mobile number.", field="mobile")


def clean_transaction_id(raw: str) -> str:
    value = re.sub(r"\s", "", raw).upper()
    if not re.fullmatch(r"[A-Z0-9/\-]{6,40}", value):
        raise ApiError("Please check the transaction ID. It has only letters and numbers.", field="transactionId")
    return value


def clean_amount(kind: str, amount) -> int:
    allowed = {PlanKind.CARD: rules.CARD_AMOUNTS, PlanKind.INCOME: rules.INCOME_AMOUNTS}.get(kind)
    if allowed is None:
        raise ApiError("Please choose a plan.", field="plan")
    if type(amount) is not int or amount not in allowed:
        raise ApiError("Please choose an amount from the list.", field="amount")
    return amount


def new_password() -> str:
    """Easy to read out on the phone: no 0/o, 1/l/i."""
    letters = "abcdefghjkmnpqrstuvwxyz23456789"
    return "-".join("".join(secrets.choice(letters) for _ in range(4)) for _ in range(3))


def set_given_password(account: Account) -> str:
    password = new_password()
    account.password = make_password(password)
    account.must_change_password = settings.PORTAL["NEW_PASSWORD_AT_FIRST_LOGIN"]
    return password


# --- Requests and accounts ------------------------------------------------------------


@transaction.atomic
def request_plan(kind: str, amount: int, name: str, mobile: str, account: Account | None = None) -> None:
    waiting = PlanRequest.objects.filter(
        status=PlanRequest.NEW, mobile=mobile, kind=kind, amount=amount, account=account, name=name
    )
    if waiting.exists():
        return  # Pressed twice, or sent again before the office answered.
    PlanRequest.objects.create(name=name, mobile=mobile, kind=kind, amount=amount, account=account)
    if account:
        record(account, account, f"Asked for {PlanKind(kind).label}, {rupees(amount)}")


def _decide_request(request_id: int, status: str) -> PlanRequest:
    changed = PlanRequest.objects.filter(pk=request_id, status=PlanRequest.NEW).update(
        status=status, decided_at=timezone.now()
    )
    if not changed:
        raise ApiError(ALREADY_CHANGED, 409)
    return PlanRequest.objects.select_related("account").get(pk=request_id)


def _save_with_new_login_id(account: Account) -> None:
    """Give the next free User ID. Another admin may take the same one first, so try again then."""
    for _ in range(20):
        last = Account.objects.select_for_update().filter(role=Account.CUSTOMER).order_by("-pk").first()
        number = int(last.login_id.split("-")[1]) + 1 if last else FIRST_CUSTOMER_NUMBER
        account.login_id = f"SIRE-{number}"
        try:
            with transaction.atomic():
                account.save(force_insert=True)
            return
        except IntegrityError:
            account.pk = None
    raise ApiError("Please try again.", 409)


@transaction.atomic
def approve_request(admin: Account, request_id: int, first_due: date | None, existing_id: str) -> tuple[Account, str | None]:
    """Start the plan. Returns the customer, and the password if a new account was made."""
    request = _decide_request(request_id, PlanRequest.APPROVED)
    account, password = request.account, None
    if account is None and existing_id:
        # An admin may add the plan to a customer who has the same mobile number.
        account = Account.objects.filter(
            role=Account.CUSTOMER, login_id=existing_id, mobile=request.mobile
        ).first()
        if account is None:
            raise ApiError("That customer has a different mobile number.")
    if account is None:
        account = Account(role=Account.CUSTOMER, name=request.name, mobile=request.mobile)
        password = set_given_password(account)
        _save_with_new_login_id(account)
        record(admin, account, f"Approved the account and made User ID {account.login_id}")

    if request.kind == PlanKind.CARD:
        first_due = first_due or rules.default_first_due(rules.today())
        if not rules.today() - timedelta(days=31) <= first_due <= rules.today() + timedelta(days=92):
            raise ApiError("The first due date should be within the next three months.", field="firstDue")
        plan = Plan.objects.create(
            account=account, kind=request.kind, amount=request.amount,
            bonus=request.amount * rules.CARD_BONUS_MULTIPLIER,
        )
        dates = rules.card_due_dates(first_due)
        note = f", first payment due {day(first_due)}"
    else:
        plan = Plan.objects.create(account=account, kind=request.kind, amount=request.amount)
        dates, note = [None], ""
    Instalment.objects.bulk_create(
        Instalment(plan=plan, number=i, amount=plan.amount, due_on=due) for i, due in enumerate(dates, 1)
    )
    PlanRequest.objects.filter(pk=request.pk).update(account=account)
    record(admin, account, f"Started {plan.get_kind_display()}, {rupees(plan.amount)}{note}")
    return account, password


@transaction.atomic
def reject_request(admin: Account, request_id: int) -> None:
    request = _decide_request(request_id, PlanRequest.REJECTED)
    record(admin, request.account, f"Declined the request of {request.name} for {request.get_kind_display()}, {rupees(request.amount)}")


@transaction.atomic
def reset_password(admin: Account, customer: Account) -> str:
    password = set_given_password(customer)
    customer.save(update_fields=["password", "must_change_password"])
    record(admin, customer, "Made a new password for the customer")
    return password


@transaction.atomic
def save_bank(actor: Account, customer: Account, holder: str, bank_name: str, number: str, ifsc: str) -> None:
    number, ifsc = re.sub(r"\s", "", number), ifsc.replace(" ", "").upper()
    if not re.fullmatch(r"\d{6,20}", number):
        raise ApiError("Please check the account number.", field="number")
    if not re.fullmatch(r"[A-Z]{4}0[A-Z0-9]{6}", ifsc):
        raise ApiError("Please check the IFSC code. It has 11 letters and numbers.", field="ifsc")
    if actor.role != Account.ADMIN and BankAccount.objects.filter(account=customer).exists():
        # So that someone who gets hold of a customer's login can't redirect the payouts.
        raise ApiError("To change your bank account, please contact SIRE India.", 403)
    BankAccount.objects.update_or_create(
        account=customer, defaults={"holder": holder, "bank_name": bank_name, "number": number, "ifsc": ifsc}
    )
    record(actor, customer, f"Saved the payout bank account: {bank_name}, ending {number[-4:]}")


# --- Money from the customer --------------------------------------------------------------


def can_pay(instalment: Instalment, siblings: list[Instalment]) -> bool:
    """Overdue payments, and the next one that isn't paid yet."""
    if instalment.status != Instalment.DUE:
        return False
    if instalment.due_on is None or instalment.due_on <= rules.today():
        return True
    return instalment.pk == next(i.pk for i in siblings if i.status == Instalment.DUE)


def send_proof(customer: Account, instalment: Instalment, transaction_id: str, upload) -> None:
    transaction_id = clean_transaction_id(transaction_id)
    image = screenshots.save(upload)
    try:
        with transaction.atomic():
            changed = Instalment.objects.filter(pk=instalment.pk, status=Instalment.DUE).update(status=Instalment.PENDING)
            if not changed:
                raise ApiError("This payment was already sent.", 409)
            Proof.objects.create(instalment=instalment, transaction_id=transaction_id, image=image)
            record(customer, customer, f"Sent proof for {label(instalment)}, ID {transaction_id}")
    except BaseException:
        screenshots.delete(image)
        raise


def label(instalment: Instalment) -> str:
    plan = instalment.plan
    month = f" Month {instalment.number}" if plan.kind == PlanKind.CARD else ""
    return f"{plan.get_kind_display()}{month}, {rupees(instalment.amount)}"


def _decide_proof(proof_id: int, was: str, now: str, reason: str = "") -> Proof:
    changed = Proof.objects.filter(pk=proof_id, status=was).update(
        status=now, reason=reason, decided_at=None if now == Proof.PENDING else timezone.now()
    )
    if not changed:
        raise ApiError(ALREADY_CHANGED, 409)
    return Proof.objects.select_related("instalment__plan__account").get(pk=proof_id)


@transaction.atomic
def accept_proof(admin: Account, proof_id: int, received_on: date | None) -> None:
    proof = _decide_proof(proof_id, Proof.PENDING, Proof.ACCEPTED)
    instalment, plan = proof.instalment, proof.instalment.plan
    Instalment.objects.filter(pk=instalment.pk).update(status=Instalment.DONE)
    note = ""
    if plan.kind == PlanKind.INCOME:
        received_on = received_on or timezone.localdate(proof.sent_at)
        if not rules.today() - timedelta(days=92) <= received_on <= rules.today():
            raise ApiError("Please check the date the money was received.", field="receivedOn")
        Plan.objects.filter(pk=plan.pk).update(started_on=received_on)
        Payout.objects.bulk_create(
            Payout(plan=plan, number=i, due_on=due, amount=amount)
            for i, (due, amount) in enumerate(rules.income_payouts(plan.amount, received_on), 1)
        )
        note = f", received {day(received_on)}"
    record(admin, plan.account, f"Marked done: {label(instalment)}, ID {proof.transaction_id}{note}")


@transaction.atomic
def reject_proof(admin: Account, proof_id: int, reason: str) -> None:
    proof = _decide_proof(proof_id, Proof.PENDING, Proof.REJECTED, reason)
    Instalment.objects.filter(pk=proof.instalment_id).update(status=Instalment.DUE)
    record(admin, proof.instalment.plan.account, f"Sent back: {label(proof.instalment)}, ID {proof.transaction_id}. Reason: {reason}")


@transaction.atomic
def undo_accept(admin: Account, proof_id: int, reason: str) -> None:
    """Put a payment that was marked done by mistake back to verification pending."""
    proof = _decide_proof(proof_id, Proof.ACCEPTED, Proof.PENDING)
    plan = proof.instalment.plan
    if plan.kind == PlanKind.INCOME:
        if plan.payouts.filter(paid_on__isnull=False).exists():
            raise ApiError("A payout of this plan is already marked as paid. Undo that first.", 409)
        plan.payouts.all().delete()
        Plan.objects.filter(pk=plan.pk).update(started_on=None)
    Instalment.objects.filter(pk=proof.instalment_id).update(status=Instalment.PENDING)
    record(admin, plan.account, f"Undid 'marked done': {label(proof.instalment)}. Reason: {reason}")


# --- Money to the customer ------------------------------------------------------------------


def payout_can_be_marked(payout: Payout) -> bool:
    early = timedelta(days=settings.PORTAL["PAYOUT_EARLY_DAYS"])
    return payout.paid_on is None and payout.due_on <= rules.today() + early


def _payout(payout_id: int) -> Payout:
    payout = Payout.objects.select_related("plan__account").filter(pk=payout_id).first()
    if payout is None:
        raise ApiError("Not found.", 404)
    return payout


@transaction.atomic
def mark_payout_paid(admin: Account, payout_id: int, transaction_id: str) -> None:
    transaction_id = clean_transaction_id(transaction_id)
    payout = _payout(payout_id)
    if payout.paid_on is None and not payout_can_be_marked(payout):
        raise ApiError(f"This payout is not due until {day(payout.due_on)}.")
    used = Payout.objects.filter(transaction_id=transaction_id).exclude(pk=payout_id).select_related("plan__account").first()
    if used:
        raise ApiError(
            f"This ID is already used for {used.plan.account.name}, Month {used.number}.", field="transactionId"
        )
    changed = Payout.objects.filter(pk=payout_id, paid_on__isnull=True).update(
        paid_on=rules.today(), transaction_id=transaction_id
    )
    if not changed:
        raise ApiError(ALREADY_CHANGED, 409)
    record(admin, payout.plan.account, f"Paid out Month {payout.number}, {rupees(payout.amount)}, ID {transaction_id}")


@transaction.atomic
def undo_payout_paid(admin: Account, payout_id: int, reason: str) -> None:
    payout = _payout(payout_id)
    changed = Payout.objects.filter(pk=payout_id, paid_on__isnull=False).update(paid_on=None, transaction_id="")
    if not changed:
        raise ApiError(ALREADY_CHANGED, 409)
    record(admin, payout.plan.account,
           f"Undid 'paid' for payout Month {payout.number}, ID {payout.transaction_id}. Reason: {reason}")
