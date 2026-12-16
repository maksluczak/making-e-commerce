import type { OrderStatus } from "./types";

const STYLES: Record<OrderStatus, string> = {
    Placed: "border-ink text-ink",
    Shipped: "border-ink bg-ink text-white",
    Delivered: "border-success text-success",
    Cancelled: "border-muted text-muted line-through",
};

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
    return <span className={`inline-block border px-2 py-0.5 text-[11px] uppercase tracking-widest ${STYLES[status]}`}>{status}</span>;
}
