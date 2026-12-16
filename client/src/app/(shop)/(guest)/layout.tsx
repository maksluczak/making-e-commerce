import type { ReactNode } from "react";
import GuestRoute from "@/features/auth/GuestRoute";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <GuestRoute>
            <div className="mx-auto max-w-md border border-line p-8">{children}</div>
        </GuestRoute>
    );
}
