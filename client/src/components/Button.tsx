import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const BASE = "inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-40";

const VARIANTS: Record<Variant, string> = {
    primary: "bg-ink text-white hover:bg-neutral-700",
    secondary: "border border-ink bg-white text-ink hover:bg-ink hover:text-white",
    ghost: "text-ink underline-offset-4 hover:underline",
};

export function buttonClasses(variant: Variant = "primary", extra = "") {
    return `${BASE} ${VARIANTS[variant]} ${extra}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    isLoading?: boolean;
}

export default function Button({ variant = "primary", isLoading = false, className = "", children, disabled, type = "button", ...props }: ButtonProps) {
    return (
        <button type={type} className={buttonClasses(variant, className)} disabled={disabled || isLoading} {...props}>
            {isLoading && <span className="size-3 animate-spin rounded-full border border-current border-t-transparent" aria-hidden="true" />}
            {children}
        </button>
    );
}
