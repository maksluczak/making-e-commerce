import { apiClient } from "@/services/api/apiClient";
import type { PagedResponse } from "@/services/api/types";
import type { Category, ProductDetails, ProductListItem, ProductQuery } from "./types";

const PAGE_SIZE = 12;

export function getProducts(query: ProductQuery) {
    const params = new URLSearchParams({ pageSize: String(PAGE_SIZE) });
    for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== "") params.set(key, String(value));
    }

    return apiClient.get<PagedResponse<ProductListItem>>(`/products?${params}`);
}

export const getProduct = (slug: string) => apiClient.get<ProductDetails>(`/products/${encodeURIComponent(slug)}`);

export const getCategories = () => apiClient.get<Category[]>("/categories");
