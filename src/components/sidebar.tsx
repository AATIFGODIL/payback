"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { company, money, people, teams } from "@/lib/data";

const total = people.reduce((s, p) => s + p.tools.reduce((t, x) => t + x.monthlyCost, 0), 0);

export function TeamLinks({ variant }: { variant: "sidebar" | "chips" }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const current = pathname === "/" ? (params.get("team") ?? "") : null;
  const items = [{ name: "All teams", slug: "", spend: total }, ...teams];

  if (variant === "chips") {
    return (
      <nav aria-label="Filter by team" className="flex flex-wrap gap-2.5">
        {items.map((t) => {
          const active = current === t.slug;
          return (
            <Link
              key={t.slug || "all"}
              href={t.slug ? `/?team=${t.slug}` : "/"}
              className={`pressable rounded-full px-5 py-2.5 text-[1.125rem] font-semibold ${
                active ? "bg-ink text-white" : "bg-fill text-ink hover:bg-[#e8e8ec]"
              }`}
            >
              {t.name}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <ul className="space-y-1">
      {items.map((t) => {
        const active = current === t.slug;
        return (
          <li key={t.slug || "all"}>
            <Link
              href={t.slug ? `/?team=${t.slug}` : "/"}
              className={`pressable flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-[1.125rem] ${
                active ? "bg-ink text-white" : "text-ink hover:bg-[#e8e8ec]"
              }`}
            >
              <span className="font-semibold leading-snug">{t.name}</span>
              <span className={`num shrink-0 ${active ? "text-white/85" : "text-muted"}`}>{money(t.spend)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Sidebar() {
  return (
    <div className="flex h-full flex-col px-5 py-8">
      <Link href="/" className="px-4">
        <span className="heading block text-[1.75rem] text-ink">Payback</span>
        <span className="block text-[1.125rem] text-muted">{company.name}</span>
      </Link>

      <p className="mt-10 px-4 text-[1.125rem] font-semibold text-muted">Teams</p>
      <div className="mt-3">
        <TeamLinks variant="sidebar" />
      </div>

      <div className="mt-auto px-4 pt-8">
        <span className="inline-block rounded-full border-2 border-ink px-4 py-1 text-[1.125rem] font-semibold text-ink">
          Example data
        </span>
        <p className="mt-3 text-[1.125rem] text-muted">{company.month}</p>
      </div>
    </div>
  );
}
