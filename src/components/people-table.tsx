import Image from "next/image";
import Link from "next/link";
import { money, monthlyCost, monthlySaving, type Person } from "@/lib/data";

export default function PeopleTable({ members }: { members: Person[] }) {
  const sorted = [...members].sort((a, b) => monthlySaving(b) - monthlySaving(a));

  return (
    <>
      <div className="hidden grid-cols-[2fr_1.1fr_2.2fr_0.9fr_1.5fr] gap-6 border-b-2 border-ink pb-3 text-[1.125rem] font-semibold text-muted md:grid">
        <span>Person</span>
        <span>Team</span>
        <span>Tools</span>
        <span className="text-right">This month</span>
        <span className="text-right">Suggestions</span>
      </div>
      <ul>
        {sorted.map((p) => {
          const saving = monthlySaving(p);
          const count = p.opportunities.length;
          return (
            <li key={p.id} className="border-b border-line last:border-b-0">
              <Link
                href={`/people/${p.id}`}
                className="pressable grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-2xl px-2 py-5 hover:bg-fill md:grid-cols-[2fr_1.1fr_2.2fr_0.9fr_1.5fr]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <Image src={p.avatar} alt="" width={56} height={56} unoptimized className="h-14 w-14 shrink-0 rounded-full bg-fill" />
                  <span className="min-w-0">
                    <span className="block truncate text-[1.375rem] font-semibold text-ink">{p.name}</span>
                    <span className="block truncate text-[1.125rem] text-muted">{p.role}</span>
                  </span>
                </span>
                <span className="hidden text-[1.25rem] text-ink md:block">{p.team}</span>
                <span className="hidden flex-wrap gap-2 md:flex">
                  {p.tools.map((t) => (
                    <span
                      key={t.name}
                      title={t.activeDays === 0 ? `Not used this month. Last opened ${t.lastUsed}.` : `Used ${t.activeDays} days this month`}
                      className={`whitespace-nowrap rounded-full border px-3 py-1 text-[1.125rem] font-medium ${
                        t.activeDays === 0 ? "border-warn/40 bg-[#fff4ed] text-warn" : "border-line bg-fill text-ink"
                      }`}
                    >
                      {t.activeDays === 0 && "⚠ "}
                      {t.name.replace(/ \(.+\)/, "")}
                      {t.activeDays === 0 && " · not used"}
                    </span>
                  ))}
                </span>
                <span className="num text-right text-[1.375rem] font-bold text-ink">{money(monthlyCost(p))}</span>
                <span className="col-span-2 text-[1.25rem] md:col-span-1 md:text-right">
                  {count > 0 ? (
                    <>
                      <span className="block font-semibold text-ink">
                        {count} {count === 1 ? "suggestion" : "suggestions"}
                      </span>
                      <span className={`num block whitespace-nowrap text-[1.125rem] ${saving > 0 ? "font-semibold text-save" : "text-muted"}`}>
                        {saving > 0 ? `Saves ${money(saving)}/mo` : "Ways to improve"}
                      </span>
                    </>
                  ) : (
                    <span className="font-semibold text-ink">✓ Nothing to change</span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
