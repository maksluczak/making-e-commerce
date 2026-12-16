export function safeRedirect(path: string | null, fallback = "/"): string {
    return path && path.startsWith("/") && !path.startsWith("//") ? path : fallback;
}
