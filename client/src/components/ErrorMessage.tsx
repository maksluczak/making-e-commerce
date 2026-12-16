export default function ErrorMessage({ message }: { message: string | null }) {
    if (!message) return null;

    return (
        <p role="alert" className="border border-danger px-4 py-3 text-sm text-danger">
            {message}
        </p>
    );
}
