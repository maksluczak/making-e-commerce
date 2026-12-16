import ProductImage from "@/components/ProductImage";
import ImageUpload from "./ImageUpload";
import StockInput from "./StockInput";
import type { AdminColor } from "./types";

export default function ColorCard({ color, onChanged }: { color: AdminColor; onChanged: () => void }) {
    return (
        <article className="flex flex-col gap-4 border border-line p-5">
            <header className="flex items-center gap-3">
                <span className="size-5 rounded-full border border-line" style={{ backgroundColor: color.hexCode }} />
                <h3 className="text-sm uppercase tracking-widest">{color.name}</h3>
            </header>
            <div className="flex flex-wrap items-end gap-3">
                {color.imageUrls.map((url) => (
                    <ProductImage key={url} src={url} alt={color.name} className="h-28 w-21 border border-line" />
                ))}
                <ImageUpload colorId={color.id} onUploaded={onChanged} />
            </div>
            <div className="flex flex-col gap-2">
                {color.variants.map((variant) => <StockInput key={variant.id} variant={variant} />)}
            </div>
        </article>
    );
}
