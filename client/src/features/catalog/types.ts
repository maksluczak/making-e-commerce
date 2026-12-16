export type Gender = "Male" | "Female" | "Unisex";

export type ProductSort = "Newest" | "PriceAsc" | "PriceDesc" | "Popular";

export interface ProductQuery {
    category?: string;
    gender?: Gender;
    search?: string;
    sort?: ProductSort;
    page?: number;
}

export interface ColorSwatch {
    name: string;
    slug: string;
    hexCode: string;
}

export interface ProductListItem {
    id: string;
    name: string;
    slug: string;
    price: number;
    gender: Gender;
    imageUrl: string | null;
    colors: ColorSwatch[];
}

export interface Category {
    name: string;
    slug: string;
}

export interface Variant {
    id: string;
    size: string;
    inStock: boolean;
}

export interface ProductColor {
    id: string;
    name: string;
    slug: string;
    hexCode: string;
    imageUrls: string[];
    variants: Variant[];
}

export interface ProductDetails {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    gender: Gender;
    category: Category;
    colors: ProductColor[];
}
