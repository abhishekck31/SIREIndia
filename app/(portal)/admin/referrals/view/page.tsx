"use client";

import { useState } from "react";
import Link from "next/link";
import { withAddressId } from "@/components/portal/AddressId";
import { AdminShell } from "@/components/portal/AdminShell";
import { PartnerForm } from "@/components/portal/PartnerForm";
import { Cell, DarkTable, Loading, Modal, PillLink, TextButton, Tile } from "@/components/portal/ui";
import { useApi, type Partner, type Person, type PlanKind } from "@/lib/portal/api";
import { formatMobile, PARTNER_KIND_NAME, PLAN_NAME } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

interface PartnerPage {
    partner: Partner;
    customers: { planId: number; customer: Person; kind: PlanKind; amount: number; paid: number; payments: number }[];
}

export default withAddressId(function PartnerDetailPage({ id }) {
    const { data, error, reload } = useApi<PartnerPage>(`admin/partners/${encodeURIComponent(id)}`);
    const [changing, setChanging] = useState(false);

    if (!data) return <AdminShell><Loading error={error} retry={reload} /></AdminShell>;
    const { partner, customers } = data;
    return (
        <AdminShell title={partner.name} note={`${PARTNER_KIND_NAME[partner.kind]}, ${formatMobile(partner.mobile)}`}>
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-2">
                <Link href="/admin/referrals" className="text-sm font-bold text-neutral-600 hover:text-orange-600">← Referral Codes</Link>
                <TextButton onClick={() => setChanging(true)}>Change details</TextButton>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
                <Tile label="Referral code" value={partner.code} note={`Aadhaar ending ${partner.aadhaarLast4}`}>
                    <TextButton onClick={() => navigator.clipboard?.writeText(partner.code)}>Copy</TextButton>
                </Tile>
                <Tile label="Customers brought" value={partner.customers} />
                <Tile label="Have paid" value={partner.paying} note="at least one payment marked done" />
            </div>
            <DarkTable
                title="Their customers" head={["Customer", "User ID", "Mobile Number", "Plan", ">Amount", "Payments Done", ""]}
                empty={!customers.length && "No customers through this code yet."}
            >
                {customers.map((row) => (
                    <tr key={row.planId} className="h-16">
                        <Cell className="font-bold text-white text-base">{row.customer.name}</Cell>
                        <Cell className="font-mono text-amber-500">{row.customer.id}</Cell>
                        <Cell mono>{formatMobile(row.customer.mobile)}</Cell>
                        <Cell>{PLAN_NAME[row.kind]}</Cell>
                        <Cell mono right>{formatINR(row.amount)}</Cell>
                        <Cell>{row.paid} of {row.payments}</Cell>
                        <Cell><PillLink href={`/admin/customers/view?id=${row.customer.id}`}>Open</PillLink></Cell>
                    </tr>
                ))}
            </DarkTable>
            {changing && (
                <Modal title="Change Details" note={`The code stays ${partner.code}.`} close={() => setChanging(false)}>
                    <PartnerForm partner={partner} button="Save" done={() => { setChanging(false); reload(); }} />
                </Modal>
            )}
        </AdminShell>
    );
});
