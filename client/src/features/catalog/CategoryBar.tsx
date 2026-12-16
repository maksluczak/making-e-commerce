"use client";

import { useFetch } from "@/hooks/useFetch";
import { getCategories } from "./catalogApi";
import { useProductQuery } from "./useProductQuery";

export default function CategoryBar() {
    const { data: categories } = useFetch(getCategories);
    const { query, updateQuery, isShopHome } = useProductQuery();
    const active = isShopHome ? query.category : undefined;

    return (
        <nav className="border-t border-line" aria-label="Categories">
            <ul className="mx-auto flex max-w-screen-xl flex-wrap justify-center gap-8 px-4 py-3 text-xs uppercase tracking-widest">
                {categories?.map((category) => (
                    <li key={category.slug}>
                        <button
                            type="button"
                            aria-pressed={active === category.slug}
                            className="underline-offset-8 hover:underline aria-pressed:underline"
                            onClick={() => updateQuery({ category: active === category.slug ? undefined : category.slug })}
                        >
                            {category.name}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
