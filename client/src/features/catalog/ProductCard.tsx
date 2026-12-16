import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { formatPrice } from "@/utils/format";
import type { ProductListItem } from "./types";

export default function ProductCard({ product }: { product: ProductListItem }) {
    return (
        <Link href={`/products/${product.slug}`} className="group flex flex-col border border-line">
            <ProductImage src={product.imageUrl} alt={product.name} className="aspect-[3/4] w-full border-b border-line" />
            <div className="flex flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="text-sm font-light uppercase group-hover:underline">{product.name}</h2>
                    <span className="shrink-0 text-sm font-medium">{formatPrice(product.price)}</span>
                </div>
                <ul className="flex gap-1.5" aria-label="Colors">
                    {product.colors.map((color) => (
                        <li key={color.slug} title={color.name} className="size-3 rounded-full border border-line" style={{ backgroundColor: color.hexCode }} />
                    ))}
                </ul>
            </div>
        </Link>
    );
}
