"use client";

import Link from "next/link";
import { useSubmit } from "@/hooks/useSubmit";
import { formatPrice } from "@/utils/format";
import { setProductActive } from "./adminApi";
import type { AdminProduct } from "./types";

function ActiveToggle({ product, onChanged }: { product: AdminProduct; onChanged: () => void }) {
    const { submit, isSubmitting } = useSubmit();

    return (
        <button
            type="button"
            disabled={isSubmitting}
            onClick={() => submit(async () => { await setProductActive(product.id, !product.isActive); onChanged(); })}
            className="text-xs uppercase tracking-widest underline-offset-4 hover:underline"
        >
            {product.isActive ? "Hide" : "Publish"}
        </button>
    );
}

export default function ProductTable({ products, onChanged }: { products: AdminProduct[]; onChanged: () => void }) {
    return (
        <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
            <tr>
                <th className="py-3 font-normal">Name</th>
                <th className="py-3 font-normal">Colors</th>
                <th className="py-3 font-normal">Stock</th>
                <th className="py-3 font-normal">Status</th>
                <th className="py-3 text-right font-normal">Price</th>
                <th />
            </tr>
            </thead>
            <tbody>
            {products.map((product) => (
                <tr key={product.id} className="border-b border-soft">
                    <td className="py-3"><Link href={`/admin/products/${product.id}`} className="underline underline-offset-4">{product.name}</Link></td>
                    <td className="py-3">{product.colors.length}</td>
                    <td className="py-3">{product.colors.flatMap((c) => c.variants).reduce((sum, v) => sum + v.stock, 0)}</td>
                    <td className="py-3">{product.isActive ? "Visible" : "Hidden"}</td>
                    <td className="py-3 text-right">{formatPrice(product.price)}</td>
                    <td className="py-3 text-right"><ActiveToggle product={product} onChanged={onChanged} /></td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
