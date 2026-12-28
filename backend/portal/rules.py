"""The figures of the two plans and how their dates are worked out.

The amounts must match the website's own files, lib/data/cardScheme.ts and
lib/data/investmentPlans.ts. tests/test_rules.py compares them.
"""

import calendar
from datetime import date

from django.conf import settings
from django.utils import timezone

# lib/data/cardScheme.ts
CARD_AMOUNTS = [1000, 2000, 3000, 4000, 5000, 6000, 10000]
CARD_MONTHS = 9
CARD_BONUS_MULTIPLIER = 3

# lib/data/investmentPlans.ts
INCOME_AMOUNTS = [100000, 200000, 500000, 1000000]
INCOME_MONTHS = 20
INCOME_BASE = 100000
INCOME_FIRST_PAYOUT = 7200
INCOME_INCREASE = 200


def today() -> date:
    return settings.PORTAL["DEMO_TODAY"] or timezone.localdate()


def add_months(start: date, months: int) -> date:
    """The same day `months` later, or that month's last day when it is shorter."""
    index = start.year * 12 + start.month - 1 + months
    year, month = divmod(index, 12)
    return date(year, month + 1, min(start.day, calendar.monthrange(year, month + 1)[1]))


def default_first_due(on: date) -> date:
    """The next CARD_DUE_DAY, counting `on` itself."""
    due = on.replace(day=settings.PORTAL["CARD_DUE_DAY"])
    return due if due >= on else add_months(due, 1)


def card_due_dates(first_due: date) -> list[date]:
    return [add_months(first_due, i) for i in range(CARD_MONTHS)]


def income_payouts(amount: int, received_on: date) -> list[tuple[date, int]]:
    """Dates and amounts of every payout for money received on `received_on`."""
    units = amount // INCOME_BASE
    start = settings.PORTAL["PAYOUT_START_MONTHS"]
    return [
        (add_months(received_on, start + i), units * (INCOME_FIRST_PAYOUT + INCOME_INCREASE * i))
        for i in range(INCOME_MONTHS)
    ]
