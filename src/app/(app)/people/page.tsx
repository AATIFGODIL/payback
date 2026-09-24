import { Suspense } from "react";
import { Card, Kpi } from "@/components/charts";
import PeopleTable from "@/components/people-table";
import { TeamSelect } from "@/components/sidebar";
import { company, money, peopleInTeam, stats } from "@/lib/data";

export default async function PeoplePage({ searchParams }: PageProps<"/people">) {
  const { team: teamParam } = await searchParams;
  const { team, members } = peopleInTeam(typeof teamParam === "string" ? teamParam : undefined);
  const s = stats(members);

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-24 md:px-10">
      {/* Only the team filter stays pinned while scrolling */}
      <div className="sticky top-24 z-20 flex items-start justify-end pt-6 lg:top-5 lg:h-0 lg:pt-0">
        <div className="material rounded-full border border-line py-1.5 pl-5 pr-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.10)] lg:mt-9">
          <Suspense>
            <TeamSelect />
          </Suspense>
        </div>
      </div>

      <div className="pt-6 lg:pr-[400px] lg:pt-8">
        <p className="mb-2 inline-flex items-center rounded-full border border-line bg-fill px-4 py-1.5 text-[1.125rem] font-semibold text-ink">
          {company.name} · {company.month}
        </p>
        <h1 className="display text-[2.75rem] text-ink md:text-[3.5rem]">{team ? `People in ${team.name}` : "People"}</h1>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <Kpi label="People" value={String(members.length)} sub={`using ${s.toolCount} paid AI tools`} />
        <Kpi label="AI spend" value={money(s.spend)} sub="this month" />
        <Kpi label="Could be saved" value={money(s.saving)} sub={`a month · ${s.suggestions} suggestions`} dark />
      </div>

      <Card
        title="Everyone"
        note={
          <span className="flex flex-wrap items-center gap-3">
            Most to save first
            <span className="whitespace-nowrap rounded-full border border-warn/40 bg-[#fff4ed] px-3 py-1 font-medium text-warn">
              ⚠ Orange = tool not used this month
            </span>
          </span>
        }
        className="mt-5"
      >
        <PeopleTable members={members} />
      </Card>
    </div>
  );
}
