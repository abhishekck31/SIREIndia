import { ShieldCheck, Leaf, TrendingUp, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

const features = [
    {
        icon: ShieldCheck,
        title: "Legal Clarity",
        description: "100% legally verified landscapes with clear titles. We prioritize transparency and security in every transaction."
    },
    {
        icon: Leaf,
        title: "Professional Management",
        description: "From planting to harvesting, our expert agronomists handle all farm operations, ensuring optimal yield and health."
    },
    {
        icon: TrendingUp,
        title: "Long-Term Growth",
        description: "Strategic location selection and high-value crop planning designed to maximize land appreciation and annual returns."
    },
    {
        icon: Users,
        title: "Transparent Ownership",
        description: "Stay connected with your land through regular updates, digital reports, and unrestricted access to your estate."
    }
];

export function WhyChooseUs() {
    return (
        <div className="bg-primary/5 border-y border-primary/5">
            <SectionWrapper>
                <SectionHeading
                    title="Why Invest With SIRE India"
                    subtitle="We build trust through transparency, expertise, and a commitment to sustainable growth."
                    centered
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300">
                            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold font-heading text-primary mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
