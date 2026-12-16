"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import PageHeader from "@/components/PageHeader";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import AddressFields from "@/features/orders/AddressFields";
import { placeOrder } from "@/features/orders/ordersApi";
import type { ShippingAddress } from "@/features/orders/types";
import { useSubmit } from "@/hooks/useSubmit";
import { formatPrice } from "@/utils/format";

export default function CheckoutPage() {
    const { user } = useAuth();
    const { cart, reload } = useCart();
    const router = useRouter();
    const [address, setAddress] = useState<ShippingAddress>({
        fullName: user ? `${user.firstName} ${user.lastName}` : "",
        street: "",
        postalCode: "",
        city: "",
        phone: "",
    });
    const { submit, error, fieldErrors, isSubmitting } = useSubmit();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit(async () => {
            const order = await placeOrder({ shippingAddress: address, paymentMethod: "CashOnDelivery" });
            await reload();
            router.push(`/orders/${order.id}?placed=1`);
        });
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl flex-col gap-8">
            <PageHeader title="Checkout" subtitle="Payment: cash on delivery" />
            <AddressFields value={address} onChange={setAddress} errors={fieldErrors} />
            <p className="flex justify-between border-t border-line pt-6 text-xl font-light">
                <span>To pay on delivery</span>
                <span>{formatPrice(cart?.total ?? 0)}</span>
            </p>
            <ErrorMessage message={error} />
            <Button type="submit" isLoading={isSubmitting} className="py-5">Place order</Button>
        </form>
    );
}
