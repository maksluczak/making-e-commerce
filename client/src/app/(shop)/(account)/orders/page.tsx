"use client";

import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import { getMyOrders } from "@/features/orders/ordersApi";
import OrderTable from "@/features/orders/OrderTable";
import { useFetch } from "@/hooks/useFetch";

export default function OrdersPage() {
    const { data: orders, error, isLoading } = useFetch(getMyOrders);

    return (
        <div className="mx-auto max-w-3xl">
            <PageHeader title="My orders" />
            {isLoading && <Spinner label="Loading orders…" />}
            <ErrorMessage message={error} />
            {orders && <OrderTable orders={orders} getHref={(order) => `/orders/${order.id}`} />}
        </div>
    );
}
