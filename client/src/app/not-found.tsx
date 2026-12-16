import Link from "next/link";
import { buttonClasses } from "@/components/Button";
import EmptyState from "@/components/EmptyState";

export default function NotFound() {
    return (
        <main className="px-4">
            <EmptyState title="Page not found" text="The page does not exist or was moved" action={<Link href="/" className={buttonClasses()}>Back to shop</Link>} />
        </main>
    );
}
