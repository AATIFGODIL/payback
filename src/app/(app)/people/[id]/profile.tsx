"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { company, money, monthlyCost, summaryLabels, type Analysis, type Person } from "@/lib/data";

type Source = "ai" | "example";

// Keeps results across page visits so going back and forth doesn't re-run the AI.
const cache = new Map<string, { analysis: Analysis; source: Source }>();

const spring = { type: "spring", bounce: 0, duration: 0.4 } as const;

export default function Profile({ person }: { person: Person }) {
  const [result, setResult] = useState(() => cache.get(person.id) ?? null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (cache.has(person.id)) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: person.id }),
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data: { analysis: Analysis; source: Source }) => {
        cache.set(person.id, data);
        setResult(data);
      })
      .catch(() => {
        const data = { analysis: person.example, source: "example" as const };
        cache.set(person.id, data);
        setResult(data);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [person]);

  const analysis = result?.analysis;
  const total = monthlyCost(person);
  const maxTool = Math.max(...person.tools.map((t) => t.monthlyCost));
  const saving = analysis?.suggestions.reduce((s, x) => s + x.monthlySaving, 0) ?? 0;
  const hasSuggestions = (analysis?.suggestions.length ?? 0) > 0;

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1240px] px-5 pb-48 pt-10 md:px-10 md:pt-12">
        <Link href="/people" className="pressable inline-flex min-h-12 items-center text-[1.25rem] font-semibold text-ink">
          ← People
        </Link>

        {/* Header */}
        <section className="mt-8 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <Image
              src={person.avatar}
              alt=""
              width={128}
              height={128}
              unoptimized
              className="h-24 w-24 shrink-0 rounded-full bg-fill md:h-32 md:w-32"
            />
            <div>
              <h1 className="display text-[2.5rem] text-ink md:text-[3.5rem]">{person.name}</h1>
              <p className="mt-1 text-[1.375rem] text-muted md:text-[1.5rem]">
                {person.role} · {person.team}
              </p>
            </div>
          </div>
          <div className="md:text-right">
            <p className="num display text-[3rem] text-ink md:text-[4rem]">{money(total)}</p>
            <p className="text-[1.25rem] text-muted">spent on AI this month</p>
          </div>
        </section>

        {/* Tools */}
        <section className="mt-14">
          <h2 className="heading text-[2rem] text-ink">Tools</h2>
          <ul className="mt-4 border-t-2 border-ink">
            {person.tools.map((tool) => (
              <li
                key={tool.name}
                className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[1.4fr_1fr_auto]"
              >
                <p className="text-[1.375rem] font-semibold text-ink">{tool.name}</p>
                <p className={`num order-3 col-span-2 text-[1.25rem] md:order-none md:col-span-1 ${tool.activeDays === 0 ? "font-semibold text-warn" : "text-muted"}`}>
                  {tool.activeDays > 0
                    ? `Used ${tool.activeDays} of ${company.workingDays} working days`
                    : `⚠ Not used · last opened ${tool.lastUsed}`}
                </p>
                <p className="num text-right text-[1.375rem] font-semibold text-ink">{money(tool.monthlyCost)}</p>
                <div className="order-4 col-span-2 mt-2 h-3 overflow-hidden rounded-full bg-track md:col-span-3">
                  <div
                    className={`bar h-full rounded-full ${tool.activeDays === 0 ? "bg-warn" : "bg-accent"}`}
                    style={{ width: `${Math.max((tool.monthlyCost / maxTool) * 100, 1.5)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Summary */}
        <section className="mt-16">
          <h2 className="heading text-[2rem] text-ink">How {person.firstName} uses AI</h2>
          <p className="mt-2 text-[1.25rem] text-muted">
            {!result
              ? `Reading ${person.firstName}'s usage…`
              : result.source === "ai"
                ? `Written by AI from ${person.firstName}'s tracking data`
                : `Summary of ${person.firstName}'s tracking data`}
          </p>

          <ul className="mt-6 border-t-2 border-ink">
            {summaryLabels.map(({ key, label }, i) => (
              <li key={key} className="grid gap-2 border-b border-line py-6 md:grid-cols-[220px_1fr] md:gap-8">
                <p className="text-[1.375rem] font-bold text-ink">{label}</p>
                {analysis ? (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...spring, delay: i * 0.06 }}
                    className="text-[1.375rem] leading-snug text-text md:text-[1.5rem]"
                  >
                    {analysis.summary[key]}
                  </motion.p>
                ) : (
                  <div className="space-y-3 pt-1" aria-hidden>
                    <div className="skeleton h-6 w-[85%]" />
                    <div className="skeleton h-6 w-[55%]" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Suggestions */}
        <section className="mt-16">
          <h2 className="heading text-[2rem] text-ink">Suggestions</h2>
          {!analysis ? (
            <div className="mt-6 space-y-4" aria-hidden>
              <div className="skeleton h-24 w-full" />
              <div className="skeleton h-24 w-full" />
            </div>
          ) : hasSuggestions ? (
            <ol className="mt-6 space-y-4">
              {analysis.suggestions.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.3 + i * 0.08 }}
                  className="grid grid-cols-[auto_1fr] gap-5 rounded-[var(--radius)] bg-fill p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8"
                >
                  <span className="num flex h-12 w-12 items-center justify-center rounded-full bg-ink text-[1.375rem] font-bold text-on-ink">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[1.5rem] font-semibold leading-snug text-ink">{s.title}</p>
                    <p className="mt-1 text-[1.25rem] text-muted">{s.detail}</p>
                  </div>
                  <p className={`num col-start-2 text-[1.375rem] font-bold md:col-start-auto md:text-right ${s.monthlySaving > 0 ? "text-save" : "text-muted"}`}>
                    {s.monthlySaving > 0 ? `Saves ${money(s.monthlySaving)}/mo` : "No cost"}
                  </p>
                </motion.li>
              ))}
            </ol>
          ) : (
            <p className="mt-6 rounded-[var(--radius)] bg-fill p-7 text-[1.5rem] font-semibold text-ink">
              ✓ Nothing to change this month.
            </p>
          )}
        </section>
      </div>

      {/* Sticky action bar */}
      <div className="material fixed inset-x-0 bottom-0 z-20 border-t border-line lg:left-[300px]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-12">
          <p className={`num text-[1.375rem] font-semibold ${saving > 0 ? "text-save" : "text-ink"}`}>
            {!analysis
              ? "Preparing suggestions…"
              : saving > 0
                ? `Together: ${money(saving)} a month · ${money(saving * 12)} a year`
                : hasSuggestions
                  ? `${analysis.suggestions.length} ways to improve`
                  : "No savings needed"}
          </p>
          <button className={`btn ${sent ? "btn-ghost" : ""}`} disabled={!analysis} onClick={() => setEmailOpen(true)}>
            {sent
              ? `✓ Sent to ${person.firstName} · Email again`
              : hasSuggestions
                ? `Email ${person.firstName} these suggestions`
                : `Email ${person.firstName} a thank-you`}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {emailOpen && analysis && (
          <EmailSheet
            person={person}
            analysis={analysis}
            onClose={() => setEmailOpen(false)}
            onSent={() => setSent(true)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

function EmailSheet({
  person,
  analysis,
  onClose,
  onSent,
}: {
  person: Person;
  analysis: Analysis;
  onClose: () => void;
  onSent: () => void;
}) {
  const [subject, setSubject] = useState(analysis.email.subject);
  const [body, setBody] = useState(analysis.email.body);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    sheetRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function send() {
    setStatus("sending");
    // Sending is simulated in the demo.
    setTimeout(() => {
      setStatus("sent");
      onSent();
      setTimeout(onClose, 1400);
    }, 700);
  }

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-black/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />
      <motion.div
        ref={sheetRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`Email to ${person.name}`}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92vh] max-w-[920px] overflow-y-auto rounded-t-[36px] bg-card px-6 pb-8 pt-8 shadow-[0_-20px_60px_rgba(0,0,0,0.18)] outline-none md:px-12 md:pt-10"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={spring}
      >
        {status === "sent" ? (
          <div className="flex flex-col items-center py-20 text-center">
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-save text-[3rem] text-white"
            >
              ✓
            </motion.span>
            <p className="display mt-8 text-[2.5rem] text-ink">Sent to {person.firstName}</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading text-[2rem] text-ink">Email to {person.name}</h2>
              <button className="pressable min-h-12 px-2 text-[1.25rem] font-semibold text-ink" onClick={onClose}>
                Cancel
              </button>
            </div>

            <label className="mt-8 block text-[1.25rem] font-semibold text-ink" htmlFor="subject">
              Subject
            </label>
            <input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-2 w-full rounded-2xl border-2 border-line bg-card px-5 py-4 text-[1.375rem] text-ink focus:border-ink focus:outline-none"
            />

            <label className="mt-6 block text-[1.25rem] font-semibold text-ink" htmlFor="body">
              Message
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={13}
              className="mt-2 w-full resize-y rounded-2xl border-2 border-line bg-card px-5 py-4 text-[1.25rem] leading-relaxed text-ink focus:border-ink focus:outline-none"
            />

            <div className="mt-8 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-[1.125rem] text-muted">You can edit anything before sending.</p>
              <button className="btn" onClick={send} disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : `Send to ${person.firstName}`}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </>
  );
}
