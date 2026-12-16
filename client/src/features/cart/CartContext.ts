import { createContext } from "react";
import type { Cart } from "./types";

export interface CartContextType {
    cart: Cart | null;
    itemsCount: number;
    addItem: (variantId: string, quantity: number) => Promise<void>;
    updateItem: (itemId: string, quantity: number) => Promise<void>;
    removeItem: (itemId: string) => Promise<void>;
    reload: () => Promise<void>;
}

export const CartContext = createContext<CartContextType | null>(null);
