"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import TextField from "@/components/TextField";
import { useSubmit } from "@/hooks/useSubmit";
import { toSlug } from "@/utils/slug";
import type { AddColorRequest, SizeStock } from "./types";

const DEFAULT_SIZES: SizeStock[] = ["S", "M", "L", "XL"].map((size) => ({ size, stock: 0 }));

export default function ColorForm({ onSubmit }: { onSubmit: (data: AddColorRequest) => Promise<void> }) {
    const [name, setName] = useState("");
    const [hexCode, setHexCode] = useState("#000000");
    const [sizes, setSizes] = useState(DEFAULT_SIZES);
    const { submit, error, fieldErrors, isSubmitting } = useSubmit();

    const updateSize = (index: number, changes: Partial<SizeStock>) =>
        setSizes(sizes.map((size, i) => (i === index ? { ...size, ...changes } : size)));

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit(async () => {
            await onSubmit({ name, slug: toSlug(name), hexCode, sizes: sizes.filter((s) => s.size.trim() !== "") });
            setName("");
            setSizes(DEFAULT_SIZES);
        });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 border border-line p-5">
            <h3 className="text-sm uppercase tracking-widest">New color</h3>
            <div className="flex flex-wrap items-end gap-4">
                <TextField label="Name" name="colorName" required maxLength={50} value={name} error={fieldErrors.name ?? fieldErrors.slug} onChange={(e) => setName(e.target.value)} />
                <label className="flex flex-col gap-1 text-xs uppercase tracking-widest text-muted">
                    Color
                    <input type="color" value={hexCode} onChange={(e) => setHexCode(e.target.value)} className="h-10.5 w-16 border border-line" />
                </label>
            </div>
            <table className="w-fit text-sm">
                <thead className="text-xs uppercase tracking-widest text-muted">
                <tr><th className="text-left font-normal">Size</th><th className="text-left font-normal">Stock</th><th /></tr>
                </thead>
                <tbody>
                {sizes.map((row, index) => (
                    <tr key={index}>
                        <td className="py-1 pr-2"><input aria-label="Size" maxLength={10} value={row.size} onChange={(e) => updateSize(index, { size: e.target.value })} className="w-24 border border-line px-2 py-1" /></td>
                        <td className="py-1 pr-2"><input aria-label="Stock" type="number" min={0} max={100000} value={row.stock} onChange={(e) => updateSize(index, { stock: Number(e.target.value) })} className="w-24 border border-line px-2 py-1" /></td>
                        <td><button type="button" onClick={() => setSizes(sizes.filter((_, i) => i !== index))} className="text-xs uppercase hover:underline">Remove</button></td>
                    </tr>
                ))}
                </tbody>
            </table>
            <div className="flex gap-3">
                <Button variant="secondary" onClick={() => setSizes([...sizes, { size: "", stock: 0 }])}>Add size</Button>
                <Button type="submit" isLoading={isSubmitting}>Add color</Button>
            </div>
            {fieldErrors.sizes && <p className="text-xs text-danger">{fieldErrors.sizes}</p>}
            <ErrorMessage message={error} />
        </form>
    );
}
