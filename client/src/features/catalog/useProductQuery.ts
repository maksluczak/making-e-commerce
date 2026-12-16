import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Gender, ProductQuery, ProductSort } from "./types";

export function useProductQuery() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const query = useMemo<ProductQuery>(() => ({
        category: searchParams.get("category") ?? undefined,
        gender: (searchParams.get("gender") as Gender | null) ?? undefined,
        search: searchParams.get("search") ?? undefined,
        sort: (searchParams.get("sort") as ProductSort | null) ?? undefined,
        page: Number(searchParams.get("page") ?? 1),
    }), [searchParams]);

    const updateQuery = useCallback((changes: Partial<ProductQuery>) => {
        const params = new URLSearchParams(searchParams.toString());
        if (!("page" in changes)) params.delete("page");

        for (const [key, value] of Object.entries(changes)) {
            if (value === undefined || value === "" || value === 1) params.delete(key);
            else params.set(key, String(value));
        }

        const queryString = params.toString();
        router.push(queryString ? `/?${queryString}` : "/");
    }, [router, searchParams]);

    return { query, updateQuery, isShopHome: pathname === "/" };
}
