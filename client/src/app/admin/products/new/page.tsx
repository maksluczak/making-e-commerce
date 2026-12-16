"use client";

import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { createProduct } from "@/features/admin/adminApi";
import ProductForm from "@/features/admin/ProductForm";

export default function NewProductPage() {
    const router = useRouter();

    return (
        <>
            <PageHeader title="New product" subtitle="A new product is hidden until you add colors, photos and publish it." />
            <ProductForm submitLabel="Create product" onSubmit={async (data) => {
                const product = await createProduct(data);
                router.push(`/admin/products/${product.id}`);
            }} />
        </>
    );
}
