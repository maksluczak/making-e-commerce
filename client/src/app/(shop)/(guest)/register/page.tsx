"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import RegisterForm from "@/features/auth/RegisterForm";

export default function RegisterPage() {
    const next = useSearchParams().get("next");

    return (
        <>
            <PageHeader title="Create account" />
            <RegisterForm />
            <p className="mt-6 text-sm">
                Already have an account? <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="underline underline-offset-4">Log in</Link>
            </p>
        </>
    );
}
