import type { Order, OrderStatus, OrderSummary } from "@/features/orders/types";
import { apiClient } from "@/services/api/apiClient";
import type { PagedResponse } from "@/services/api/types";
import type { AddColorRequest, AdminProduct, AdminUser, SaveProductRequest } from "./types";

export const getAdminProducts = () => apiClient.get<AdminProduct[]>("/admin/products");

export const getAdminProduct = (id: string) => apiClient.get<AdminProduct>(`/admin/products/${id}`);

export const createProduct = (data: SaveProductRequest) => apiClient.post<AdminProduct>("/admin/products", data);

export const updateProduct = (id: string, data: SaveProductRequest) => apiClient.put<AdminProduct>(`/admin/products/${id}`, data);

export const setProductActive = (id: string, isActive: boolean) => apiClient.patch<void>(`/admin/products/${id}/active`, { isActive });

export const addColor = (productId: string, data: AddColorRequest) => apiClient.post<AdminProduct>(`/admin/products/${productId}/colors`, data);

export const setStock = (variantId: string, stock: number) => apiClient.put<void>(`/admin/products/variants/${variantId}/stock`, { stock });

export function uploadImage(colorId: string, file: File) {
    const form = new FormData();
    form.append("file", file);
    return apiClient.post<string>(`/admin/products/colors/${colorId}/images`, form);
}

export function getAdminOrders(status: OrderStatus | undefined, page: number) {
    const params = new URLSearchParams({ page: String(page) });
    if (status) params.set("status", status);
    return apiClient.get<PagedResponse<OrderSummary>>(`/admin/orders?${params}`);
}

export const getAdminOrder = (id: string) => apiClient.get<Order>(`/admin/orders/${id}`);

export const changeOrderStatus = (id: string, status: OrderStatus) => apiClient.patch<Order>(`/admin/orders/${id}/status`, { status });

export const getAdminUsers = (page: number) => apiClient.get<PagedResponse<AdminUser>>(`/admin/users?page=${page}`);
