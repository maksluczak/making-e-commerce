"use client";

import { useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import OrderDetails from "@/features/orders/OrderDetails";
import { cancelOrder, getMyOrder } from "@/features/orders/ordersApi";
import { useFetch } from "@/hooks/useFetch";
import { useSubmit } from "@/hooks/useSubmit";

export default function OrderPage() {
    const { id } = useParams<{ id: string }>();
    const justPlaced = useSearchParams().has("placed");

    const loadOrder = useCallback(() => getMyOrder(id), [id]);
    const { data: order, error, isLoading, reload } = useFetch(loadOrder);
    const { submit, error: cancelError, isSubmitting } = useSubmit();

    if (isLoading) return <Spinner label="Loading order…" />;
    if (!order) return <ErrorMessage message={error} />;

    return (
        <div className="mx-auto max-w-4xl">
            <PageHeader
                title={`Order #${order.number}`}
                subtitle={justPlaced ? "Thank you! Your order has been placed." : undefined}
                action={order.status === "Placed" && (
                    <Button variant="secondary" isLoading={isSubmitting} onClick={() => submit(async () => { await cancelOrder(order.id); reload(); })}>
                        Cancel order
                    </Button>
                )}
            />
            <ErrorMessage message={cancelError} />
            <OrderDetails order={order} />
        </div>
    );
}
