"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStreak } from "@/lib/progress";
import Logo from "../Logo";
import { FlameIcon } from "../Icons";

export default function SessionSummary({ log }) {
  const [streak, setStreak] = useState(null);

  useEffect(() => {
    let active = true;

    getStreak()
      .then((value) => {
        if (active) setStreak(value);
      })
      .catch((error) => console.error("Failed to load streak:", error));

    return () => {
      active = false;
    };
  }, []);

  const total = log.length;
  const passed = log.filter((item) => item.result !== "forgot").length;
  const perfect = log.filter((item) => item.result === "recalled").length;
  const missed = log.filter((item) => item.result === "forgot");
  const accuracy = total > 0 ? Math.round((passed / total) * 100) : 0;

  const headline =
    total === 0
      ? "You're all caught up!"
      : accuracy >= 90
        ? "Excellent session!"
        : accuracy >= 70
          ? "Solid work!"
          : "Every miss is progress";

  return (
    <main className="min-h-screen bg-slate-50 px-4">
      <header className="mx-auto flex h-20 max-w-5xl items-center justify-between">
        <Logo href="/dashboard" />
        <Link
          href="/dashboard"
          className="hover:text-brand-700 text-sm font-medium text-slate-500"
        >
          Dashboard
        </Link>
      </header>

      <div className="mx-auto flex max-w-2xl justify-center pb-16">
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm md:p-12">
          <div className="animate-pop bg-brand-100 text-brand-700 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-3xl">
            ✓
          </div>

          <h1 className="text-ink mt-6 text-3xl font-bold tracking-tight">
            {headline}
          </h1>

          {total === 0 ? (
            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
              Nothing is due for review right now. Add new words, or come back
              later to keep building your recall.
            </p>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-ink text-3xl font-bold">{total}</p>
                  <p className="mt-1 text-xs text-slate-500">Reviewed</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-ink text-3xl font-bold">{accuracy}%</p>
                  <p className="mt-1 text-xs text-slate-500">Accuracy</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-ink text-3xl font-bold">{perfect}</p>
                  <p className="mt-1 text-xs text-slate-500">Perfect recalls</p>
                </div>
              </div>

              {streak && streak.currentStreak > 0 && (
                <p className="bg-accent-100 text-accent-700 mx-auto mt-6 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
                  <FlameIcon className="h-4 w-4" />
                  {streak.currentStreak}-day streak
                </p>
              )}

              {missed.length > 0 && (
                <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-left">
                  <p className="text-ink text-sm font-semibold">
                    Words to revisit
                  </p>
                  <ul className="mt-3 space-y-2">
                    {missed.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-ink font-medium">
                          {item.word}
                        </span>
                        <Link
                          href={`/edit-word/${item.id}`}
                          className="text-brand-700 font-semibold hover:underline"
                        >
                          Improve it
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className="bg-brand-600 hover:bg-brand-700 rounded-full px-7 py-3 font-semibold text-white transition"
            >
              Back to dashboard
            </Link>
            <Link
              href="/add-word"
              className="text-ink hover:border-brand-400 rounded-full border border-slate-300 px-7 py-3 font-semibold transition"
            >
              Add more words
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
