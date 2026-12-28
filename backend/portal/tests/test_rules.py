import re
from datetime import date
from pathlib import Path

from django.test import SimpleTestCase

from portal import rules

SITE = Path(__file__).resolve().parents[3] / "lib" / "data"


def constant(file: str, name: str):
    found = re.search(rf"export const {name} = (.+?);", (SITE / file).read_text())
    return [int(n) for n in re.findall(r"\d+", found[1])]


class RulesTest(SimpleTestCase):
    def test_figures_match_the_website(self):
        self.assertEqual(constant("cardScheme.ts", "MONTHLY_AMOUNTS"), rules.CARD_AMOUNTS)
        self.assertEqual(constant("cardScheme.ts", "DURATION_MONTHS"), [rules.CARD_MONTHS])
        self.assertEqual(constant("cardScheme.ts", "BONUS_MULTIPLIER"), [rules.CARD_BONUS_MULTIPLIER])
        self.assertEqual(constant("investmentPlans.ts", "INVESTMENT_AMOUNTS"), rules.INCOME_AMOUNTS)
        self.assertEqual(constant("investmentPlans.ts", "DURATION_MONTHS"), [rules.INCOME_MONTHS])
        self.assertEqual(constant("investmentPlans.ts", "BASE_INVESTMENT"), [rules.INCOME_BASE])
        self.assertEqual(constant("investmentPlans.ts", "BASE_FIRST_MONTH_PAYOUT"), [rules.INCOME_FIRST_PAYOUT])
        self.assertEqual(constant("investmentPlans.ts", "BASE_MONTHLY_INCREASE"), [rules.INCOME_INCREASE])

    def test_one_lakh_pays_7200_rising_to_11000(self):
        payouts = rules.income_payouts(100000, date(2027, 1, 11))
        self.assertEqual(payouts[0], (date(2027, 2, 11), 7200))
        self.assertEqual(payouts[-1], (date(2028, 9, 11), 11000))
        self.assertEqual(sum(amount for _, amount in payouts), 182000)

    def test_month_ends_do_not_drift(self):
        dates = [day for day, _ in rules.income_payouts(100000, date(2027, 1, 31))]
        self.assertEqual(dates[:3], [date(2027, 2, 28), date(2027, 3, 31), date(2027, 4, 30)])

    def test_first_due_is_the_next_fifth(self):
        self.assertEqual(rules.default_first_due(date(2027, 1, 5)), date(2027, 1, 5))
        self.assertEqual(rules.default_first_due(date(2026, 12, 28)), date(2027, 1, 5))
