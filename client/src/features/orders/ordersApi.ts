import { apiClient } from "@/services/api/apiClient";
import type { Order, OrderSummary, PlaceOrderRequest } from "./types";

export const placeOrder = (data: PlaceOrderRequest) => apiClient.post<Order>("/orders", data);

export const getMyOrders = () => apiClient.get<OrderSummary[]>("/orders");

export const getMyOrder = (orderId: string) => apiClient.get<Order>(`/orders/${orderId}`);

export const cancelOrder = (orderId: string) => apiClient.post<Order>(`/orders/${orderId}/cancel`);
