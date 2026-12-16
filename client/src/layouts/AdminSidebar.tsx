"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Package, Shirt, Users } from "lucide-react";

const LINKS = [
    { href: "/admin/products", label: "Products", icon: Shirt },
    { href: "/admin/orders", label: "Orders", icon: Package },
    { href: "/admin/users", label: "Users", icon: Users },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-1 border-r border-line p-4 md:w-56">
            <p className="mb-4 px-3 text-xs uppercase tracking-widest text-muted">Admin</p>
            {LINKS.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}
                      className="flex items-center gap-3 px-3 py-2 text-sm uppercase tracking-wide hover:bg-soft aria-[current=page]:bg-ink aria-[current=page]:text-white">
                    <Icon className="size-4" /> {label}
                </Link>
            ))}
            <Link href="/" className="mt-auto flex items-center gap-3 px-3 py-2 text-xs uppercase tracking-widest text-muted hover:text-ink">
                <ArrowLeft className="size-4" /> Back to shop
            </Link>
        </nav>
    );
}
