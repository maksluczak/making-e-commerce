"use client";

import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import type { Order, OrderStatus } from "@/features/orders/types";
import { useSubmit } from "@/hooks/useSubmit";
import { changeOrderStatus } from "./adminApi";

const NEXT_STATUSES: Record<OrderStatus, OrderStatus[]> = {
    Placed: ["Shipped", "Cancelled"],
    Shipped: ["Delivered"],
    Delivered: [],
    Cancelled: [],
};

export default function OrderStatusForm({ order, onChanged }: { order: Order; onChanged: (order: Order) => void }) {
    const { submit, error, isSubmitting } = useSubmit();
    const options = NEXT_STATUSES[order.status];

    if (options.length === 0) return null;

    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-3">
                {options.map((status) => (
                    <Button key={status} variant={status === "Cancelled" ? "secondary" : "primary"} isLoading={isSubmitting}
                            onClick={() => submit(async () => onChanged(await changeOrderStatus(order.id, status)))}>
                        Mark as {status.toLowerCase()}
                    </Button>
                ))}
            </div>
            <ErrorMessage message={error} />
        </div>
    );
}
