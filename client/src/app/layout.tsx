import type { Metadata } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import Providers from "./Providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
    title: { default: "Making", template: "%s | Making" },
    description: "Clothing made simple.",
    appleWebApp: { title: "Making" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
        <body className={geistSans.variable}>
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}
