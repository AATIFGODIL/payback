import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { BarList, Card, ColumnChart, Kpi, SeatBlocks } from "@/components/charts";
import { TeamLinks } from "@/components/sidebar";
import { company, money, monthlyCost, monthlySaving, peopleInTeam, stats, teams, toolLabel } from "@/lib/data";

export default async function Overview({ searchParams }: PageProps<"/">) {
  const { team: teamParam } = await searchParams;
  const { team, members } = peopleInTeam(typeof teamParam === "string" ? teamParam : undefined);
  const s = stats(members);
  const sorted = [...members].sort((a, b) => monthlySaving(b) - monthlySaving(a));
  const unusedTools = members.flatMap((p) =>
    p.tools.filter((t) => t.activeDays === 0).map((t) => ({ tool: toolLabel(t.name), person: p.firstName })),
  );

  const spendBreakdown = team
    ? members
        .map((p) => ({ label: p.name, sub: p.role, value: monthlyCost(p), href: `/people/${p.id}` }))
        .sort((a, b) => b.value - a.value)
    : teams.map((t) => ({
        label: t.name,
        sub: `${t.count} ${t.count === 1 ? "person" : "people"}`,
        value: t.spend,
        href: `/?team=${t.slug}`,
      }));

  const savings = sorted
    .filter((p) => monthlySaving(p) > 0)
    .map((p) => ({ label: p.name, sub: `${p.opportunities.length} ${p.opportunities.length === 1 ? "suggestion" : "suggestions"}`, value: monthlySaving(p), href: `/people/${p.id}` }));

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-10 md:px-10 md:pt-12">
      {/* Title */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[1.25rem] text-muted">{team ? "Team" : company.name}</p>
          <h1 className="display text-[2.75rem] text-ink md:text-[3.5rem]">{team ? team.name : "AI spend"}</h1>
        </div>
        <p className="text-[1.25rem] text-muted">
          {company.month} · {members.length} {members.length === 1 ? "person" : "people"}
        </p>
      </div>
      <p className="mt-3 max-w-[860px] text-[1.25rem] text-muted">
        Tracked on company devices and AI accounts. Usage and cost only, never prompts or content.
      </p>

      {/* Team filter (the sidebar has it on large screens) */}
      <div className="mt-8 lg:hidden">
        <Suspense>
          <TeamLinks variant="chips" />
        </Suspense>
      </div>

      {/* KPIs */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="AI spend"
          value={money(s.spend)}
          sub={`this month · ${s.changePct >= 0 ? "▲" : "▼"} ${Math.abs(s.changePct)}% vs August`}
        />
        <Kpi label="Could be saved" value={money(s.saving)} sub={`a month · ${money(s.saving * 12)} a year`} dark />
        <Kpi
          label="Tools not used"
          value={`${s.unusedCount} of ${s.toolCount}`}
          sub={s.unusedCount ? `${money(s.unusedCost)} a month on idle seats` : "Every paid tool is in use"}
        />
        <Kpi label="Suggestions" value={String(s.suggestions)} sub={`ready for ${members.length} ${members.length === 1 ? "person" : "people"}`} />
      </div>

      {/* Trend */}
      <Card title="Monthly AI spend" note="Last 6 months" className="mt-5">
        <ColumnChart data={s.trend} />
      </Card>

      {/* Breakdowns */}
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card title={team ? "Spend by person" : "Spend by team"} note="This month">
          <BarList items={spendBreakdown} format={money} />
        </Card>
        <Card title="Spend by tool" note="This month">
          <BarList items={s.byTool.slice(0, 7)} format={money} />
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card title="Paid tools in use" note={`${s.toolCount - s.unusedCount} of ${s.toolCount} used this month`}>
          <SeatBlocks used={s.toolCount - s.unusedCount} total={s.toolCount} />
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[1.125rem] text-muted">
            <span className="flex items-center gap-2.5">
              <span className="h-5 w-5 rounded-[6px] bg-ink" /> Used
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-5 w-5 rounded-[6px] border-[3px] border-dashed border-[#9a9aa0]" /> Not used this month
            </span>
          </div>
          {unusedTools.length > 0 && (
            <ul className="mt-6 space-y-2 border-t border-line pt-5">
              {unusedTools.map((u) => (
                <li key={u.tool + u.person} className="text-[1.25rem] text-ink">
                  {u.tool} <span className="text-muted">· {u.person}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Where the savings are" note="A month">
          {savings.length ? (
            <BarList items={savings} format={money} />
          ) : (
            <p className="text-[1.375rem] font-semibold text-ink">✓ Nothing to change in this team.</p>
          )}
        </Card>
      </div>

      {/* People */}
      <Card title="People" note="Most to save first" className="mt-5">
        <div className="hidden grid-cols-[2.2fr_1.3fr_1fr_1.3fr] gap-6 border-b-2 border-ink pb-3 text-[1.125rem] font-semibold text-muted md:grid">
          <span>Person</span>
          <span>Team</span>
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
                  className="pressable grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-2xl px-2 py-5 hover:bg-fill md:grid-cols-[2.2fr_1.3fr_1fr_1.3fr]"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <Image src={p.avatar} alt="" width={56} height={56} unoptimized className="h-14 w-14 shrink-0 rounded-full bg-fill" />
                    <span className="min-w-0">
                      <span className="block truncate text-[1.375rem] font-semibold text-ink">{p.name}</span>
                      <span className="block truncate text-[1.125rem] text-muted">{p.role}</span>
                    </span>
                  </span>
                  <span className="hidden text-[1.25rem] text-ink md:block">{p.team}</span>
                  <span className="num text-right text-[1.375rem] font-bold text-ink">{money(monthlyCost(p))}</span>
                  <span className="col-span-2 text-[1.25rem] md:col-span-1 md:text-right">
                    {count > 0 ? (
                      <>
                        <span className="font-semibold text-ink">{count}</span>
                        <span className="num text-muted"> · {saving > 0 ? `saves ${money(saving)}/mo` : "ways to improve"}</span>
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
      </Card>
    </div>
  );
}
