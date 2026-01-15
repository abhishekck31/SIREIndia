import { LucideIcon, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href?: string;
    className?: string;
}

export function ServiceCard({
    title,
    description,
    icon: Icon,
    href = "/services",
    className,
}: ServiceCardProps) {
    return (
        <div className={cn(
            "group relative flex flex-col p-8 bg-white border border-slate-100 rounded-lg shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent/20",
            className
        )}>
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <Icon className="h-6 w-6" />
            </div>

            <h3 className="mb-3 text-xl font-bold font-heading text-primary group-hover:text-accent transition-colors">
                {title}
            </h3>

            <p className="mb-6 text-slate-600 leading-relaxed text-sm flex-grow">
                {description}
            </p>

            <Link href={href} className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
        </div>
    );
}
