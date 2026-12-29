"use client";

import { AdminShell } from "@/components/portal/AdminShell";
import { CopyRow, Loading, Note, Problem } from "@/components/portal/ui";
import { useApi, type Bank } from "@/lib/portal/api";
import { formatAccountNumber } from "@/lib/portal/format";

interface PayDetails {
    upi: { upiId: string; name: string; qr: string } | null;
    bank: Bank | null;
    problems: { upi: string[]; bank: string[] };
}

/** What customers see when they pay, so that the office can compare it with its own UPI app and passbook. */
export default function PayDetailsPage() {
    const { data, error, reload } = useApi<PayDetails>("admin/pay-details");
    return (
        <AdminShell title="Pay Details">
            {!data ? <Loading error={error} retry={reload} /> : (
                <>
                    <Note>
                        Customers send their money here. Compare every letter and number with your UPI app and passbook, then scan the
                        QR code and check the name it shows. To change a detail, open the site&apos;s settings in Cloudflare.
                    </Note>
                    <div className="grid lg:grid-cols-2 gap-6 items-start">
                        <Card title="Card Scheme" how="By UPI" problems={data.problems.upi}>
                            {data.upi && (
                                <>
                                    {/* eslint-disable-next-line @next/next/no-img-element -- made by the server, nothing to optimise */}
                                    <img src={data.upi.qr} alt={`QR code for ${data.upi.upiId}`} className="w-56 h-56 mx-auto border border-neutral-200 rounded-2xl p-2 mb-4" />
                                    <CopyRow label="UPI ID" value={data.upi.upiId} />
                                    <CopyRow label="Name" value={data.upi.name} />
                                </>
                            )}
                        </Card>
                        <Card title="Monthly Income Plan" how="By bank transfer" problems={data.problems.bank}>
                            {data.bank && (
                                <>
                                    <CopyRow label="Account Name" value={data.bank.holder} />
                                    <CopyRow label="Bank" value={data.bank.bankName} />
                                    <CopyRow label="Account Number" value={formatAccountNumber(data.bank.number)} copy={data.bank.number} />
                                    <CopyRow label="IFSC Code" value={data.bank.ifsc} />
                                </>
                            )}
                        </Card>
                    </div>
                </>
            )}
        </AdminShell>
    );
}

function Card({ title, how, problems, children }: { title: string; how: string; problems: string[]; children: React.ReactNode }) {
    return (
        <section className="bg-white rounded-[2rem] shadow-sm p-6 md:p-8 space-y-4">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
                <p className="text-neutral-600">{how}</p>
            </div>
            <Problem>{problems.length > 0 && `Customers can't pay yet. Please check in Cloudflare: ${problems.join(", ")}.`}</Problem>
            {children && <div>{children}</div>}
        </section>
    );
}
