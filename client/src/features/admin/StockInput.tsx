"use client";

import { useState } from "react";
import Button from "@/components/Button";
import { useSubmit } from "@/hooks/useSubmit";
import { setStock } from "./adminApi";
import type { AdminVariant } from "./types";

export default function StockInput({ variant }: { variant: AdminVariant }) {
    const [stock, setStockValue] = useState(String(variant.stock));
    const [saved, setSaved] = useState(variant.stock);
    const { submit, error, isSubmitting } = useSubmit();

    const save = () => submit(async () => {
        await setStock(variant.id, Number(stock));
        setSaved(Number(stock));
    });

    return (
        <div className="flex items-center gap-2 text-sm">
            <span className="w-10 font-medium">{variant.size}</span>
            <input aria-label={`Stock for size ${variant.size}`} type="number" min={0} max={100000} value={stock} onChange={(e) => setStockValue(e.target.value)} className="w-24 border border-line px-2 py-1" />
            <Button variant="ghost" className="px-2 py-1" disabled={Number(stock) === saved} isLoading={isSubmitting} onClick={save}>Save</Button>
            {error && <span role="alert" className="text-xs text-danger">{error}</span>}
        </div>
    );
}
