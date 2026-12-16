import type { SelectHTMLAttributes } from "react";

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: { value: string; label: string }[];
    error?: string;
}

export default function SelectField({ label, options, error, id, name, className = "", ...props }: SelectFieldProps) {
    const selectId = id ?? name;

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label htmlFor={selectId} className="text-xs uppercase tracking-widest text-muted">
                {label}
            </label>
            <select id={selectId} name={name} className="border border-line bg-white px-3 py-2.5 text-sm" {...props}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <p className="text-xs text-danger">{error}</p>}
        </div>
    );
}
