export interface CartItem {
    id: string;
    variantId: string;
    productName: string;
    productSlug: string;
    colorName: string;
    size: string;
    imageUrl: string | null;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
    inStock: boolean;
}

export interface Cart {
    items: CartItem[];
    total: number;
}
