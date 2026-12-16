import type { ProductColor } from "./types";

interface ColorPickerProps {
    colors: ProductColor[];
    selectedId: string;
    onSelect: (color: ProductColor) => void;
}

export default function ColorPicker({ colors, selectedId, onSelect }: ColorPickerProps) {
    const selected = colors.find((color) => color.id === selectedId);

    return (
        <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-xs uppercase tracking-widest text-muted">Color: {selected?.name}</legend>
            <div className="flex gap-3">
                {colors.map((color) => (
                    <button
                        key={color.id}
                        type="button"
                        title={color.name}
                        aria-label={color.name}
                        aria-pressed={color.id === selectedId}
                        onClick={() => onSelect(color)}
                        className="size-8 rounded-full border border-line outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-ink"
                        style={{ backgroundColor: color.hexCode }}
                    />
                ))}
            </div>
        </fieldset>
    );
}
