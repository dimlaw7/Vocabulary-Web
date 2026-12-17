"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getDashboardData } from "@/lib/dashboard";
import { addStarterWords } from "@/lib/starter";
import { requestPersistentStorage } from "@/lib/storage";
import AppShell from "../components/AppShell";
import RecentWords from "../components/RecentWords";
import StatCard from "../components/StatCard";
import { FlameIcon } from "../components/Icons";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const result = await getDashboardData();
        if (active) setData(result);
      } catch (error) {
        console.error("Failed to load dashboard:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    requestPersistentStorage();
  }, []);

  async function handleStarter() {
    setAdding(true);

    try {
      await addStarterWords();
      setReloadKey((key) => key + 1);
    } finally {
      setAdding(false);
    }
  }

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-4" aria-busy="true">
          <div className="h-48 animate-pulse rounded-3xl bg-slate-200" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  if (!data) {
    return (
      <AppShell>
        <p className="text-sm text-red-600">Unable to load your dashboard.</p>
      </AppShell>
    );
  }

  // First visit: welcome + starter pack
  if (data.totalWords === 0) {
    return (
      <AppShell>
        <section className="from-brand-700 to-brand-900 rounded-3xl bg-gradient-to-br p-8 text-white md:p-12">
          <p className="text-brand-100 text-sm font-semibold">
            Welcome to LexiMind
          </p>
          <h2 className="mt-2 max-w-xl text-3xl font-bold md:text-4xl">
            Let&apos;s learn your first words
          </h2>
          <p className="text-brand-100 mt-3 max-w-xl">
            Start with a ready-made pack of 10 useful words, or add your own.
            Your first practice session takes about two minutes.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={handleStarter}
              disabled={adding}
              className="bg-accent-400 text-ink hover:bg-accent-500 rounded-full px-7 py-3 font-semibold transition disabled:opacity-60"
            >
              {adding ? "Adding words..." : "Add 10 starter words"}
            </button>

            <Link
              href="/add-word"
              className="rounded-full border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Add my own words
            </Link>
          </div>
        </section>

        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [
              "Add words",
              "Save a word with its meaning, part of speech and an example.",
            ],
            [
              "Practice",
              "Quick exercises that get harder as a word becomes familiar.",
            ],
            [
              "Come back daily",
              "Reviews are scheduled right before you would forget.",
            ],
          ].map(([title, text], index) => (
            <li
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <span className="bg-brand-100 text-brand-800 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold">
                {index + 1}
              </span>
              <p className="text-ink mt-3 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </li>
          ))}
        </ol>
      </AppShell>
    );
  }

  const goalPct = Math.min(
    100,
    Math.round((data.todayCount / data.dailyGoal) * 100),
  );

  const streakMessage =
    data.currentStreak === 0
      ? "Complete a review today to start your streak."
      : data.todayCount > 0
        ? "You've practiced today. Your streak is safe."
        : "Review today to keep your streak going.";

  return (
    <AppShell>
      {data.needsBackup && (
        <div className="border-accent-400/40 bg-accent-50 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4">
          <p className="text-accent-700 text-sm">
            Your words are stored only in this browser. Download a backup so you
            never lose them.
          </p>
          <Link
            href="/settings#backup"
            className="text-accent-700 text-sm font-semibold underline"
          >
            Back up now
          </Link>
        </div>
      )}

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="from-brand-700 to-brand-900 rounded-3xl bg-gradient-to-br p-7 text-white">
          <p className="text-brand-100 text-sm font-semibold">Today</p>

          <h2 className="mt-1 text-3xl font-bold">
            {data.dueWords === 0
              ? "You're all caught up"
              : `${data.dueWords} ${data.dueWords === 1 ? "word" : "words"} ready`}
          </h2>

          <p className="text-brand-100 mt-2 max-w-md">
            {data.dueWords === 0
              ? "Nothing is due right now. Add new words or come back later."
              : "A short session now keeps these words from fading."}
          </p>

          <div className="mt-6">
            <div className="text-brand-100 flex justify-between text-sm">
              <span>Daily goal</span>
              <span>
                {data.todayCount} / {data.dailyGoal}
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="bg-accent-400 h-full rounded-full transition-all"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>

          {data.dueWords > 0 ? (
            <Link
              href="/study"
              className="text-brand-800 hover:bg-brand-50 mt-6 inline-flex rounded-full bg-white px-7 py-3 font-semibold transition"
            >
              Start review
            </Link>
          ) : (
            <Link
              href="/add-word"
              className="text-brand-800 hover:bg-brand-50 mt-6 inline-flex rounded-full bg-white px-7 py-3 font-semibold transition"
            >
              Add new words
            </Link>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7">
          <div className="flex items-center gap-3">
            <span className="bg-accent-100 text-accent-700 flex h-11 w-11 items-center justify-center rounded-2xl">
              <FlameIcon className="h-6 w-6" />
            </span>
            <p className="text-sm font-semibold text-slate-500">Day streak</p>
          </div>

          <p className="font-display text-ink mt-4 text-6xl font-bold">
            {data.currentStreak}
          </p>
          <p className="mt-2 text-sm text-slate-500">{streakMessage}</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Words saved"
          value={data.totalWords}
          detail="In your vocabulary"
        />
        <StatCard
          label="Words learned"
          value={data.learnedWords}
          detail="Reviewed at least once"
        />
        <StatCard
          label="Due for review"
          value={data.dueWords}
          detail="Ready to practice"
        />
        <StatCard
          label="Recall rate"
          value={`${data.recallRate}%`}
          detail="Across your reviews"
        />
      </section>

      <RecentWords data={data} />
    </AppShell>
  );
}
