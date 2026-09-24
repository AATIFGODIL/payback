import Image from "next/image";
import Link from "next/link";
import { money, monthlyCost, monthlySaving, people, totals } from "@/lib/data";

export default function PeoplePage() {
  const t = totals();
  const sorted = [...people].sort((a, b) => monthlySaving(b) - monthlySaving(a));

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-32 pt-14 md:px-12 md:pt-20">
      <h1 className="display text-[2.75rem] text-ink md:text-[4.25rem]">How your team uses AI</h1>
      <p className="mt-5 max-w-[820px] text-[1.375rem] text-muted md:text-[1.5rem]">
        Tracked on company devices and AI accounts. Usage and cost only, never prompts or content.
      </p>

      <dl className="mt-14 grid gap-10 border-t-2 border-ink pt-10 sm:grid-cols-3">
        <Stat value={money(t.spend)} label="spent on AI this month" />
        <Stat value={money(t.saving)} label="could be saved each month" />
        <Stat value={String(t.suggestions)} label={`suggestions for ${t.people} people`} />
      </dl>

      <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
        <h2 className="heading text-[2.25rem] text-ink">People</h2>
        <p className="text-[1.25rem] text-muted">Most to save first</p>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((p) => {
          const saving = monthlySaving(p);
          const count = p.opportunities.length;
          return (
            <li key={p.id}>
              <Link
                href={`/people/${p.id}`}
                className="pressable flex h-full flex-col rounded-[var(--radius)] bg-fill p-8 hover:bg-[#ededf0]"
              >
                <div className="flex items-center gap-5">
                  <Image
                    src={p.avatar}
                    alt=""
                    width={88}
                    height={88}
                    unoptimized
                    className="h-[88px] w-[88px] shrink-0 rounded-full bg-white"
                  />
                  <div className="min-w-0">
                    <p className="heading text-[1.625rem] text-ink">{p.name}</p>
                    <p className="text-[1.25rem] text-muted">{p.role}</p>
                  </div>
                </div>

                <p className="mb-8 mt-6 text-[1.25rem] text-text">{p.tools.map((tool) => tool.name.replace(/ \(.+\)/, "")).join(" · ")}</p>

                <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-6">
                  <div>
                    <p className="num text-[2rem] font-bold leading-none text-ink">{money(monthlyCost(p))}</p>
                    <p className="mt-2 text-[1.125rem] text-muted">this month</p>
                  </div>
                  <div className="text-right">
                    {count > 0 ? (
                      <>
                        <p className="text-[1.25rem] font-semibold text-ink">
                          {count} {count === 1 ? "suggestion" : "suggestions"}
                        </p>
                        <p className="num mt-1 text-[1.125rem] text-muted">
                          {saving > 0 ? `Saves ${money(saving)}/mo` : "Ways to improve"}
                        </p>
                      </>
                    ) : (
                      <p className="text-[1.25rem] font-semibold text-ink">✓ Nothing to change</p>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dd className="num display text-[3rem] text-ink md:text-[3.5rem]">{value}</dd>
      <dt className="mt-2 text-[1.25rem] text-muted">{label}</dt>
    </div>
  );
}
