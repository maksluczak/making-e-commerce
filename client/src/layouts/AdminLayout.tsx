import { Suspense, type ReactNode } from "react";
import Spinner from "@/components/Spinner";
import ProtectedRoute from "@/features/auth/ProtectedRoute";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <ProtectedRoute adminOnly>
            <div className="flex min-h-screen flex-col md:flex-row">
                <AdminSidebar />
                <main className="flex-1 px-6 py-10">
                    <Suspense fallback={<Spinner />}>{children}</Suspense>
                </main>
            </div>
        </ProtectedRoute>
    );
}
