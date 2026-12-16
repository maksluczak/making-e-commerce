import Button from "./Button";

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <nav className="mt-10 flex items-center justify-center gap-4" aria-label="Pagination">
            <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
                Previous
            </Button>
            <span className="text-sm text-muted">
                {page} / {totalPages}
            </span>
            <Button variant="secondary" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
                Next
            </Button>
        </nav>
    );
}
