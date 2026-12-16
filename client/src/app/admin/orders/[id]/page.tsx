"use client";

import { useCallback, useState } from "react";
import { useParams } from "next/navigation";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import { getAdminOrder } from "@/features/admin/adminApi";
import OrderStatusForm from "@/features/admin/OrderStatusForm";
import OrderDetails from "@/features/orders/OrderDetails";
import type { Order } from "@/features/orders/types";
import { useFetch } from "@/hooks/useFetch";

export default function AdminOrderPage() {
    const { id } = useParams<{ id: string }>();
    const loadOrder = useCallback(() => getAdminOrder(id), [id]);
    const { data, error, isLoading } = useFetch(loadOrder);
    const [changed, setChanged] = useState<Order | null>(null);

    if (isLoading) return <Spinner />;
    const order = changed ?? data;
    if (!order) return <ErrorMessage message={error} />;

    return (
        <div className="flex flex-col gap-8">
            <PageHeader title={`Order #${order.number}`} />
            <OrderStatusForm order={order} onChanged={setChanged} />
            <OrderDetails order={order} />
        </div>
    );
}
