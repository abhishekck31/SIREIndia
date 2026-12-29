"use client";

import { useState } from "react";
import { AdminShell } from "@/components/portal/AdminShell";
import { LoginDetailsDialog } from "@/components/portal/AdminDialogs";
import { BigButton, Cell, DarkTable, Field, Loading, Modal, Note, PillButton, Problem, SelectField } from "@/components/portal/ui";
import { post, useAction, useApi, type Person, type PlanKind, type Referrer } from "@/lib/portal/api";
import { formatMobile, formatTime, PLAN_NAME } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

interface PlanRequest {
    id: number;
    name: string;
    mobile: string;
    kind: PlanKind;
    amount: number;
    sentAt: string;
    customer: Person | null;
    referredBy: Referrer | null;
    sameMobile: Person[];
}

interface Approved {
    customer: Person;
    password: string | null;
}

export default function RequestsPage() {
    const { data, error, reload } = useApi<{ firstDue: string; requests: PlanRequest[] }>("admin/requests");
    const [open, setOpen] = useState<PlanRequest | null>(null);
    const [approved, setApproved] = useState<Approved | null>(null);

    const count = data?.requests.length ?? 0;
    return (
        <AdminShell title="New Account Requests">
            {!data ? <Loading error={error} retry={reload} /> : (
                <DarkTable
                    title="Waiting for approval" badge={`${count} new ${count === 1 ? "request" : "requests"}`}
                    head={["Name", "Mobile Number", "Plan", ">Amount", "Came Through", "Sent", ""]}
                    empty={!count && "No new requests. When someone fills in Create Account, they show here."}
                >
                    {data.requests.map((request) => (
                        <tr key={request.id} className="h-16">
                            <Cell>
                                <span className="font-bold text-white text-base">{request.name}</span>
                                {request.customer && <span className="block text-amber-500 text-xs">Already {request.customer.id}</span>}
                            </Cell>
                            <Cell mono>{formatMobile(request.mobile)}</Cell>
                            <Cell>{PLAN_NAME[request.kind]}</Cell>
                            <Cell mono right>{formatINR(request.amount)}{request.kind === "card" && <span className="block text-xs font-normal text-stone-400">a month</span>}</Cell>
                            <Cell>{request.referredBy && <>{request.referredBy.name}<span className="block font-mono text-xs text-amber-500">{request.referredBy.code}</span></>}</Cell>
                            <Cell>{formatTime(request.sentAt)}</Cell>
                            <Cell><PillButton green onClick={() => setOpen(request)}>Approve</PillButton></Cell>
                        </tr>
                    ))}
                </DarkTable>
            )}
            {open && data && (
                <ApproveDialog
                    request={open} firstDue={data.firstDue} close={() => setOpen(null)}
                    done={(result) => { setOpen(null); if (result?.password) setApproved(result); reload(); }}
                />
            )}
            {approved?.password && <LoginDetailsDialog customer={approved.customer} password={approved.password} close={() => setApproved(null)} />}
        </AdminShell>
    );
}

function ApproveDialog({ request, firstDue, close, done }: {
    request: PlanRequest;
    firstDue: string;
    close: () => void;
    done: (result?: Approved) => void;
}) {
    const [due, setDue] = useState(firstDue);
    const [existingId, setExistingId] = useState("");
    const approve = useAction();
    const decline = useAction();
    const card = request.kind === "card";

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        approve.run(async () => {
            done(await post<Approved>(`admin/requests/${request.id}/approve`, { existingId, ...(card && { firstDue: due }) }));
        });
    };
    return (
        <Modal
            title={`Approve ${request.name}`} close={close}
            note={`${PLAN_NAME[request.kind]}, ${formatINR(request.amount)}${card ? " a month" : " once"}, ${formatMobile(request.mobile)}`}
        >
            <form onSubmit={submit} className="space-y-5">
                {request.sameMobile.length > 0 && (
                    <>
                        <Note>This mobile number already belongs to a customer. Call them before you add the plan to that account.</Note>
                        <SelectField label="Login" required={false} value={existingId} onChange={(e) => setExistingId(e.target.value)}>
                            <option value="">Make a new User ID</option>
                            {request.sameMobile.map((p) => <option key={p.id} value={p.id}>Add to {p.id}, {p.name}</option>)}
                        </SelectField>
                    </>
                )}
                {card && (
                    <Field label="First Payment Due" type="date" value={due} onChange={(e) => setDue(e.target.value)} hint="The other payments fall on the same day of each month." />
                )}
                <Problem>{approve.error || decline.error}</Problem>
                <BigButton color="green" busy={approve.busy}>Approve</BigButton>
                <BigButton
                    type="button" color="plain" busy={decline.busy}
                    onClick={() => decline.run(async () => { await post(`admin/requests/${request.id}/reject`); done(); })}
                >
                    Decline This Request
                </BigButton>
            </form>
        </Modal>
    );
}
