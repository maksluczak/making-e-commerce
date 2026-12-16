export type OrderStatus = "Placed" | "Shipped" | "Delivered" | "Cancelled";

export type PaymentMethod = "CashOnDelivery";

export interface ShippingAddress {
    fullName: string;
    street: string;
    postalCode: string;
    city: string;
    phone: string;
}

export interface OrderItem {
    productName: string;
    colorName: string;
    size: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
}

export interface Order {
    id: string;
    number: number;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    isPaid: boolean;
    total: number;
    createdAt: string;
    shippingAddress: ShippingAddress;
    items: OrderItem[];
}

export interface OrderSummary {
    id: string;
    number: number;
    status: OrderStatus;
    total: number;
    createdAt: string;
}

export interface PlaceOrderRequest {
    shippingAddress: ShippingAddress;
    paymentMethod: PaymentMethod;
}
