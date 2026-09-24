import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payback",
  description: "See how every person uses AI, what it costs, and what to change.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <header className="material sticky top-0 z-30 border-b border-line">
          <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-6 px-5 md:px-12">
            <Link href="/" className="heading text-[1.75rem] text-ink">
              Payback
            </Link>
            <div className="flex items-center gap-4 text-[1.125rem] text-muted">
              <span className="hidden sm:inline">
                {company.name} · {company.month}
              </span>
              <span className="rounded-full border-2 border-ink px-4 py-1 font-semibold text-ink">
                Example data
              </span>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
