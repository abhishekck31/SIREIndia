"use client";

import { useState } from "react";
import { BankForm } from "@/components/portal/BankForm";
import { CardPlan, IncomePlan, PlanSummary } from "@/components/portal/CustomerPlans";
import { CustomerShell, Today } from "@/components/portal/CustomerShell";
import { PlanPicker, type PlanChoice } from "@/components/portal/PlanPicker";
import { BigButton, Loading, Modal, Note, Problem, TextButton } from "@/components/portal/ui";
import { post, useAction, useApi, type Bank, type Person, type Plan, type PlanKind } from "@/lib/portal/api";
import { firstName, formatDay, PLAN_NAME } from "@/lib/portal/format";
import { OPEN_PLANS } from "@/lib/portal/openPlans";
import { formatINR } from "@/lib/formatCurrency";

interface Dashboard {
    today: string;
    customer: Person;
    plans: Plan[];
    bank: Bank | null;
    waitingRequests: { id: number; kind: PlanKind; amount: number }[];
}

export default function DashboardPage() {
    const { data, error, reload } = useApi<Dashboard>("dashboard");
    const [adding, setAdding] = useState(false);

    if (!data) return <CustomerShell name="My Account"><Loading error={error} retry={reload} /></CustomerShell>;
    const { customer, plans, bank, waitingRequests } = data;
    const needsBank = !bank && plans.some((plan) => plan.kind === "income");

    return (
        <CustomerShell name={customer.name}>
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">My Dashboard</p>
                    <h1 className="text-4xl font-bold tracking-tight mt-1">Namaskara, {firstName(customer.name)}</h1>
                    <p className="text-sm text-neutral-500 mt-1">User ID {customer.id}</p>
                </div>
                <Today day={formatDay(data.today)} />
            </header>

            {waitingRequests.map((request) => (
                <Note key={request.id}>
                    SIRE India is checking your request for the {PLAN_NAME[request.kind]}, {formatINR(request.amount)}.
                </Note>
            ))}

            {needsBank && (
                <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8">
                    <h2 className="text-2xl font-bold tracking-tight">Where should your payouts go?</h2>
                    <p className="text-neutral-600 mt-1 mb-6">Add your bank account once. To change it later, please contact SIRE India.</p>
                    <BankForm path="bank" done={reload} />
                </section>
            )}

            {plans.length > 1 && (
                <div className="grid lg:grid-cols-2 gap-6">{plans.map((plan) => <PlanSummary key={plan.id} plan={plan} />)}</div>
            )}

            {plans.map((plan) => (
                <div key={plan.id} id={`plan-${plan.id}`} className="scroll-mt-28">
                    {plan.kind === "card" ? <CardPlan plan={plan} /> : <IncomePlan plan={plan} bank={bank} />}
                </div>
            ))}

            {OPEN_PLANS.length > 0 && <p className="text-center"><TextButton onClick={() => setAdding(true)}>Ask for another plan</TextButton></p>}
            {adding && <AnotherPlan close={() => setAdding(false)} done={() => { setAdding(false); reload(); }} />}
        </CustomerShell>
    );
}

function AnotherPlan({ close, done }: { close: () => void; done: () => void }) {
    const [choice, setChoice] = useState<PlanChoice>({ plan: OPEN_PLANS.at(-1) ?? "card", amount: "" });
    const { busy, error, run } = useAction();
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            await post("another-plan", { plan: choice.plan, amount: Number(choice.amount) });
            done();
        });
    };
    return (
        <Modal title="Another Plan" note="SIRE India will check your request. You keep the same login." close={close}>
            <form onSubmit={submit} className="space-y-5">
                <PlanPicker value={choice} onChange={setChoice} />
                <Problem>{error}</Problem>
                <BigButton busy={busy}>Submit Request</BigButton>
            </form>
        </Modal>
    );
}
