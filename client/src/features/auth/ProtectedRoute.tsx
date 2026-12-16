"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import { useAuth } from "./useAuth";

interface ProtectedRouteProps {
    children: ReactNode;
    adminOnly?: boolean;
}

export default function ProtectedRoute({ children, adminOnly = false }: ProtectedRouteProps) {
    const { status, user } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const isAllowed = status === "authenticated" && (!adminOnly || user?.role === "Admin");

    useEffect(() => {
        if (status === "guest") {
            router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        } else if (status === "authenticated" && !isAllowed) {
            router.replace("/");
        }
    }, [status, isAllowed, pathname, router]);

    if (!isAllowed) {
        return <Spinner label="Checking your session…" />;
    }

    return children;
}
