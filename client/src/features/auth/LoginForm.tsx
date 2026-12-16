"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage";
import TextField from "@/components/TextField";
import { useSubmit } from "@/hooks/useSubmit";
import { login } from "./authApi";
import { useAuth } from "./useAuth";

export default function LoginForm() {
    const auth = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const { submit, error, isSubmitting } = useSubmit();

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit(async () => auth.login(await login({ email, password, rememberMe })));
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <TextField label="Email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextField label="Password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                Remember me for 30 days
            </label>
            <ErrorMessage message={error} />
            <Button type="submit" isLoading={isSubmitting}>Log in</Button>
        </form>
    );
}
