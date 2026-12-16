"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import TextField from "@/components/TextField";
import { useSubmit } from "@/hooks/useSubmit";
import { login, register } from "./authApi";
import type { RegisterRequest } from "./types";
import { useAuth } from "./useAuth";

const EMPTY_FORM: RegisterRequest = { firstName: "", lastName: "", email: "", password: "" };

export default function RegisterForm() {
    const auth = useAuth();
    const [form, setForm] = useState(EMPTY_FORM);
    const { submit, error, fieldErrors, isSubmitting } = useSubmit();

    const update = (field: keyof RegisterRequest, value: string) => setForm({ ...form, [field]: value });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit(async () => {
            await register(form);
            auth.login(await login({ email: form.email, password: form.password, rememberMe: false }));
        });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
                <TextField label="First name" name="firstName" autoComplete="given-name" required maxLength={50} value={form.firstName} error={fieldErrors.firstName} onChange={(e) => update("firstName", e.target.value)} />
                <TextField label="Last name" name="lastName" autoComplete="family-name" required maxLength={50} value={form.lastName} error={fieldErrors.lastName} onChange={(e) => update("lastName", e.target.value)} />
            </div>
            <TextField label="Email" name="email" type="email" autoComplete="email" required value={form.email} error={fieldErrors.email} onChange={(e) => update("email", e.target.value)} />
            <TextField label="Password (min. 8 characters)" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} value={form.password} error={fieldErrors.password} onChange={(e) => update("password", e.target.value)} />
            <ErrorMessage message={error} />
            <Button type="submit" isLoading={isSubmitting}>Create account</Button>
        </form>
    );
}
