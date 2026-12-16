import EmptyState from "@/components/EmptyState";
import ProductCard from "./ProductCard";
import type { ProductListItem } from "./types";

export default function ProductGrid({ products }: { products: ProductListItem[] }) {
    if (products.length === 0) {
        return <EmptyState title="No products" text="Nothing matches the selected filters" />;
    }

    return (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
