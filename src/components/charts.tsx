import Link from "next/link";

export const shortMoney = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`);

export function Card({
  title,
  note,
  children,
  className = "",
  id,
}: {
  id?: string;
  title: string;
  note?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`rounded-[24px] border border-line bg-card p-7 md:p-8 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="heading text-[1.5rem] text-ink">{title}</h2>
        {note && <div className="text-[1.125rem] text-muted">{note}</div>}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Kpi({
  label,
  value,
  sub,
  dark = false,
}: {
  label: string;
  value: string;
  sub: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`rounded-[24px] p-7 ${
        dark ? "bg-save text-white shadow-[0_18px_40px_rgba(27,127,59,0.28)]" : "border border-line bg-card text-ink"
      }`}
    >
      <p className={`text-[1.25rem] ${dark ? "text-white" : "text-muted"}`}>{label}</p>
      <p className="num display mt-3 text-[2.75rem] md:text-[3rem]">{value}</p>
      <p className={`mt-2 text-[1.125rem] ${dark ? "text-white/90" : "text-muted"}`}>{sub}</p>
    </div>
  );
}

export function BarList({
  items,
  format,
  color = "bg-accent",
}: {
  items: { label: string; value: number; href?: string; sub?: string; target?: number }[];
  format: (n: number) => string;
  color?: string;
}) {
  const max = Math.max(...items.map((i) => Math.max(i.value, i.target ?? 0)), 1);
  return (
    <ul className="space-y-5">
      {items.map((item, i) => {
        const label = (
          <span className="min-w-0">
            <span className="block truncate text-[1.25rem] text-ink">{item.label}</span>
            {item.sub && (
              <span
                className={`block text-[1.125rem] ${
                  item.target !== undefined && item.value > item.target ? "font-semibold text-warn" : "text-muted"
                }`}
              >
                {item.target !== undefined && item.value > item.target ? "⚠ " : ""}
                {item.sub}
              </span>
            )}
          </span>
        );
        return (
          <li key={item.label}>
            <div className="flex items-end justify-between gap-4">
              {item.href ? (
                <Link href={item.href} className="min-w-0 underline-offset-4 hover:underline">
                  {label}
                </Link>
              ) : (
                label
              )}
              <span className="num shrink-0 text-[1.25rem] font-semibold text-ink">{format(item.value)}</span>
            </div>
            <div className="relative mt-2">
              <div className="h-3.5 overflow-hidden rounded-full bg-track">
                <div
                  className={`bar h-full rounded-full ${item.target !== undefined && item.value > item.target ? "bg-warn" : color}`}
                  style={{ width: `${Math.max((item.value / max) * 100, 1.5)}%`, animationDelay: `${i * 60}ms` }}
                />
              </div>
              {item.target !== undefined && (
                <span
                  aria-hidden
                  className="absolute -top-1.5 h-[26px] w-[3px] -translate-x-1/2 rounded-full bg-ink"
                  style={{ left: `${(item.target / max) * 100}%` }}
                />
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ColumnChart({ data }: { data: { month: string; spend: number; plan?: number }[] }) {
  const max = Math.max(...data.map((d) => Math.max(d.spend, d.plan ?? 0)), 1);
  const H = 200;
  return (
    <div className="flex items-end gap-3 md:gap-6">
      {data.map((d, i) => {
        const last = i === data.length - 1;
        const h = (d.spend / max) * H;
        const ph = d.plan !== undefined ? (d.plan / max) * H : undefined;
        const over = d.plan !== undefined && d.spend > d.plan;
        return (
          <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
            <div className="relative flex h-[250px] w-full max-w-[96px] items-end justify-center">
              <span
                className={`num absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[1.125rem] ${
                  last ? "font-bold text-ink" : "font-semibold text-muted"
                }`}
                style={{ bottom: Math.max(h, ph ?? 0) + 10 }}
              >
                {shortMoney(d.spend)}
              </span>
              <div
                className={`bar-v w-full rounded-t-[14px] ${over ? "bg-warn" : "bg-accent"} ${last ? "" : "opacity-45"}`}
                style={{ height: `${h}px`, animationDelay: `${i * 60}ms` }}
              />
              {ph !== undefined && (
                <span
                  aria-hidden
                  className="absolute -inset-x-1.5 border-t-[3px] border-dashed border-ink"
                  style={{ bottom: `${ph}px` }}
                />
              )}
            </div>
            <span className={`text-[1.125rem] ${last ? "font-semibold text-ink" : "text-muted"}`}>{d.month}</span>
          </div>
        );
      })}
    </div>
  );
}

export function PlanLegend() {
  return (
    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[1.125rem] text-muted">
      <span className="flex items-center gap-2.5">
        <span className="h-4 w-4 rounded-[5px] bg-accent" /> Within plan
      </span>
      <span className="flex items-center gap-2.5">
        <span className="h-4 w-4 rounded-[5px] bg-warn" /> Over plan
      </span>
      <span className="flex items-center gap-2.5">
        <span className="w-7 border-t-[3px] border-dashed border-ink" /> Planned
      </span>
    </div>
  );
}

export function SeatBlocks({ used, total }: { used: number; total: number }) {
  return (
    <div className="flex flex-wrap gap-2.5" aria-label={`${used} of ${total} paid tools used`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-10 w-10 rounded-[10px] ${i < used ? "bg-accent" : "border-[3px] border-dashed border-warn bg-card"}`}
        />
      ))}
    </div>
  );
}
