"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Spinner from "@/components/Spinner";
import { safeRedirect } from "./redirect";
import { useAuth } from "./useAuth";

export default function GuestRoute({ children }: { children: ReactNode }) {
    const { status } = useAuth();
    const router = useRouter();
    const next = useSearchParams().get("next");

    useEffect(() => {
        if (status === "authenticated") {
            router.replace(safeRedirect(next));
        }
    }, [status, next, router]);

    if (status !== "guest") {
        return <Spinner label="Checking your session…" />;
    }

    return children;
}
