"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Button, { buttonClasses } from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import Spinner from "@/components/Spinner";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { getProduct } from "@/features/catalog/catalogApi";
import ColorPicker from "@/features/catalog/ColorPicker";
import ProductGallery from "@/features/catalog/ProductGallery";
import SizePicker from "@/features/catalog/SizePicker";
import { useFetch } from "@/hooks/useFetch";
import { useSubmit } from "@/hooks/useSubmit";
import { formatPrice } from "@/utils/format";

export default function ProductPage() {
    const { slug } = useParams<{ slug: string }>();
    const { status } = useAuth();
    const { addItem } = useCart();
    const router = useRouter();

    const loadProduct = useCallback(() => getProduct(slug), [slug]);
    const { data: product, error, isLoading } = useFetch(loadProduct);

    const [colorId, setColorId] = useState<string | null>(null);
    const [variantId, setVariantId] = useState<string | null>(null);
    const [added, setAdded] = useState(false);
    const { submit, error: cartError, isSubmitting } = useSubmit();

    if (isLoading) return <Spinner label="Loading product…" />;
    if (error || !product) return <EmptyState title="Product not found" action={<Link href="/" className={buttonClasses()}>Back to shop</Link>} />;

    const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];

    const handleAdd = () => {
        if (status !== "authenticated") {
            router.push(`/login?next=/products/${product.slug}`);
            return;
        }
        submit(async () => {
            await addItem(variantId!, 1);
            setAdded(true);
        });
    };

    return (
        <div className="grid gap-10 md:grid-cols-2">
            <ProductGallery imageUrls={color?.imageUrls ?? []} alt={product.name} />
            <section className="flex flex-col gap-8 md:sticky md:top-40 md:self-start">
                <header className="flex flex-col gap-3 border-b border-line pb-6">
                    <span className="text-xs uppercase tracking-widest text-muted">{product.category.name}</span>
                    <h1 className="text-3xl font-light uppercase">{product.name}</h1>
                    <p className="text-xl">{formatPrice(product.price)}</p>
                    <p className="text-sm leading-6 text-muted">{product.description}</p>
                </header>
                {color && (
                    <>
                        <ColorPicker colors={product.colors} selectedId={color.id} onSelect={(c) => { setColorId(c.id); setVariantId(null); setAdded(false); }} />
                        <SizePicker variants={color.variants} selectedId={variantId} onSelect={(id) => { setVariantId(id); setAdded(false); }} />
                    </>
                )}
                <Button onClick={handleAdd} disabled={!variantId} isLoading={isSubmitting}>
                    {variantId ? "Add to cart" : "Choose a size"}
                </Button>
                {added && <p className="text-sm">Added. <Link href="/cart" className="underline underline-offset-4">Go to cart</Link></p>}
                <ErrorMessage message={cartError} />
            </section>
        </div>
    );
}
