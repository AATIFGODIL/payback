import Link from "next/link";
import { Suspense } from "react";
import AskPayback from "@/components/ask";
import Image from "next/image";
import { BarList, Card, ColumnChart, Kpi, PlanLegend } from "@/components/charts";
import { TeamSelect } from "@/components/sidebar";
import { company, money, monthlyCost, monthlySaving, peopleInTeam, stats, teams, toolLabel } from "@/lib/data";

export default async function Dashboard({ searchParams }: PageProps<"/">) {
  const { team: teamParam } = await searchParams;
  const { team, members } = peopleInTeam(typeof teamParam === "string" ? teamParam : undefined);
  const s = stats(members);
  const sorted = [...members].sort((a, b) => monthlySaving(b) - monthlySaving(a));
  const unusedTools = members
    .flatMap((p) =>
      p.tools
        .filter((t) => t.activeDays === 0)
        .map((t) => ({ tool: toolLabel(t.name), person: p, lastUsed: t.lastUsed, cost: t.monthlyCost })),
    )
    .sort((a, b) => b.cost - a.cost);

  const spendBreakdown = team
    ? members
        .map((p) => ({ label: p.name, sub: p.role, value: monthlyCost(p), href: `/people/${p.id}` }))
        .sort((a, b) => b.value - a.value)
    : teams.map((t) => ({
        label: t.name,
        sub:
          t.spend > t.budget
            ? `${money(t.spend - t.budget)} over its ${money(t.budget)} plan`
            : `${money(t.budget - t.spend)} under its ${money(t.budget)} plan`,
        value: t.spend,
        target: t.budget,
        href: `/?team=${t.slug}`,
      }));

  const savings = sorted
    .filter((p) => monthlySaving(p) > 0)
    .map((p) => ({ label: p.name, sub: `${p.opportunities.length} ${p.opportunities.length === 1 ? "suggestion" : "suggestions"}`, value: monthlySaving(p), href: `/people/${p.id}` }));

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-10 md:px-10 md:pt-12">
      {/* Title */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[1.25rem] text-muted">
            {company.name} · {company.month}
          </p>
          <h1 className="display text-[2.75rem] text-ink md:text-[3.5rem]">{team ? team.name : "AI spend"}</h1>
        </div>
        <Suspense>
          <TeamSelect />
        </Suspense>
      </div>
      <p className="mt-3 max-w-[860px] text-[1.25rem] text-muted">
        {members.length} {members.length === 1 ? "person" : "people"}. Tracked on company devices and AI accounts. Usage and cost only, never prompts or content.
      </p>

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
        <Kpi
          label="Against plan"
          value={`${s.overPlan > 0 ? "+" : "−"}${money(Math.abs(s.overPlan))}`}
          sub={
            s.plan
              ? `${s.overPlan > 0 ? "over" : "under"} the ${money(s.plan)} plan · ${Math.round((Math.abs(s.overPlan) / s.plan) * 100)}%`
              : "No plan set"
          }
        />
      </div>

      {/* Ask */}
      <AskPayback team={team?.slug} />

      {/* Trend */}
      <Card title="Planned vs actual spend" note="Last 6 months" className="mt-5">
        <p className="-mt-2 mb-6 text-[1.25rem] text-ink">
          September: <span className="num font-semibold">{money(s.spend)}</span> against a plan of{" "}
          <span className="num font-semibold">{money(s.plan)}</span>
          {s.overPlan > 0 ? (
            <span className="num font-semibold text-warn"> · ⚠ {money(s.overPlan)} over</span>
          ) : (
            <span className="num font-semibold text-save"> · ✓ {money(-s.overPlan)} under</span>
          )}
        </p>
        <ColumnChart data={s.trend} />
        <PlanLegend />
      </Card>

      {/* Breakdowns */}
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card title={team ? "Spend by person" : "Spend by team, against plan"} note={team ? "This month" : "Black line = plan"}>
          <BarList items={spendBreakdown} format={money} />
        </Card>
        <Card title="Spend by tool" note="This month">
          <BarList items={s.byTool.slice(0, 7)} format={money} />
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card title="Paid tools in use" note="This month">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="num display text-[3rem] text-ink">
              {s.toolCount - s.unusedCount} <span className="text-muted">of {s.toolCount}</span>
            </p>
            <p className="text-[1.25rem] text-muted">paid tools were used</p>
          </div>

          {/* One bar: used in blue, unused in orange */}
          <div className="mt-5 flex h-5 gap-1 overflow-hidden rounded-full" aria-hidden>
            <div className="bar rounded-l-full bg-accent" style={{ flexGrow: s.toolCount - s.unusedCount }} />
            {s.unusedCount > 0 && <div className="bar rounded-r-full bg-warn" style={{ flexGrow: s.unusedCount, animationDelay: "200ms" }} />}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-[1.125rem] text-muted">
            <span className="flex items-center gap-2.5">
              <span className="h-4 w-4 rounded-full bg-accent" /> Used
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-4 w-4 rounded-full bg-warn" /> Not used · {money(s.unusedCost)} a month
            </span>
          </div>

          {unusedTools.length > 0 ? (
            <ul className="mt-6 border-t border-line">
              {unusedTools.map((u) => (
                <li key={u.tool + u.person.id} className="border-b border-line last:border-b-0">
                  <Link
                    href={`/people/${u.person.id}`}
                    className="pressable -mx-2 flex items-center gap-4 rounded-2xl px-2 py-4 hover:bg-fill"
                  >
                    <Image src={u.person.avatar} alt="" width={48} height={48} unoptimized className="h-12 w-12 shrink-0 rounded-full bg-fill" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[1.25rem] font-semibold text-ink">{u.tool}</span>
                      <span className="block text-[1.125rem] text-warn">
                        ⚠ {u.person.name} · last opened {u.lastUsed}
                      </span>
                    </span>
                    <span className="num shrink-0 text-right">
                      <span className="block text-[1.25rem] font-bold text-ink">{money(u.cost)}</span>
                      <span className="block text-[1.125rem] text-muted">a month</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-[1.375rem] font-semibold text-ink">✓ Every paid tool is in use.</p>
          )}
        </Card>
        <Card title="Where the savings are" note="A month">
          {savings.length ? (
            <BarList items={savings} format={money} color="bg-save" />
          ) : (
            <p className="text-[1.375rem] font-semibold text-ink">✓ Nothing to change in this team.</p>
          )}
        </Card>
      </div>

      {/* People */}
      <Link
        href={team ? `/people?team=${team.slug}` : "/people"}
        className="pressable mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-ink px-8 py-7 text-on-ink"
      >
        <span>
          <span className="heading block text-[1.75rem]">See everyone&apos;s AI use</span>
          <span className="block text-[1.25rem] text-on-ink/85">
            {members.length} {members.length === 1 ? "person" : "people"}, with their tools, summaries and suggestions
          </span>
        </span>
        <span className="text-[1.5rem] font-semibold">People →</span>
      </Link>
    </div>
  );
}
