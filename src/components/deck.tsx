"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, animate, motion, type Variants } from "motion/react";

/* ---------- Motion ---------- */

const ease = [0.2, 0.8, 0.2, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 36, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", bounce: 0, duration: 0.8 } },
};

function Rise({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}

function CountUp({ to, prefix = "", suffix = "", delay = 0.4 }: { to: number; prefix?: string; suffix?: string; delay?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, { duration: 1.3, delay, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [to, delay]);
  return (
    <span className="num">
      {prefix}
      {n.toLocaleString("en-AU")}
      {suffix}
    </span>
  );
}

/* ---------- Type scale (nothing under 24px) ---------- */

const Mega = "display text-[clamp(4.5rem,12vw,11rem)]";
const H = "display text-[clamp(3rem,7vw,7rem)]";
const H2 = "display text-[clamp(2.5rem,5.2vw,5rem)]";
const H3 = "display text-[clamp(2.25rem,4.4vw,4.25rem)]";
const Sub = "text-[clamp(1.75rem,2.8vw,2.75rem)] font-semibold leading-tight tracking-[-0.01em]";
const Label = "text-[1.5rem] font-bold tracking-[0.02em]";
const Grey = "text-[#8e8e93]";

function Section({ n, name, dark = false }: { n: string; name: string; dark?: boolean }) {
  return (
    <Rise>
      <p className={`${Label} ${dark ? "text-white/70" : "text-muted"}`}>
        {n} · {name}
      </p>
    </Rise>
  );
}

/* ---------- Slides ---------- */

type Slide = { theme: "light" | "dark"; notes: string; body: React.ReactNode };

const slides: Slide[] = [
  /* ===== 01 Problem (~1 minute) ===== */
  {
    theme: "light",
    notes: "Imagine you're a CFO.",
    body: (
      <>
        <Section n="01" name="Problem" />
        <Rise>
          <p className={`${Mega} mt-6 text-ink`}>Imagine you&apos;re a CFO.</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes: "Marketing wants an AI copilot. Support wants an AI agent. Engineering wants coding tools.",
    body: (
      <div className="space-y-5">
        {[
          ["Marketing", "wants an AI copilot."],
          ["Support", "wants an AI agent."],
          ["Engineering", "wants coding tools."],
        ].map(([team, want]) => (
          <Rise key={team}>
            <p className={`${H} text-ink`}>
              {team} <span className={Grey}>{want}</span>
            </p>
          </Rise>
        ))}
      </div>
    ),
  },
  {
    theme: "dark",
    notes: "At the next board meeting, you're asked: what did we actually get for the money we've already spent?",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-white/70`}>At the next board meeting:</p>
        </Rise>
        <Rise>
          <p className={`${H} mt-6 max-w-[16ch] text-white`}>&ldquo;What did we actually get for the money we&apos;ve already spent?&rdquo;</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "This matters today. 60% of respondents in McKinsey's 2026 survey expect their organisations to increase AI investment, but only 37% report a positive impact on company-wide operating profit.",
    body: (
      <>
        <div className="grid gap-12 md:grid-cols-2">
          <Rise>
            <p className="display text-[clamp(6rem,14vw,12rem)] text-ink">
              <CountUp to={60} suffix="%" delay={0.4} />
            </p>
            <p className={`${Sub} mt-2 text-ink`}>expect to increase AI investment</p>
          </Rise>
          <Rise>
            <p className={`display text-[clamp(6rem,14vw,12rem)] ${Grey}`}>
              <CountUp to={37} suffix="%" delay={0.7} />
            </p>
            <p className={`${Sub} mt-2 text-ink`}>report a positive impact on company-wide operating profit</p>
          </Rise>
        </div>
        <Rise>
          <p className="mt-14 text-[1.5rem] text-muted">Source: McKinsey, The State of AI, 2026</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "We've already seen businesses chase AI staffing savings, then turn back to hiring human support after quality concerns. Klarna is the best-known example. Expected savings don't tell the whole story.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} max-w-[30ch] text-muted`}>
            Klarna paused hiring around its AI chatbot, then turned back to human support over quality concerns.
          </p>
        </Rise>
        <Rise>
          <p className={`${H} mt-8 max-w-[14ch] text-ink`}>Expected savings don&apos;t tell the whole story.</p>
        </Rise>
        <Rise>
          <p className="mt-14 text-[1.5rem] text-muted">Source: Entrepreneur, &ldquo;Klarna CEO reverses course by hiring more humans, not AI&rdquo;</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "dark",
    notes:
      "Take Tallwood Group, a fictional company. Last month it spent $11,815 on AI. The CFO knows that number because it's on the bill. What she doesn't know is who used it, and whether it was worth it.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-white/70`}>Last month, Tallwood Group spent</p>
        </Rise>
        <Rise>
          <p className="display mt-2 text-[clamp(6rem,17vw,15rem)] text-white">
            <CountUp to={11815} prefix="$" delay={0.5} />
          </p>
        </Rise>
        <Rise>
          <p className={`${Sub} text-white`}>on AI.</p>
        </Rise>
        <Rise>
          <p className={`${H2} mt-12 text-white`}>Who used it? Was it worth it?</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "Every team now buys its own AI: seats, API keys, agents. Finance sees one invoice, not what's behind it: seats nobody opens, an agent left running all weekend, two tools doing the same job.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-muted`}>Behind the bill:</p>
        </Rise>
        <div className="mt-8 space-y-4">
          {["Seats nobody opens.", "Agents left running all weekend.", "Two tools doing one job."].map((t) => (
            <Rise key={t}>
              <p className={`${H} text-ink`}>{t}</p>
            </Rise>
          ))}
        </div>
        <Rise>
          <p className={`${Sub} mt-12 text-ink`}>Finance sees the bill. Not the story.</p>
        </Rise>
      </>
    ),
  },

  /* ===== 02 Solution (~50 seconds) ===== */
  {
    theme: "dark",
    notes: "So we built Payback.",
    body: (
      <>
        <Section n="02" name="Solution" dark />
        <Rise>
          <p className={`${Sub} mt-10 text-white/70`}>Meet</p>
        </Rise>
        <Rise>
          <p className="display text-[clamp(5rem,15vw,13rem)] text-white">Payback.</p>
        </Rise>
        <Rise>
          <p className={`${Sub} mt-4 text-white`}>Every AI dollar, accounted for.</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "Payback shows the CFO how every person uses AI, what it costs, and what to change. Four steps: it tracks usage and cost from every AI tool. AI writes a plain-English summary for each person. It suggests fixes, each with its dollar saving. And the CFO reviews the email and sends it in one click.",
    body: (
      <>
        <Rise>
          <p className={`${H3} max-w-[24ch] text-ink`}>
            How every person uses AI, <span className={Grey}>what it costs, and what to change.</span>
          </p>
        </Rise>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Track", "Usage and cost from every AI tool."],
            ["Summarise", "AI writes a plain-English summary per person."],
            ["Suggest", "Fixes, each with its saving."],
            ["Email", "The CFO reviews, then sends in one click."],
          ].map(([t, d], i) => (
            <Rise key={t} className="rounded-[32px] bg-fill p-7">
              <span className="num flex h-14 w-14 items-center justify-center rounded-full bg-ink text-[1.5rem] font-bold text-white">
                {i + 1}
              </span>
              <p className="heading mt-5 text-[2.25rem] text-ink">{t}</p>
              <p className="mt-2 text-[1.5rem] leading-snug text-muted">{d}</p>
            </Rise>
          ))}
        </div>
      </>
    ),
  },
  {
    theme: "dark",
    notes:
      "The first question is always: are you reading what people type? No. On company-issued laptops, IT installs the Payback agent through their device management, Jamf on Mac or Intune on Windows, plus a browser extension pushed by policy. It reads the name of the app in front, using the operating system's standard foreground-app call. From the browser it reads only the domain of the active tab, like claude.ai, never the page. It counts active minutes and pauses when the laptop is idle. Once a day it sends a summary: person, tool, date, minutes, over TLS. What it can't do: it has no screen-recording or accessibility permission, so it can't see the screen or keystrokes. The extension injects no scripts, so it can't read pages. And there's no proxy and no root certificate, so traffic to the AI provider stays end-to-end encrypted. We couldn't read a prompt even if we wanted to.",
    body: (
      <>
        <Rise>
          <p className={`${H2} text-white`}>
            We track usage. <span className="text-white/55">Never prompts.</span>
          </p>
        </Rise>
        <Rise>
          <p className="mt-4 text-[clamp(1.5rem,2.2vw,2rem)] font-semibold text-white/80">
            The Payback agent on company laptops. Installed by IT through Jamf or Intune.
          </p>
        </Rise>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Rise>
            <p className="text-[1.75rem] font-bold text-white">It reads</p>
            <ul className="mt-4 space-y-3 text-[1.5rem] leading-snug text-white">
              {[
                "The app in front: Cursor, ChatGPT, Claude",
                "The active tab's domain only, like claude.ai",
                "Active minutes, paused when idle",
                "One daily summary, sent over TLS",
              ].map((t) => (
                <li key={t} className="flex gap-4">
                  <span aria-hidden>✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </Rise>
          <Rise>
            <p className="text-[1.75rem] font-bold text-white">It can&apos;t</p>
            <ul className="mt-4 space-y-3 text-[1.5rem] leading-snug text-white/75">
              {[
                "See the screen: no recording permission",
                "Log keystrokes or read the clipboard",
                "Read pages: the extension injects no scripts",
                "Intercept traffic: no proxy, no root certificate",
              ].map((t) => (
                <li key={t} className="flex gap-4">
                  <span aria-hidden>✕</span>
                  {t}
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "Under the hood, there are four inputs. The laptop agent gives app, domain and minutes. The AI providers' admin APIs, Anthropic, OpenAI, Microsoft Graph and GitHub, give tokens, cost and last-active dates per seat or key. Those endpoints return counts and dollars; they have no field for prompt text. Work systems give results as counts: pull requests merged, tickets resolved. And the SSO directory maps everything to a person, team and role. Payback stores one row per person, tool and day, encrypted and hosted in Sydney. The AI analyst only ever receives those numbers. All the maths is code; the AI writes the words.",
    body: (
      <>
        <Rise>
          <p className={`${H3} text-ink`}>Under the hood</p>
        </Rise>
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1.3fr_auto_1fr_auto_1fr]">
          <div className="space-y-3">
            {[
              ["Laptop agent", "App, domain, active minutes"],
              ["Provider admin APIs", "Tokens, cost, last active"],
              ["Work systems", "Pull requests, tickets resolved"],
              ["SSO directory", "Person, team, role"],
            ].map(([t, d]) => (
              <Rise key={t} className="rounded-[22px] bg-fill px-6 py-3.5">
                <p className="text-[1.625rem] font-bold leading-tight text-ink">{t}</p>
                <p className="text-[1.5rem] leading-snug text-muted">{d}</p>
              </Rise>
            ))}
          </div>
          <Rise className="flex items-center justify-center text-[3rem] font-bold text-ink">
            <span className="hidden lg:inline">→</span>
            <span className="lg:hidden">↓</span>
          </Rise>
          <Rise className="flex flex-col justify-center rounded-[22px] border-[3px] border-ink p-6">
            <p className="text-[1.625rem] font-bold text-ink">Payback stores</p>
            <p className="mt-2 text-[1.5rem] leading-relaxed text-ink">person · tool · day · minutes · tokens · cost</p>
            <p className="mt-3 text-[1.5rem] leading-snug text-muted">Encrypted. Hosted in Sydney.</p>
          </Rise>
          <Rise className="flex items-center justify-center text-[3rem] font-bold text-ink">
            <span className="hidden lg:inline">→</span>
            <span className="lg:hidden">↓</span>
          </Rise>
          <Rise className="flex flex-col justify-center rounded-[22px] bg-ink p-6">
            <p className="text-[1.625rem] font-bold text-white">AI analyst</p>
            <p className="mt-2 text-[1.5rem] leading-snug text-white">Gets only those numbers. Code does the maths, AI writes the words.</p>
          </Rise>
        </div>
      </>
    ),
  },

  /* ===== 03 Build (~1.5–2 minutes) ===== */
  {
    theme: "dark",
    notes:
      "DEMO. 1) Dashboard: Tallwood spent $11,815 this month; $4,403 a month could be saved (the black card). Scroll: monthly trend, spend by team and tool, 4 of 19 paid tools unused. " +
      "2) Ask Payback: click 'Where can we save the most?'. The AI answers with names and amounts from the tracking data. " +
      "3) Click Marcus Webb: his tools, the 5 summary points (usage, cost, results, right tools, waste), and 2 suggestions worth $2,020 a month. " +
      "4) Click 'Email Marcus these suggestions': the AI-drafted email, editable. Click Send. " +
      "5) Optional: Team dropdown, pick Engineering, and every chart updates. Then press the browser's Back button to return here.",
    body: (
      <>
        <Section n="03" name="Build" dark />
        <Rise>
          <p className={`${Mega} mt-6 text-white`}>Live demo</p>
        </Rise>
        <Rise>
          <p className={`${Sub} mt-4 text-white/70`}>Tallwood Group · fictional company, example data</p>
        </Rise>
        <Rise>
          <Link
            href="/"
            className="pressable mt-12 inline-flex min-h-20 items-center rounded-full bg-white px-12 text-[2rem] font-bold text-black"
          >
            Open Payback →
          </Link>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "In our example company, Payback found $52,836 a year across 9 people, without reading a single prompt.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-muted`}>At Tallwood, Payback found</p>
        </Rise>
        <Rise>
          <p className="display mt-2 text-[clamp(5.5rem,15vw,13rem)] text-ink">
            <CountUp to={52836} prefix="$" delay={0.45} />
          </p>
        </Rise>
        <Rise>
          <p className={`${Sub} text-ink`}>a year, across 9 people.</p>
        </Rise>
        <Rise>
          <p className={`${H3} mt-12 text-ink`}>Without reading a single prompt.</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "dark",
    notes: "Was our AI investment worth it? That's what Payback answers. Thank you.",
    body: (
      <>
        <Rise>
          <p className={`${H2} max-w-[18ch] text-white/60`}>&ldquo;Was our AI investment worth it?&rdquo;</p>
        </Rise>
        <Rise>
          <p className={`${Sub} mt-6 text-white`}>That&apos;s what Payback answers.</p>
        </Rise>
        <Rise>
          <p className="display mt-14 text-[clamp(4.5rem,12vw,10rem)] text-white">Payback.</p>
        </Rise>
      </>
    ),
  },

  /* ===== For questions ===== */
  {
    theme: "light",
    notes:
      "If asked where exactly the numbers come from: read-only admin keys against these endpoints. Anthropic's usage and cost reports, and Claude Code analytics per user. OpenAI's usage and costs endpoints, grouped by project, key and user. Microsoft Graph's Copilot usage report. GitHub's Copilot seats and pull requests. They return counts and dollars, never prompt text.",
    body: (
      <>
        <Rise>
          <p className={`${Label} text-muted`}>For questions</p>
        </Rise>
        <Rise>
          <p className={`${H3} mt-2 text-ink`}>Where the numbers come from</p>
        </Rise>
        <div className="mt-8 space-y-4">
          {[
            ["Anthropic Admin API", "/v1/organizations/usage_report/messages · /cost_report · /usage_report/claude_code"],
            ["OpenAI Admin API", "/v1/organization/usage/completions · /v1/organization/costs"],
            ["Microsoft Graph", "Copilot usage report: last active date per person, per app"],
            ["GitHub", "/orgs/{org}/copilot/billing/seats · pull requests merged"],
          ].map(([t, d]) => (
            <Rise key={t} className="grid gap-1 border-b-2 border-line pb-4 lg:grid-cols-[360px_1fr] lg:gap-6">
              <p className="text-[1.75rem] font-bold text-ink">{t}</p>
              <p className="break-words font-mono text-[1.5rem] leading-snug text-muted">{d}</p>
            </Rise>
          ))}
        </div>
        <Rise>
          <p className={`${Sub} mt-8 text-ink`}>Read-only keys. Counts and dollars. No field for prompt text.</p>
        </Rise>
      </>
    ),
  },
];

/* ---------- Deck ---------- */

export default function Deck() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [notes, setNotes] = useState(false);
  const [ready, setReady] = useState(false);

  // Open on the slide in the URL, so Back from the demo returns to the demo slide.
  useEffect(() => {
    const n = Number(window.location.hash.slice(1));
    if (n >= 1 && n <= slides.length) setIndex(n - 1);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.history.replaceState(null, "", `#${index + 1}`);
  }, [index, ready]);

  const go = useCallback((delta: number) => {
    setDir(delta);
    setIndex((i) => Math.min(Math.max(i + delta, 0), slides.length - 1));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go(-1);
      } else if (e.key === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      } else if (e.key === "n") {
        setNotes((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const slide = slides[index];
  const dark = slide.theme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative h-screen w-full overflow-hidden transition-colors duration-500 ${dark ? "bg-black" : "bg-white"}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a,button")) return;
          go(e.clientX < window.innerWidth * 0.25 ? -1 : 1);
        }}
      >
        {/* Render only after the slide number is read from the URL, so slide 1 doesn't flash */}
        {ready && (
          <AnimatePresence mode="wait" custom={dir}>
            <motion.section
              key={index}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: dir > 0 ? -24 : 24, filter: "blur(8px)", transition: { duration: 0.25, ease } }}
              variants={stagger}
              className="flex h-full w-full flex-col justify-center px-[clamp(1.5rem,7vw,8rem)] py-14"
            >
              {slide.body}
            </motion.section>
          </AnimatePresence>
        )}

        {/* Progress */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5">
          <motion.div
            className={dark ? "h-full bg-white" : "h-full bg-black"}
            animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
          />
        </div>

        {/* Speaker notes: press N */}
        <AnimatePresence>
          {notes && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="absolute inset-x-0 bottom-0 max-h-[50vh] overflow-y-auto bg-[#1c1c1e] px-10 py-8 text-[1.5rem] leading-snug text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-bold">
                Notes · slide {index + 1} of {slides.length}
              </p>
              <p className="mt-3">{slide.notes}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
