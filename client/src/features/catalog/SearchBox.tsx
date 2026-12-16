"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useProductQuery } from "./useProductQuery";

export default function SearchBox() {
    const { query, updateQuery } = useProductQuery();
    const [text, setText] = useState(query.search ?? "");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        updateQuery({ search: text.trim() || undefined });
    };

    return (
        <form onSubmit={handleSubmit} role="search" className="flex items-center border-b border-line">
            <input type="search" aria-label="Search products" placeholder="Search" maxLength={100} value={text} onChange={(e) => setText(e.target.value)} className="w-full py-1 text-sm outline-none md:w-40" />
            <button type="submit" aria-label="Search" className="p-1"><Search className="size-4" /></button>
        </form>
    );
}
