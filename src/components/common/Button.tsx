import React from "react";

import { cn } from '../utils/utils'

interface SaffronButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    fullWidth?: boolean;
}

export const SaffronButton = React.forwardRef<HTMLButtonElement, SaffronButtonProps>(
    ({ children, className, fullWidth = false, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ease-in-out",
                    "hover:scale-105 hover:brightness-110 hover:shadow-lg",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    fullWidth && "w-full",
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );
    }
);


SaffronButton.displayName = "SaffronButton";
