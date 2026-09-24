import { Suspense } from "react";
import { Card, Kpi } from "@/components/charts";
import PeopleTable from "@/components/people-table";
import { TeamSelect } from "@/components/sidebar";
import { company, money, peopleInTeam, stats } from "@/lib/data";

export default async function PeoplePage({ searchParams }: PageProps<"/people">) {
  const { team: teamParam } = await searchParams;
  const { team, members } = peopleInTeam(typeof teamParam === "string" ? teamParam : undefined);
  const s = stats(members);
  const count = `${members.length} ${members.length === 1 ? "person" : "people"}`;

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-24 pt-2 md:px-10 md:pt-4">
      {/* Pinned while scrolling */}
      <div className="material sticky top-20 z-20 -mx-5 flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 md:-mx-10 md:px-10 lg:top-0">
        <div>
          <p className="mb-2 inline-flex items-center gap-2.5 rounded-full border border-line bg-fill px-4 py-1.5 text-[1.125rem] font-semibold text-ink">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            {company.name} · {company.month}
          </p>
          <h1 className="heading text-[2rem] text-ink md:text-[2.5rem]">{team ? `People in ${team.name}` : "People"}</h1>
        </div>
        <Suspense>
          <TeamSelect />
        </Suspense>
      </div>
      <p className="mt-6 max-w-[860px] text-[1.25rem] text-muted">
        {count}. Open anyone to see how they use AI, and email them suggestions.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <Kpi label="People" value={String(members.length)} sub={`using ${s.toolCount} paid AI tools`} />
        <Kpi label="AI spend" value={money(s.spend)} sub="this month" />
        <Kpi label="Could be saved" value={money(s.saving)} sub={`a month · ${s.suggestions} suggestions`} dark />
      </div>

      <Card title="Everyone" note="Most to save first" className="mt-5">
        <PeopleTable members={members} />
      </Card>
    </div>
  );
}
