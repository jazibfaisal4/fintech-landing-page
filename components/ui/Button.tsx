import type { ButtonHTMLAttributes, ReactNode } from "react";

/** Prop definitions for the reusable Button component. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual style variant */
    variant?: "primary" | "accent" | "ghost";
    /** Size preset */
    size?: "sm" | "md" | "lg";
    /** Button content */
    children: ReactNode;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
        "bg-primary text-white hover:bg-primary-light shadow-md cursor-pointer",
    accent:
        "bg-accent text-white hover:opacity-90 cursor-pointer",
    ghost:
        "bg-transparent text-foreground hover:opacity-70 cursor-pointer",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "px-4 py-2 text-sm rounded-md",
    md: "px-6 py-3 text-base rounded-lg",
    lg: "px-8 py-3.5 text-base font-bold rounded-lg",
};

export default function Button({
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
}: ButtonProps) {
    return (
        <button
            className={`${variantStyles[variant]} ${sizeStyles[size]} transition-colors ${className}`}
            {...rest}
        >
            {children}
        </button>
    );
}
