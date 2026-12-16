const POLISH_LETTERS: Record<string, string> = { "ł": "l", "Ł": "l" };

export function toSlug(text: string): string {
    return text
        .replace(/[łŁ]/g, (letter) => POLISH_LETTERS[letter])
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}
