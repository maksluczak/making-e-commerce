"use client";

import { useCallback, useState } from "react";
import { useParams } from "next/navigation";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import { addColor, getAdminProduct, updateProduct } from "@/features/admin/adminApi";
import ColorCard from "@/features/admin/ColorCard";
import ColorForm from "@/features/admin/ColorForm";
import ProductForm from "@/features/admin/ProductForm";
import type { AdminProduct } from "@/features/admin/types";
import { useFetch } from "@/hooks/useFetch";

export default function EditProductPage() {
    const { id } = useParams<{ id: string }>();
    const loadProduct = useCallback(() => getAdminProduct(id), [id]);
    const { data, error, isLoading } = useFetch(loadProduct);

    const [updated, setUpdated] = useState<AdminProduct | null>(null);
    const refresh = async () => setUpdated(await getAdminProduct(id));

    if (isLoading) return <Spinner />;
    const product = updated ?? data;
    if (!product) return <ErrorMessage message={error} />;

    return (
        <div className="flex flex-col gap-12">
            <PageHeader title={product.name} subtitle={product.isActive ? "Visible in the shop" : "Hidden from the shop"} />
            <ProductForm initial={product} submitLabel="Save changes" onSubmit={async (form) => setUpdated(await updateProduct(id, form))} />
            <section className="flex flex-col gap-5">
                <h2 className="text-sm uppercase tracking-widest">Colors, photos and stock</h2>
                <div className="grid gap-5 lg:grid-cols-2">
                    {product.colors.map((color) => <ColorCard key={color.id} color={color} onChanged={refresh} />)}
                </div>
                <ColorForm onSubmit={async (form) => setUpdated(await addColor(id, form))} />
            </section>
        </div>
    );
}
