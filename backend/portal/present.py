"""Turns records into the JSON that the website's pages show."""

import calendar
from datetime import timedelta

from django.utils import timezone

from . import rules
from .models import Account, Instalment, Payout, Plan, PlanKind, Proof
from .services import can_pay, payout_can_be_marked

DUE_SOON = timedelta(days=7)


def person(account: Account) -> dict:
    return {"id": account.login_id, "name": account.name, "mobile": account.mobile}


def month_end(on):
    return on.replace(day=calendar.monthrange(on.year, on.month)[1])


def instalment_status(item: Instalment, proofs: list[Proof], is_next: bool) -> str:
    if item.status != Instalment.DUE:
        return item.status
    if proofs and proofs[0].status == Proof.REJECTED:
        return "sentBack"
    today = rules.today()
    if item.due_on and item.due_on < today:
        return "overdue"
    if item.due_on is None or item.due_on <= today + DUE_SOON and is_next:
        return "due"
    return "next" if is_next else "upcoming"


def instalments(plan: Plan) -> list[dict]:
    items = list(plan.instalments.all())
    first_open = next((i.pk for i in items if i.status == Instalment.DUE), None)
    rows = []
    for item in items:
        proofs = list(item.proofs.all())
        latest = proofs[0] if proofs else None
        status = instalment_status(item, proofs, item.pk == first_open)
        rows.append({
            "id": item.pk,
            "month": item.number,
            "amount": item.amount,
            "dueOn": item.due_on,
            "status": status,
            "canPay": can_pay(item, items),
            "transactionId": latest.transaction_id if latest and item.status != Instalment.DUE else "",
            "proofId": latest.pk if latest else None,
            "reason": latest.reason if status == "sentBack" else "",
        })
    return rows


def payout_status(item: Payout, is_next: bool) -> str:
    today = rules.today()
    if item.paid_on:
        return "paid"
    if item.due_on < today:
        return "overdue"
    if item.due_on == today:
        return "dueToday"
    return "next" if is_next else "upcoming"


def payout(item: Payout, is_next: bool) -> dict:
    return {
        "id": item.pk,
        "month": item.number,
        "amount": item.amount,
        "dueOn": item.due_on,
        "paidOn": item.paid_on,
        "transactionId": item.transaction_id,
        "status": payout_status(item, is_next),
        "canMark": payout_can_be_marked(item),
    }


def payouts(plan: Plan) -> list[dict]:
    items = list(plan.payouts.all())
    first_open = next((p.pk for p in items if p.paid_on is None), None)
    return [payout(p, p.pk == first_open) for p in items]


def plan(item: Plan) -> dict:
    data = {
        "id": item.pk,
        "kind": item.kind,
        "amount": item.amount,
        "bonus": item.bonus,
        "startedOn": item.started_on,
        "instalments": instalments(item),
    }
    if item.kind == PlanKind.INCOME:
        data["payouts"] = payouts(item)
    return data


def bank(account: Account, full: bool) -> dict | None:
    """Customers see only the last four digits. Admins need the whole number to pay."""
    details = getattr(account, "bank", None)
    if details is None:
        return None
    return {
        "holder": details.holder,
        "bankName": details.bank_name,
        "number": details.number if full else f"XXXX {details.number[-4:]}",
        "ifsc": details.ifsc if full else "",
    }


def proof(item: Proof) -> dict:
    instalment = item.instalment
    owner = instalment.plan.account
    return {
        "id": item.pk,
        "customer": person(owner),
        "kind": instalment.plan.kind,
        "month": instalment.number,
        "dueOn": instalment.due_on,
        "amount": instalment.amount,
        "transactionId": item.transaction_id,
        "status": item.status,
        "reason": item.reason,
        "sentAt": timezone.localtime(item.sent_at),
        "decidedAt": item.decided_at and timezone.localtime(item.decided_at),
    }
