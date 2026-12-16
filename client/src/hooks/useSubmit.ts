import { useState } from "react";
import { ApiError } from "@/services/api/ApiError";

export function useSubmit() {
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submit = async (action: () => Promise<void>) => {
        setError(null);
        setFieldErrors({});
        setIsSubmitting(true);
        try {
            await action();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
            if (err instanceof ApiError) setFieldErrors(err.fieldErrors);
        } finally {
            setIsSubmitting(false);
        }
    };

    return { submit, error, fieldErrors, isSubmitting };
}
