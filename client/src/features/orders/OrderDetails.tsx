import { formatDate, formatPrice } from "@/utils/format";
import OrderStatusBadge from "./OrderStatusBadge";
import type { Order } from "./types";

export default function OrderDetails({ order }: { order: Order }) {
    const address = order.shippingAddress;

    return (
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <section>
                <ul>
                    {order.items.map((item, index) => (
                        <li key={index} className="flex justify-between gap-4 border-b border-soft py-3 text-sm">
                            <span>
                                <span className="uppercase">{item.productName}</span>
                                <span className="block text-xs text-muted">{item.colorName} · {item.size} · {item.quantity} × {formatPrice(item.unitPrice)}</span>
                            </span>
                            <span>{formatPrice(item.lineTotal)}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 flex justify-between text-lg font-light">
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                </p>
            </section>
            <aside className="flex flex-col gap-4 text-sm">
                <p className="flex items-center gap-3"><OrderStatusBadge status={order.status} /> {order.isPaid ? "Paid" : "Cash on delivery"}</p>
                <p className="text-muted">Placed {formatDate(order.createdAt)}</p>
                <address className="not-italic leading-6">
                    {address.fullName}<br />
                    {address.street}<br />
                    {address.postalCode} {address.city}<br />
                    {address.phone}
                </address>
            </aside>
        </div>
    );
}
