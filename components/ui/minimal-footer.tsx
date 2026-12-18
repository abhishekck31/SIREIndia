import * as React from "react"
import { cn } from "@/lib/utils"

interface FooterLink {
    label: React.ReactNode
    href: string
}

interface FooterColumn {
    title: string
    links: FooterLink[]
}

interface MinimalFooterProps extends React.HTMLAttributes<HTMLElement> {
    brandDetails?: {
        title: string
        description: string
    }
    columns?: FooterColumn[]
    socials?: React.ReactNode
    copyright?: string
    bottomLinks?: FooterLink[]
    /** Optional full-width content shown between the columns and the bottom bar. */
    extraContent?: React.ReactNode
}

export function MinimalFooter({
    className,
    brandDetails,
    columns,
    socials,
    copyright,
    bottomLinks,
    extraContent,
    ...props
}: MinimalFooterProps) {
    return (
        <footer
            className={cn(
                "bg-background text-foreground py-12 border-t border-border/40",
                className
            )}
            {...props}
        >
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-4">
                        {brandDetails && (
                            <div className="max-w-xs">
                                <h3 className="text-2xl font-bold font-heading mb-4 tracking-tight">
                                    {brandDetails.title}
                                </h3>
                                <p className="text-inherit opacity-70 text-sm leading-relaxed mb-6">
                                    {brandDetails.description}
                                </p>
                            </div>
                        )}
                        {socials && <div className="mt-8">{socials}</div>}
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {columns?.map((col, idx) => (
                            <div key={idx}>
                                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-inherit font-bold opacity-90">
                                    {col.title}
                                </h4>
                                <ul className="space-y-3">
                                    {col.links.map((link, linkIdx) => (
                                        <li key={linkIdx}>
                                            <a
                                                href={link.href}
                                                className="text-inherit opacity-70 hover:opacity-100 hover:text-white transition-all text-sm"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {extraContent && <div className="mb-16">{extraContent}</div>}

                {/* Bottom Section */}
                <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-inherit opacity-50">
                        {copyright || `© ${new Date().getFullYear()} All rights reserved.`}
                    </p>
                    {bottomLinks && (
                        <div className="flex gap-6">
                            {bottomLinks.map((link, idx) => (
                                <a
                                    key={idx}
                                    href={link.href}
                                    className="text-xs text-inherit opacity-50 hover:opacity-100 transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </footer>
    )
}
