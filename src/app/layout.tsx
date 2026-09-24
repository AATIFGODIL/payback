import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Sidebar from "@/components/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payback",
  description: "See how every person uses AI, what it costs, and what to change.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">
        <div className="flex min-h-screen">
          <aside className="sticky top-0 hidden h-screen w-[300px] shrink-0 overflow-y-auto border-r border-line bg-fill lg:block">
            <Suspense>
              <Sidebar />
            </Suspense>
          </aside>
          <div className="min-w-0 flex-1">
            <header className="material sticky top-0 z-30 border-b border-line lg:hidden">
              <div className="flex h-20 items-center justify-between gap-4 px-5 md:px-10">
                <Link href="/" className="heading text-[1.75rem] text-ink">
                  Payback
                </Link>
                <span className="rounded-full border-2 border-ink px-4 py-1 text-[1.125rem] font-semibold text-ink">
                  Example data
                </span>
              </div>
            </header>
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
