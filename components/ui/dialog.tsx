"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
}

const Dialog = ({ open, onOpenChange, children }: DialogProps) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => onOpenChange(false)}
            />
            {children}
        </div>
    )
}

const DialogContent = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <div className={cn("relative z-50 w-full bg-white rounded-lg shadow-lg p-6 animate-in fade-in zoom-in duration-200", className)}>
            {children}
        </div>
    )
}

const DialogHeader = ({ className, children }: { className?: string, children: React.ReactNode }) => (
    <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left mb-4", className)}>
        {children}
    </div>
)

const DialogTitle = ({ className, children }: { className?: string, children: React.ReactNode }) => (
    <div className={cn("text-lg font-semibold leading-none tracking-tight", className)}>
        {children}
    </div>
)

const DialogDescription = ({ className, children }: { className?: string, children: React.ReactNode }) => (
    <p className={cn("text-sm text-muted-foreground", className)}>
        {children}
    </p>
)

export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription }
