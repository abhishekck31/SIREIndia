"""Where a customer sends the money. The details come from backend/.env, never from the code."""

from urllib.parse import quote

import segno
from django.conf import settings

from .models import Account, Instalment, PlanKind


def for_instalment(item: Instalment, customer: Account) -> dict | None:
    """UPI for the monthly Card Scheme payment, bank transfer for the Monthly Income Plan.

    One UPI payment is usually limited to ₹1,00,000. None means the details aren't filled in yet.
    """
    portal = settings.PORTAL
    if item.plan.kind == PlanKind.CARD:
        if not portal["UPI_ID"]:
            return None
        note = f"{customer.login_id} Month {item.number}"
        link = (
            f"upi://pay?pa={quote(portal['UPI_ID'], safe='@')}&pn={quote(portal['UPI_NAME'])}"
            f"&am={item.amount}.00&cu=INR&tn={quote(note)}"
        )
        qr = segno.make(link, error="m").svg_data_uri(scale=8, border=2)
        return {"type": "upi", "upiId": portal["UPI_ID"], "name": portal["UPI_NAME"], "link": link, "qr": qr}

    fields = ("BANK_ACCOUNT_NAME", "BANK_NAME", "BANK_ACCOUNT_NUMBER", "BANK_IFSC")
    if not all(portal[f] for f in fields):
        return None
    holder, bank_name, number, ifsc = (portal[f] for f in fields)
    return {"type": "bank", "holder": holder, "bankName": bank_name, "number": number, "ifsc": ifsc}
