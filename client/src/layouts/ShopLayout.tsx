import { Suspense, type ReactNode } from "react";
import Spinner from "@/components/Spinner";
import CategoryBar from "@/features/catalog/CategoryBar";
import SearchBox from "@/features/catalog/SearchBox";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ShopLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<Spinner />}>
            <div className="flex min-h-screen flex-col">
                <header className="sticky top-0 z-50 border-b border-line bg-white">
                    <Navbar />
                    <div className="px-4 pb-3 md:hidden"><SearchBox /></div>
                    <CategoryBar />
                </header>
                <main className="mx-auto w-full max-w-screen-xl flex-1 px-4 py-10">{children}</main>
                <Footer />
            </div>
        </Suspense>
    );
}
