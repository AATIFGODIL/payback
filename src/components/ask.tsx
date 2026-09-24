"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { suggestedQuestions } from "@/lib/ask";
import { people } from "@/lib/data";

type Source = "ai" | "example";

export default function AskPayback({ team }: { team?: string }) {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState("");
  const [source, setSource] = useState<Source>("ai");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || loading) return;
    setQuestion(text);
    setAsked(text);
    setAnswer("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, team }),
      });
      setSource((res.headers.get("x-source") as Source) ?? "ai");
      if (!res.body) throw new Error("No answer");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let soFar = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        soFar += decoder.decode(value, { stream: true });
        setAnswer(soFar);
      }
    } catch {
      setAnswer("Something went wrong. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  const lines = answer.split("\n").filter((l) => l.trim());
  const mentioned = answer ? people.filter((p) => answer.includes(p.name)) : [];

  return (
    <section className="mt-5 rounded-[24px] border-2 border-accent bg-card p-7 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="heading text-[1.5rem] text-ink">Ask Payback</h2>
        <p className="text-[1.125rem] text-muted">Answers use this month&apos;s tracking data</p>
      </div>

      <form
        className="mt-6 flex flex-col gap-3 md:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
      >
        <input
          ref={inputRef}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about your team's AI spend"
          aria-label="Ask a question"
          className="min-h-16 flex-1 rounded-full border-2 border-line bg-card px-7 text-[1.375rem] text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <button type="submit" className="btn" disabled={loading || !question.trim()}>
          {loading ? "Thinking…" : "Ask"}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            disabled={loading}
            className={`pressable rounded-full px-5 py-2.5 text-left text-[1.125rem] font-semibold ${
              asked === q ? "bg-accent text-white" : "bg-accent-soft text-accent hover:bg-[#dbe9fb]"
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      {asked && (
        <div className="mt-7 border-t border-line pt-7" aria-live="polite">
          <p className="text-[1.25rem] font-semibold text-muted">{asked}</p>

          {!answer && loading ? (
            <div className="mt-4 space-y-3" aria-hidden>
              <div className="skeleton h-7 w-[80%]" />
              <div className="skeleton h-7 w-[65%]" />
              <div className="skeleton h-7 w-[72%]" />
            </div>
          ) : (
            <div className="mt-3 space-y-2 text-[1.375rem] leading-snug text-ink md:text-[1.5rem]">
              {lines.map((line, i) =>
                line.trim().startsWith("- ") ? (
                  <p key={i} className="flex gap-3 pl-1">
                    <span aria-hidden>•</span>
                    <span>{line.trim().slice(2)}</span>
                  </p>
                ) : (
                  <p key={i} className={i === 0 ? "font-semibold" : ""}>
                    {line}
                  </p>
                ),
              )}
            </div>
          )}

          {!loading && mentioned.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {mentioned.map((p) => (
                <Link
                  key={p.id}
                  href={`/people/${p.id}`}
                  className="pressable flex items-center gap-3 rounded-full bg-fill py-2 pl-2 pr-5 text-[1.125rem] font-semibold text-ink hover:bg-hover"
                >
                  <Image src={p.avatar} alt="" width={40} height={40} unoptimized className="h-10 w-10 rounded-full" />
                  {p.name} →
                </Link>
              ))}
            </div>
          )}

          {!loading && answer && (
            <p className="mt-5 text-[1.125rem] text-muted">
              {source === "ai" ? "Written by AI from this month's tracking data" : "Example answer from this month's tracking data"}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
