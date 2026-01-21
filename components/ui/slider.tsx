"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
    HTMLInputElement,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> & { value: number[]; onValueChange: (val: number[]) => void; max: number; min: number; step: number }
>(({ className, value, onValueChange, max, min, step, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onValueChange([parseFloat(e.target.value)]);
    }

    return (
        <input
            type="range"
            ref={ref}
            className={cn(
                "w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary",
                className
            )}
            min={min}
            max={max}
            step={step}
            value={value[0]}
            onChange={handleChange}
            {...props}
        />
    )
})
Slider.displayName = "Slider"

export { Slider }
