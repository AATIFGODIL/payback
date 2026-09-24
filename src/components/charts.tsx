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
  note?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`rounded-[24px] border border-line bg-card p-7 md:p-8 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="heading text-[1.5rem] text-ink">{title}</h2>
        {note && <p className="text-[1.125rem] text-muted">{note}</p>}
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
  items: { label: string; value: number; href?: string; sub?: string }[];
  format: (n: number) => string;
  color?: string;
}) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="space-y-5">
      {items.map((item, i) => {
        const label = (
          <span className="min-w-0">
            <span className="block truncate text-[1.25rem] text-ink">{item.label}</span>
            {item.sub && <span className="block text-[1.125rem] text-muted">{item.sub}</span>}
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
            <div className="mt-2 h-3.5 overflow-hidden rounded-full bg-track">
              <div
                className={`bar h-full rounded-full ${color}`}
                style={{ width: `${Math.max((item.value / max) * 100, 1.5)}%`, animationDelay: `${i * 60}ms` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ColumnChart({ data }: { data: { month: string; spend: number }[] }) {
  const max = Math.max(...data.map((d) => d.spend), 1);
  return (
    <div className="flex h-[280px] items-stretch gap-3 md:gap-6">
      {data.map((d, i) => {
        const last = i === data.length - 1;
        return (
          <div key={d.month} className="flex flex-1 flex-col items-center justify-end gap-2">
            <span className={`num text-[1.125rem] ${last ? "font-bold text-accent" : "font-semibold text-muted"}`}>
              {shortMoney(d.spend)}
            </span>
            <div
              className={`bar-v w-full max-w-[96px] rounded-t-[14px] ${last ? "bg-accent" : "bg-bar-dim"}`}
              style={{ height: `${(d.spend / max) * 190}px`, animationDelay: `${i * 60}ms` }}
            />
            <span className={`text-[1.125rem] ${last ? "font-semibold text-ink" : "text-muted"}`}>{d.month}</span>
          </div>
        );
      })}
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
