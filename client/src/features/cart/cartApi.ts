import { apiClient } from "@/services/api/apiClient";
import type { Cart } from "./types";

export const getCart = () => apiClient.get<Cart>("/cart");

export const addCartItem = (variantId: string, quantity: number) => apiClient.post<Cart>("/cart/items", { variantId, quantity });

export const updateCartItem = (itemId: string, quantity: number) => apiClient.patch<Cart>(`/cart/items/${itemId}`, { quantity });

export const removeCartItem = (itemId: string) => apiClient.delete<Cart>(`/cart/items/${itemId}`);
