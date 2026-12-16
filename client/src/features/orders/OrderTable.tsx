import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import { formatDate, formatPrice } from "@/utils/format";
import OrderStatusBadge from "./OrderStatusBadge";
import type { OrderSummary } from "./types";

interface OrderTableProps {
    orders: OrderSummary[];
    getHref: (order: OrderSummary) => string;
}

export default function OrderTable({ orders, getHref }: OrderTableProps) {
    if (orders.length === 0) {
        return <EmptyState title="No orders" />;
    }

    return (
        <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
            <tr>
                <th className="py-3 font-normal">Number</th>
                <th className="py-3 font-normal">Date</th>
                <th className="py-3 font-normal">Status</th>
                <th className="py-3 text-right font-normal">Total</th>
            </tr>
            </thead>
            <tbody>
            {orders.map((order) => (
                <tr key={order.id} className="border-b border-soft">
                    <td className="py-3"><Link href={getHref(order)} className="underline underline-offset-4">#{order.number}</Link></td>
                    <td className="py-3">{formatDate(order.createdAt)}</td>
                    <td className="py-3"><OrderStatusBadge status={order.status} /></td>
                    <td className="py-3 text-right">{formatPrice(order.total)}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
