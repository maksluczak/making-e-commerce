"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/features/auth/useAuth";
import { addCartItem, getCart, removeCartItem, updateCartItem } from "./cartApi";
import { CartContext } from "./CartContext";
import type { Cart } from "./types";

export default function CartProvider({ children }: { children: ReactNode }) {
    const { status } = useAuth();
    const [cart, setCart] = useState<Cart | null>(null);

    const reload = useCallback(async () => setCart(await getCart()), []);

    useEffect(() => {
        if (status !== "authenticated") return;

        let ignore = false;
        getCart()
            .then((loaded) => {
                if (!ignore) setCart(loaded);
            })
            .catch(() => {});

        return () => {
            ignore = true;
        };
    }, [status]);

    const value = {
        cart: status === "authenticated" ? cart : null,
        itemsCount: status === "authenticated" ? (cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0) : 0,
        addItem: async (variantId: string, quantity: number) => setCart(await addCartItem(variantId, quantity)),
        updateItem: async (itemId: string, quantity: number) => setCart(await updateCartItem(itemId, quantity)),
        removeItem: async (itemId: string) => setCart(await removeCartItem(itemId)),
        reload,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
