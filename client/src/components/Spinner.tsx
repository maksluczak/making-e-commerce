export default function Spinner({ label = "Loading…" }: { label?: string }) {
    return (
        <div className="flex flex-col items-center gap-3 py-16 text-sm text-muted" role="status">
            <span className="size-6 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true" />
            <p>{label}</p>
        </div>
    );
}
