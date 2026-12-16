"use client";

import Link from "next/link";
import { X } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { useSubmit } from "@/hooks/useSubmit";
import { formatPrice } from "@/utils/format";
import type { CartItem } from "./types";
import { useCart } from "./useCart";

const QUANTITIES = Array.from({ length: 10 }, (_, index) => index + 1);

export default function CartItemRow({ item }: { item: CartItem }) {
    const { updateItem, removeItem } = useCart();
    const { submit, error, isSubmitting } = useSubmit();

    return (
        <li className="flex gap-4 border-b border-line py-5">
            <ProductImage src={item.imageUrl} alt={item.productName} className="h-28 w-21 shrink-0 border border-line" />
            <div className="flex flex-1 flex-col gap-1">
                <div className="flex justify-between gap-4">
                    <Link href={`/products/${item.productSlug}`} className="text-sm uppercase hover:underline">{item.productName}</Link>
                    <span className="text-sm font-medium">{formatPrice(item.lineTotal)}</span>
                </div>
                <p className="text-xs uppercase tracking-widest text-muted">{item.colorName} · {item.size}</p>
                {!item.inStock && <p className="text-xs text-danger">Not enough pieces in stock. Lower the quantity.</p>}
                <div className="mt-auto flex items-center gap-4">
                    <select
                        aria-label={`Quantity of ${item.productName}`}
                        value={item.quantity}
                        disabled={isSubmitting}
                        onChange={(e) => submit(() => updateItem(item.id, Number(e.target.value)))}
                        className="border border-line px-2 py-1 text-sm"
                    >
                        {QUANTITIES.map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                    </select>
                    <button type="button" disabled={isSubmitting} onClick={() => submit(() => removeItem(item.id))} className="flex items-center gap-1 text-xs uppercase tracking-widest hover:underline">
                        <X className="size-3" /> Remove
                    </button>
                </div>
                {error && <p role="alert" className="text-xs text-danger">{error}</p>}
            </div>
        </li>
    );
}
