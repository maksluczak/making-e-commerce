import SelectField from "@/components/SelectField";
import type { Gender, ProductQuery, ProductSort } from "./types";

const GENDER_OPTIONS = [
    { value: "", label: "All" },
    { value: "Female", label: "Women" },
    { value: "Male", label: "Men" },
    { value: "Unisex", label: "Unisex" },
];

const SORT_OPTIONS = [
    { value: "Newest", label: "Newest" },
    { value: "PriceAsc", label: "Price: low to high" },
    { value: "PriceDesc", label: "Price: high to low" },
    { value: "Popular", label: "Most popular" },
];

interface ProductFiltersProps {
    query: ProductQuery;
    onChange: (changes: Partial<ProductQuery>) => void;
}

export default function ProductFilters({ query, onChange }: ProductFiltersProps) {
    return (
        <div className="mb-8 flex flex-wrap justify-end gap-4">
            <SelectField label="Gender" name="gender" options={GENDER_OPTIONS} value={query.gender ?? ""} onChange={(e) => onChange({ gender: (e.target.value || undefined) as Gender | undefined })} />
            <SelectField label="Sort" name="sort" options={SORT_OPTIONS} value={query.sort ?? "Newest"} onChange={(e) => onChange({ sort: e.target.value as ProductSort })} />
        </div>
    );
}
