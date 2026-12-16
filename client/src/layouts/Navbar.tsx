"use client";

import Image from "next/image";
import Link from "next/link";
import { LogIn, LogOut, Package, Shield, ShoppingBag } from "lucide-react";
import SearchBox from "@/features/catalog/SearchBox";
import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";

const ICON_LINK = "relative rounded-full p-2 hover:bg-soft";

export default function Navbar() {
    const { status, user, logout } = useAuth();
    const { itemsCount } = useCart();

    return (
        <nav className="relative mx-auto flex h-20 max-w-screen-xl items-center justify-between gap-4 px-4">
            <div className="hidden md:block"><SearchBox /></div>
            <Link href="/" className="md:absolute md:left-1/2 md:-translate-x-1/2" aria-label="Home">
                <Image src="/making-logo-2.png" width={80} height={60} alt="Making" priority />
            </Link>
            <div className="flex items-center gap-1 md:ml-auto">
                {user?.role === "Admin" && <Link href="/admin/products" className={ICON_LINK} aria-label="Admin panel"><Shield className="size-5" /></Link>}
                {status === "authenticated" && <Link href="/orders" className={ICON_LINK} aria-label="My orders"><Package className="size-5" /></Link>}
                <Link href="/cart" className={ICON_LINK} aria-label="Cart">
                    <ShoppingBag className="size-5" />
                    {itemsCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-ink text-[10px] text-white">{itemsCount}</span>
                    )}
                </Link>
                {status === "guest" && <Link href="/login" className={ICON_LINK} aria-label="Log in"><LogIn className="size-5" /></Link>}
                {status === "authenticated" && (
                    <button type="button" className={ICON_LINK} aria-label="Log out" onClick={() => logout()}><LogOut className="size-5" /></button>
                )}
            </div>
        </nav>
    );
}
