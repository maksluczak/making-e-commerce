"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import LoginForm from "@/features/auth/LoginForm";

export default function LoginPage() {
    const next = useSearchParams().get("next");

    return (
        <>
            <PageHeader title="Log in" />
            <LoginForm />
            <p className="mt-6 text-sm">
                No account yet? <Link href={next ? `/register?next=${encodeURIComponent(next)}` : "/register"} className="underline underline-offset-4">Sign up</Link>
            </p>
        </>
    );
}
