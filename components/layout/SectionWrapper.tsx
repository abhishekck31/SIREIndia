import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    containerClassName?: string;
}

export function SectionWrapper({
    children,
    className,
    containerClassName,
    ...props
}: SectionWrapperProps) {
    return (
        <section className={cn("section-padding w-full", className)} {...props}>
            <div className={cn("container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl", containerClassName)}>
                {children}
            </div>
        </section>
    );
}
