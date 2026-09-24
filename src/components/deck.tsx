"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";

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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    const duration = 1300;
    let raf = 0;
    const begin = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay * 1000);
    // Always land on the real number, even if the browser skips frames.
    const land = setTimeout(() => setN(to), delay * 1000 + duration + 150);
    return () => {
      clearTimeout(begin);
      clearTimeout(land);
      cancelAnimationFrame(raf);
    };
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
      "And this isn't just one CFO. In McKinsey's 2026 State of AI survey, 60% of respondents expect their organisation to spend more on AI. But only 37% say it has improved company-wide operating profit. Spending is going up. Proof isn't.",
    body: (
      <>
        <Rise>
          <p className={`${H2} text-ink`}>
            Spending is going up. <span className={Grey}>Proof isn&apos;t.</span>
          </p>
        </Rise>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Rise className="border-t-[3px] border-ink pt-6">
            <p className="display text-[clamp(5rem,11vw,9.5rem)] text-ink">
              <CountUp to={60} suffix="%" delay={0.6} />
            </p>
            <p className={`${Sub} mt-3 text-ink`}>plan to spend more on AI</p>
          </Rise>
          <Rise className={`border-t-[3px] border-[#c7c7cc] pt-6`}>
            <p className={`display text-[clamp(5rem,11vw,9.5rem)] ${Grey}`}>
              <CountUp to={37} suffix="%" delay={0.9} />
            </p>
            <p className={`${Sub} mt-3 text-ink`}>see it in company-wide profit</p>
          </Rise>
        </div>
        <Rise>
          <p className="mt-10 text-[1.5rem] text-muted">Source: McKinsey, The State of AI, 2026 · survey respondents</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "We've already seen what happens when the savings on paper don't match reality. Klarna froze hiring and leaned on an AI assistant for customer service. It said the assistant did the work of 700 agents. Then its CEO admitted the focus on cost had lowered quality, and Klarna started hiring people again. Expected savings don't tell the whole story.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-muted`}>What happened at Klarna</p>
        </Rise>
        <div className="mt-8 space-y-6">
          {[
            ["2023", "Froze hiring. Bet on AI for customer service."],
            ["2024", "Said its AI assistant did the work of 700 agents."],
            ["2025", "Quality slipped. Started hiring people again."],
          ].map(([year, text], i) => (
            <Rise key={year} className="grid grid-cols-[auto_1fr] items-baseline gap-8">
              <span className={`num display text-[clamp(2rem,3.6vw,3.25rem)] ${i === 2 ? "text-ink" : Grey}`}>{year}</span>
              <span className={`display text-[clamp(2rem,3.6vw,3.25rem)] ${i === 2 ? "text-ink" : Grey}`}>{text}</span>
            </Rise>
          ))}
        </div>
        <Rise>
          <p className={`${H2} mt-12 text-ink`}>Expected savings don&apos;t tell the whole story.</p>
        </Rise>
        <Rise>
          <p className="mt-6 text-[1.5rem] text-muted">Source: Entrepreneur, &ldquo;Klarna CEO reverses course by hiring more humans, not AI&rdquo;</p>
        </Rise>
      </>
    ),
  },
  {
    theme: "light",
    notes:
      "Let's take the example of a fictional company: Tallwood Group. 9 people across 7 teams, paying for 19 AI tools. Rachel is their CFO.",
    body: (
      <>
        <Rise>
          <p className={`${Sub} text-muted`}>Let&apos;s take a fictional company.</p>
        </Rise>
        <Rise>
          <p className={`${Mega} mt-4 text-ink`}>Tallwood Group</p>
        </Rise>
        <div className="mt-12 flex flex-wrap gap-x-14 gap-y-6">
          {[
            ["9", "people"],
            ["7", "teams"],
            ["19", "paid AI tools"],
          ].map(([n, label]) => (
            <Rise key={label}>
              <p className="num display text-[clamp(3rem,6vw,5.5rem)] text-ink">{n}</p>
              <p className={`${Sub} text-muted`}>{label}</p>
            </Rise>
          ))}
        </div>
      </>
    ),
  },
  {
    theme: "dark",
    notes:
      "Last month, Tallwood spent $11,815 on AI. Rachel knows that number because it's on the bill. What she doesn't know is who used it, and whether it was worth it.",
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
    theme: "light",
    notes:
      "So where does the data come from? Three places. One: IT installs the Payback app on work laptops, the same way they install any company software. It notes which AI tool is open, and for how long. Two: the AI providers already report each person's usage and cost to the company's admin account. OpenAI, Anthropic and Microsoft all do this, and Payback reads those reports with a read-only key. Three: work tools like GitHub and the help desk show results, like code shipped and tickets closed.",
    body: (
      <>
        <Rise>
          <p className={`${H2} text-ink`}>Where the data comes from</p>
        </Rise>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            ["On work laptops", "IT installs the Payback app. It notes which AI tool is open, and for how long."],
            ["From AI accounts", "OpenAI, Anthropic and Microsoft report each person's usage and cost to the company admin."],
            ["From work tools", "GitHub and the help desk show results, like code shipped and tickets closed."],
          ].map(([t, d], i) => (
            <Rise key={t} className="rounded-[32px] bg-fill p-8">
              <span className="num flex h-14 w-14 items-center justify-center rounded-full bg-ink text-[1.5rem] font-bold text-white">
                {i + 1}
              </span>
              <p className="heading mt-6 text-[clamp(2rem,2.8vw,2.5rem)] text-ink">{t}</p>
              <p className="mt-3 text-[1.625rem] leading-snug text-muted">{d}</p>
            </Rise>
          ))}
        </div>
      </>
    ),
  },
  {
    theme: "dark",
    notes:
      "The first question is always: are you reading what people type? No. Here's exactly how the laptop app works. On company-issued laptops, IT installs the Payback agent through their device management, Jamf on Mac or Intune on Windows, plus a browser extension pushed by policy. It reads the name of the app in front, using the operating system's standard foreground-app call. From the browser it reads only the domain of the active tab, like claude.ai, never the page. It counts active minutes and pauses when the laptop is idle. Once a day it sends a summary: person, tool, date, minutes, over TLS. What it can't do: it has no screen-recording or accessibility permission, so it can't see the screen or keystrokes. The extension injects no scripts, so it can't read pages. And there's no proxy and no root certificate, so traffic to the AI provider stays end-to-end encrypted. We couldn't read a prompt even if we wanted to.",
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
      "Here's exactly what Payback receives. One row per person, per tool, per day: Tom, Codex, 10 September, 5 hours 12 minutes, $87.40. That's it. What it never receives is what Tom typed. The AI that writes the summaries only ever sees rows like this one. Code does the maths; the AI writes the words.",
    body: (
      <>
        <Rise>
          <p className={`${H2} text-ink`}>What Payback actually sees</p>
        </Rise>
        <Rise className="mt-10 rounded-[32px] border-[3px] border-ink p-8">
          <p className="text-[1.5rem] font-bold text-ink">✓ One row per person, per tool, per day</p>
          <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-[1.7fr_1fr_1fr_1.3fr_1fr]">
            {[
              ["Person", "Tom Gallagher"],
              ["Tool", "Codex"],
              ["Day", "10 Sep"],
              ["Active", "5 h 12 min"],
              ["Cost", "$87.40"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[1.5rem] text-muted">{k}</p>
                <p className="num text-[clamp(1.75rem,2.6vw,2.5rem)] font-bold text-ink">{v}</p>
              </div>
            ))}
          </div>
        </Rise>
        <Rise className="mt-5 rounded-[32px] bg-fill p-8">
          <p className="text-[1.5rem] font-bold text-muted">✕ Never collected</p>
          <p className={`mt-3 text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold ${Grey} line-through decoration-[3px]`}>
            &ldquo;Refactor the payments service so refunds…&rdquo;
          </p>
        </Rise>
        <Rise>
          <p className={`${Sub} mt-8 text-ink`}>The AI analyst only sees rows like this. Code does the maths.</p>
        </Rise>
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
