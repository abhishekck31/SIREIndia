"use client";

import { useState } from "react";
import { AdminShell } from "@/components/portal/AdminShell";
import { PartnerForm } from "@/components/portal/PartnerForm";
import { BigButton, Cell, CopyRow, DarkTable, Loading, Modal, PillButton, PillLink } from "@/components/portal/ui";
import { useApi, type Partner } from "@/lib/portal/api";
import { formatMobile, PARTNER_KIND_NAME } from "@/lib/portal/format";

/** Everyone who brings customers, with their code and how many came through them. */
export default function ReferralsPage() {
    const { data, error, reload } = useApi<{ partners: Partner[] }>("admin/partners");
    const [adding, setAdding] = useState(false);
    const [made, setMade] = useState<Partner | null>(null);

    return (
        <AdminShell title="Referral Codes" side={<PillButton green onClick={() => setAdding(true)}>Add a Person</PillButton>}>
            {!data ? <Loading error={error} retry={reload} /> : (
                <DarkTable
                    title="Employees and partners" badge={`${data.partners.reduce((sum, partner) => sum + partner.customers, 0)} customers through codes`}
                    head={["Name", "Referral Code", "Type", "Mobile Number", "Aadhaar", ">Customers", ">Have Paid", ""]}
                    empty={!data.partners.length && "No one yet. Add an employee or partner to make their referral code."}
                >
                    {data.partners.map((partner) => (
                        <tr key={partner.id} className="h-16">
                            <Cell className="font-bold text-white text-base">{partner.name}</Cell>
                            <Cell className="font-mono text-amber-500">{partner.code}</Cell>
                            <Cell>{PARTNER_KIND_NAME[partner.kind]}</Cell>
                            <Cell mono>{formatMobile(partner.mobile)}</Cell>
                            <Cell className="font-mono">XXXX {partner.aadhaarLast4}</Cell>
                            <Cell mono right>{String(partner.customers)}</Cell>
                            <Cell mono right>{String(partner.paying)}</Cell>
                            <Cell><PillLink href={`/admin/referrals/view?id=${partner.id}`}>Open</PillLink></Cell>
                        </tr>
                    ))}
                </DarkTable>
            )}
            {adding && (
                <Modal title="Add a Person" note="They get their own referral code to give to customers." close={() => setAdding(false)}>
                    <PartnerForm button="Make Referral Code" done={(partner) => { setAdding(false); setMade(partner ?? null); reload(); }} />
                </Modal>
            )}
            {made && (
                <Modal title="Code Ready" note={`${made.name} gives this code to customers. You can put it on their ID card too.`}>
                    <div className="border border-neutral-200 rounded-2xl px-5"><CopyRow label="Referral Code" value={made.code} /></div>
                    <BigButton type="button" color="plain" onClick={() => setMade(null)}>Done</BigButton>
                </Modal>
            )}
        </AdminShell>
    );
}
