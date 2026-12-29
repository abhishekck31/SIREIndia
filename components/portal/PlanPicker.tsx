"use client";

import { cn } from "@/lib/utils";
import { SelectField } from "@/components/portal/ui";
import type { PlanKind } from "@/lib/portal/api";
import { PLAN_NAME } from "@/lib/portal/format";
import { OPEN_PLANS } from "@/lib/portal/openPlans";
import { DURATION_MONTHS as CARD_MONTHS, MONTHLY_AMOUNTS } from "@/lib/data/cardScheme";
import { DURATION_MONTHS as INCOME_MONTHS, INVESTMENT_AMOUNTS } from "@/lib/data/investmentPlans";
import { formatINR } from "@/lib/formatCurrency";

export interface PlanChoice {
    plan: PlanKind;
    amount: string;
}

/** Choose one of the plans that are open, then one of the amounts that the website offers for it. */
export function PlanPicker({ value, onChange }: { value: PlanChoice; onChange: (choice: PlanChoice) => void }) {
    const card = value.plan === "card";
    return (
        <>
            <fieldset>
                <legend className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">Choose Your Plan</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                    {OPEN_PLANS.map((kind) => (
                        <label
                            key={kind}
                            className={cn(
                                "flex items-center gap-3 h-14 px-4 rounded-xl border bg-white font-semibold cursor-pointer",
                                value.plan === kind ? "border-orange-600 bg-orange-50 ring-1 ring-orange-600" : "border-neutral-200"
                            )}
                        >
                            <input
                                type="radio" name="plan" checked={value.plan === kind} className="h-5 w-5 accent-orange-600"
                                onChange={() => onChange({ plan: kind, amount: "" })}
                            />
                            {PLAN_NAME[kind]}
                        </label>
                    ))}
                </div>
            </fieldset>
            <SelectField
                label={card ? "Monthly Payment" : "Investment Amount"} value={value.amount}
                onChange={(e) => onChange({ ...value, amount: e.target.value })}
            >
                <option value="">Choose an amount</option>
                {(card ? MONTHLY_AMOUNTS : INVESTMENT_AMOUNTS).map((amount) => (
                    <option key={amount} value={amount}>
                        {card ? `${formatINR(amount)} a month for ${CARD_MONTHS} months` : `${formatINR(amount)} once, ${INCOME_MONTHS} monthly payouts`}
                    </option>
                ))}
            </SelectField>
        </>
    );
}
