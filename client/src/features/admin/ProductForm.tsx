"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import SelectField from "@/components/SelectField";
import TextField from "@/components/TextField";
import { getCategories } from "@/features/catalog/catalogApi";
import type { Gender } from "@/features/catalog/types";
import { useFetch } from "@/hooks/useFetch";
import { useSubmit } from "@/hooks/useSubmit";
import { toSlug } from "@/utils/slug";
import type { SaveProductRequest } from "./types";

const GENDERS = [
    { value: "Unisex", label: "Unisex" },
    { value: "Female", label: "Women" },
    { value: "Male", label: "Men" },
];

const EMPTY: SaveProductRequest = { name: "", slug: "", description: "", gender: "Unisex", price: 0, categorySlug: "" };

interface ProductFormProps {
    initial?: SaveProductRequest;
    submitLabel: string;
    onSubmit: (data: SaveProductRequest) => Promise<void>;
}

// Create and edit use the same form; only the starting values and the API call differ.
export default function ProductForm({ initial = EMPTY, submitLabel, onSubmit }: ProductFormProps) {
    const [form, setForm] = useState(initial);
    const [price, setPrice] = useState(initial.price ? String(initial.price) : "");
    const { data: categories } = useFetch(getCategories);
    const { submit, error, fieldErrors, isSubmitting } = useSubmit();

    const update = <K extends keyof SaveProductRequest>(field: K, value: SaveProductRequest[K]) => setForm({ ...form, [field]: value });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit(() => onSubmit({ ...form, price: Number(price) }));
    };

    const categoryOptions = [{ value: "", label: "Choose…" }, ...(categories ?? []).map((c) => ({ value: c.slug, label: c.name }))];

    return (
        <form onSubmit={handleSubmit} className="grid max-w-2xl gap-5 sm:grid-cols-2">
            <TextField label="Name" name="name" required maxLength={100} value={form.name} error={fieldErrors.name}
                       onChange={(e) => setForm({ ...form, name: e.target.value, slug: form.slug === toSlug(form.name) ? toSlug(e.target.value) : form.slug })} />
            <TextField label="Slug (URL)" name="slug" required maxLength={100} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.slug} error={fieldErrors.slug} onChange={(e) => update("slug", e.target.value)} />
            <div className="flex flex-col gap-1 sm:col-span-2">
                <label htmlFor="description" className="text-xs uppercase tracking-widest text-muted">Description</label>
                <textarea id="description" required maxLength={4000} rows={5} value={form.description} onChange={(e) => update("description", e.target.value)} className="border border-line px-3 py-2.5 text-sm" />
                {fieldErrors.description && <p className="text-xs text-danger">{fieldErrors.description}</p>}
            </div>
            <TextField label="Price (PLN)" name="price" type="number" required min="0.01" step="0.01" value={price} error={fieldErrors.price} onChange={(e) => setPrice(e.target.value)} />
            <SelectField label="Gender" name="gender" options={GENDERS} value={form.gender} onChange={(e) => update("gender", e.target.value as Gender)} />
            <SelectField label="Category" name="categorySlug" required options={categoryOptions} value={form.categorySlug} error={fieldErrors.categorySlug} onChange={(e) => update("categorySlug", e.target.value)} />
            <div className="flex flex-col gap-3 sm:col-span-2">
                <ErrorMessage message={error} />
                <Button type="submit" isLoading={isSubmitting} className="self-start">{submitLabel}</Button>
            </div>
        </form>
    );
}
