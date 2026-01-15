import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CheckCircle2, FileCheck, Scale, Shield } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

export function LegalTransparency() {
    return (
        <section className="bg-white py-24">
            <SectionWrapper className="py-0">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <SectionHeading
                        title="Absolute Legal Clarity"
                        subtitle="We understand that for the intelligent investor, safety is paramount. We provide complete transparency on every square foot."
                        centered
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Doc 1 */}
                    <div className="flex flex-col items-start p-6 border-l-2 border-accent/30 hover:border-accent bg-background transition-colors h-full">
                        <FileCheck className="h-8 w-8 text-primary mb-6" />
                        <h3 className="font-heading font-bold text-xl text-primary mb-3">Sale Deed</h3>
                        <p className="text-slate-600 text-sm leading-relaxed font-light">
                            The primary title document proving ownership. We ensure a clear, unencumbered path from the original landowner to you.
                        </p>
                    </div>

                    {/* Doc 2 */}
                    <div className="flex flex-col items-start p-6 border-l-2 border-accent/30 hover:border-accent bg-background transition-colors h-full">
                        <Scale className="h-8 w-8 text-primary mb-6" />
                        <h3 className="font-heading font-bold text-xl text-primary mb-3">Patta & RTC</h3>
                        <p className="text-slate-600 text-sm leading-relaxed font-light">
                            Government revenue records (Pahani/RTC) reflecting the current legal status, crops grown, and ownership history.
                        </p>
                    </div>

                    {/* Doc 3 */}
                    <div className="flex flex-col items-start p-6 border-l-2 border-accent/30 hover:border-accent bg-background transition-colors h-full">
                        <CheckCircle2 className="h-8 w-8 text-primary mb-6" />
                        <h3 className="font-heading font-bold text-xl text-primary mb-3">Adangal</h3>
                        <p className="text-slate-600 text-sm leading-relaxed font-light">
                            Administrative village records confirming the land classification and ensuring no government acquisition claims exist.
                        </p>
                    </div>

                    {/* Doc 4 */}
                    <div className="flex flex-col items-start p-6 border-l-2 border-accent/30 hover:border-accent bg-background transition-colors h-full">
                        <Shield className="h-8 w-8 text-primary mb-6" />
                        <h3 className="font-heading font-bold text-xl text-primary mb-3">Encumbrance Certificate</h3>
                        <p className="text-slate-600 text-sm leading-relaxed font-light">
                            A 30-year check (EC) to guarantee that the property is free from any monetary or legal liabilities.
                        </p>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-slate-500 font-light italic">
                        * All legal documents are available for verification by your legal counsel prior to any commitment.
                    </p>
                </div>
            </SectionWrapper>
        </section>
    );
}
