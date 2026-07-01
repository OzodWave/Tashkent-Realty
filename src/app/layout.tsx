import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toast } from "@/components/ui/Toast";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tashkent Realty — Discover New Construction",
  description:
    "Explore new residential complexes across Tashkent on an interactive map. Browse floor plans and available units.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <Toast />
      </body>
    </html>
  );
}

