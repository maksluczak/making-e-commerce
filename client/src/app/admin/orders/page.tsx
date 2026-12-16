"use client";

import { useCallback, useState } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import SelectField from "@/components/SelectField";
import Spinner from "@/components/Spinner";
import { getAdminOrders } from "@/features/admin/adminApi";
import OrderTable from "@/features/orders/OrderTable";
import type { OrderStatus } from "@/features/orders/types";
import { useFetch } from "@/hooks/useFetch";

const STATUS_OPTIONS = [
    { value: "", label: "All" },
    { value: "Placed", label: "Placed" },
    { value: "Shipped", label: "Shipped" },
    { value: "Delivered", label: "Delivered" },
    { value: "Cancelled", label: "Cancelled" },
];

export default function AdminOrdersPage() {
    const [status, setStatus] = useState<OrderStatus | undefined>(undefined);
    const [page, setPage] = useState(1);

    const loadOrders = useCallback(() => getAdminOrders(status, page), [status, page]);
    const { data, error, isLoading } = useFetch(loadOrders);

    return (
        <>
            <PageHeader title="Orders" action={
                <SelectField label="Status" name="status" options={STATUS_OPTIONS} value={status ?? ""}
                             onChange={(e) => { setStatus((e.target.value || undefined) as OrderStatus | undefined); setPage(1); }} />
            } />
            {isLoading && <Spinner />}
            <ErrorMessage message={error} />
            {data && (
                <>
                    <OrderTable orders={data.items} getHref={(order) => `/admin/orders/${order.id}`} />
                    <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
                </>
            )}
        </>
    );
}
