import type { Gender } from "@/features/catalog/types";
import type { UserRole } from "@/features/auth/types";

export interface AdminVariant {
    id: string;
    size: string;
    stock: number;
}

export interface AdminColor {
    id: string;
    name: string;
    slug: string;
    hexCode: string;
    imageUrls: string[];
    variants: AdminVariant[];
}

export interface AdminProduct {
    id: string;
    name: string;
    slug: string;
    description: string;
    gender: Gender;
    price: number;
    categorySlug: string;
    isActive: boolean;
    colors: AdminColor[];
}

export interface SaveProductRequest {
    name: string;
    slug: string;
    description: string;
    gender: Gender;
    price: number;
    categorySlug: string;
}

export interface SizeStock {
    size: string;
    stock: number;
}

export interface AddColorRequest {
    name: string;
    slug: string;
    hexCode: string;
    sizes: SizeStock[];
}

export interface AdminUser {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    createdAt: string;
}
