"use client";

import type { ChangeEvent } from "react";
import { useSubmit } from "@/hooks/useSubmit";
import { uploadImage } from "./adminApi";

interface ImageUploadProps {
    colorId: string;
    onUploaded: () => void;
}

export default function ImageUpload({ colorId, onUploaded }: ImageUploadProps) {
    const { submit, error, isSubmitting } = useSubmit();

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        submit(async () => {
            await uploadImage(colorId, file);
            onUploaded();
        });
    };

    return (
        <div className="flex flex-col gap-1">
            <label className="cursor-pointer text-xs uppercase tracking-widest underline underline-offset-4">
                {isSubmitting ? "Uploading…" : "Add photo"}
                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={isSubmitting} onChange={handleChange} />
            </label>
            {error && <p role="alert" className="text-xs text-danger">{error}</p>}
        </div>
    );
}
