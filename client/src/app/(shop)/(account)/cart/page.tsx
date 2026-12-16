"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import PageHeader from "@/components/PageHeader";
import Spinner from "@/components/Spinner";
import CartItemRow from "@/features/cart/CartItemRow";
import { useCart } from "@/features/cart/useCart";
import { formatPrice } from "@/utils/format";

export default function CartPage() {
    const { cart } = useCart();

    if (!cart) return <Spinner label="Loading your cart…" />;

    if (cart.items.length === 0) {
        return <EmptyState title="Your cart is empty" action={<Link href="/client/public" className={buttonClasses()}>Start shopping</Link>} />;
    }

    const canCheckout = cart.items.every((item) => item.inStock);

    return (
        <div className="mx-auto max-w-2xl">
            <PageHeader title="Cart" subtitle={`${cart.items.length} product(s)`} />
            <ul>
                {cart.items.map((item) => <CartItemRow key={item.id} item={item} />)}
            </ul>
            <section className="mt-8 flex flex-col gap-4">
                <p className="flex justify-between text-xl font-light">
                    <span>Total</span>
                    <span>{formatPrice(cart.total)}</span>
                </p>
                {canCheckout
                    ? <Link href="/checkout" className={buttonClasses("primary", "w-full py-5")}>Checkout</Link>
                    : <p className="text-sm text-danger">Some items exceed the available stock. Lower their quantity to continue.</p>}
            </section>
        </div>
    );
}
