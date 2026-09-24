"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { company, money, people, teams } from "@/lib/data";

const total = people.reduce((s, p) => s + p.tools.reduce((t, x) => t + x.monthlyCost, 0), 0);

export function TeamSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = params.get("team") ?? "";

  return (
    <label className="flex items-center gap-3">
      <span className="text-[1.25rem] font-semibold text-ink">Team</span>
      <span className="relative">
        <select
          value={current}
          onChange={(e) => router.push(e.target.value ? `${pathname}?team=${e.target.value}` : pathname, { scroll: false })}
          className="pressable min-h-14 cursor-pointer appearance-none rounded-full border-2 border-ink bg-card py-3 pl-6 pr-14 text-[1.25rem] font-semibold text-ink"
        >
          <option value="">All teams · {money(total)}</option>
          {teams.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name} · {money(t.spend)}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink"
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const nav = [
    { label: "Dashboard", href: "/", active: pathname === "/" },
    { label: "People", href: "/people", active: pathname.startsWith("/people") },
  ];

  return (
    <div className="flex h-full flex-col px-5 py-8">
      <Link href="/" className="px-4">
        <span className="heading block text-[1.75rem] text-ink">Payback</span>
        <span className="block text-[1.125rem] text-muted">{company.name}</span>
      </Link>

      <ul className="mt-10 space-y-1">
        {nav.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className={`pressable block rounded-2xl px-4 py-3 text-[1.25rem] font-semibold ${
                item.active ? "bg-ink text-on-ink" : "text-ink hover:bg-hover"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto px-4 pt-8">
        <span className="inline-block rounded-full border-2 border-ink px-4 py-1 text-[1.125rem] font-semibold text-ink">
          Example data
        </span>
        <p className="mt-3 text-[1.125rem] text-muted">{company.month}</p>
      </div>
    </div>
  );
}
