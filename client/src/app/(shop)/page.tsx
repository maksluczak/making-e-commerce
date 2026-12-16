"use client";

import { useCallback } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";
import { getProducts } from "@/features/catalog/catalogApi";
import ProductFilters from "@/features/catalog/ProductFilters";
import ProductGrid from "@/features/catalog/ProductGrid";
import { useProductQuery } from "@/features/catalog/useProductQuery";
import { useFetch } from "@/hooks/useFetch";

export default function HomePage() {
    const { query, updateQuery } = useProductQuery();

    const loadProducts = useCallback(() => getProducts(query), [query]);
    const { data, error, isLoading } = useFetch(loadProducts);

    return (
        <>
            <ProductFilters query={query} onChange={updateQuery} />
            {isLoading && <Spinner label="Loading products…" />}
            <ErrorMessage message={error} />
            {data && (
                <>
                    <ProductGrid products={data.items} />
                    <Pagination page={data.page} totalPages={data.totalPages} onChange={(page) => updateQuery({ page })} />
                </>
            )}
        </>
    );
}
