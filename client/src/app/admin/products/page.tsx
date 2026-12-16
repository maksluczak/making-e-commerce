"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import { getAdminProducts } from "@/features/admin/adminApi";
import ProductTable from "@/features/admin/ProductTable";
import { useFetch } from "@/hooks/useFetch";

export default function AdminProductsPage() {
    const { data: products, error, isLoading, reload } = useFetch(getAdminProducts);

    return (
        <>
            <PageHeader title="Products" action={<Link href="/admin/products/new" className={buttonClasses()}>New product</Link>} />
            {isLoading && <Spinner />}
            <ErrorMessage message={error} />
            {products && <ProductTable products={products} onChanged={reload} />}
        </>
    );
}
