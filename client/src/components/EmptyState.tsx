import type { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    text?: string;
    action?: ReactNode;
}

export default function EmptyState({ title, text, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
            <h2 className="text-3xl font-light uppercase tracking-widest">{title}</h2>
            {text && <p className="text-xs uppercase tracking-[0.3em] text-muted">{text}</p>}
            {action}
        </div>
    );
}
