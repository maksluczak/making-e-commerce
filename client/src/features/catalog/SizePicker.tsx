import type { Variant } from "./types";

interface SizePickerProps {
    variants: Variant[];
    selectedId: string | null;
    onSelect: (variantId: string) => void;
}

export default function SizePicker({ variants, selectedId, onSelect }: SizePickerProps) {
    return (
        <fieldset>
            <legend className="mb-3 text-xs uppercase tracking-widest text-muted">Size</legend>
            <div className="flex flex-wrap gap-2">
                {variants.map((variant) => (
                    <button
                        key={variant.id}
                        type="button"
                        disabled={!variant.inStock}
                        aria-pressed={variant.id === selectedId}
                        onClick={() => onSelect(variant.id)}
                        className="h-12 min-w-14 border border-line px-3 text-sm font-medium hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:text-muted disabled:line-through disabled:hover:bg-white aria-pressed:bg-ink aria-pressed:text-white"
                    >
                        {variant.size}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}
