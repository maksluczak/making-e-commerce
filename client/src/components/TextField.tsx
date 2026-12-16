import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export default function TextField({ label, error, id, name, className = "", ...props }: TextFieldProps) {
    const inputId = id ?? name;

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label htmlFor={inputId} className="text-xs uppercase tracking-widest text-muted">
                {label}
            </label>
            <input
                id={inputId}
                name={name}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${inputId}-error` : undefined}
                className="border border-line bg-white px-3 py-2.5 text-sm aria-invalid:border-danger"
                {...props}
            />
            {error && <p id={`${inputId}-error`} className="text-xs text-danger">{error}</p>}
        </div>
    );
}
