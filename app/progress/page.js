"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProgressData } from "../../lib/progress";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";

const STAGE_STYLES = {
  new: { label: "New", bar: "bg-slate-300" },
  learning: { label: "Learning", bar: "bg-amber-400" },
  familiar: { label: "Familiar", bar: "bg-blue-400" },
  mastered: { label: "Mastered", bar: "bg-emerald-500" },
};

const TYPE_LABELS = {
  choice: "Multiple choice",
  cloze: "Fill in the blank",
  recall: "Typed recall",
  family: "Word forms",
  sentence: "Use it in a sentence",
};

function Panel({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
      <h3 className="font-bold">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      )}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function ProgressPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setData(await getProgressData());
      } catch (error) {
        console.error("Failed to load progress:", error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <p className="text-sm text-slate-500">Loading progress...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <p className="text-sm text-red-500">Unable to load progress.</p>
      </main>
    );
  }

  const maxDaily = Math.max(...data.last14.map((day) => day.count), 1);
  const typeRows = Object.entries(data.byType).sort(
    (a, b) => b[1].total - a[1].total,
  );

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#172554]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1">
          <Header title="Progress" subtitle="How your vocabulary is growing" />

          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
            {data.totalReviews === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
                <p className="text-sm text-slate-500">
                  Your progress will show up here after your first review.
                </p>
                <Link
                  href="/study"
                  className="mt-3 inline-block text-sm font-semibold text-[#2563EB]"
                >
                  Start practicing →
                </Link>
              </div>
            ) : (
              <>
                {/* Streak and goal */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    label="Current streak"
                    value={`${data.currentStreak} ${
                      data.currentStreak === 1 ? "day" : "days"
                    }`}
                    detail="Days in a row with a review"
                  />
                  <StatCard
                    label="Best streak"
                    value={`${data.bestStreak} ${
                      data.bestStreak === 1 ? "day" : "days"
                    }`}
                    detail="Your longest run so far"
                  />
                  <StatCard
                    label="Today"
                    value={`${data.todayCount} / ${data.dailyGoal}`}
                    detail={
                      data.todayCount >= data.dailyGoal
                        ? "Daily goal reached"
                        : "Reviews toward today's goal"
                    }
                  />
                  <StatCard
                    label="Total reviews"
                    value={data.totalReviews}
                    detail="Across all words"
                  />
                </section>

                <div className="mt-8 grid gap-6 xl:grid-cols-2">
                  {/* Last 14 days */}
                  <Panel
                    title="Last 14 days"
                    description="Reviews completed each day"
                  >
                    <div className="flex h-36 items-end gap-1.5">
                      {data.last14.map((day) => (
                        <div
                          key={day.key}
                          className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                          title={`${day.key}: ${day.count} reviews`}
                        >
                          <span className="text-[10px] text-slate-400">
                            {day.count > 0 ? day.count : ""}
                          </span>
                          <div
                            className={`w-full rounded-t-md ${
                              day.count >= data.dailyGoal
                                ? "bg-emerald-500"
                                : day.count > 0
                                  ? "bg-[#2563EB]"
                                  : "bg-slate-200"
                            }`}
                            style={{
                              height: `${
                                day.count > 0
                                  ? Math.max((day.count / maxDaily) * 100, 6)
                                  : 3
                              }%`,
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-2 flex gap-1.5">
                      {data.last14.map((day) => (
                        <span
                          key={day.key}
                          className="flex-1 text-center text-[10px] text-slate-400"
                        >
                          {day.label.slice(0, 1)}
                        </span>
                      ))}
                    </div>
                  </Panel>

                  {/* Words by stage */}
                  <Panel
                    title="Words by stage"
                    description="Based on how far apart your reviews are"
                  >
                    <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
                      {Object.entries(STAGE_STYLES).map(([stage, style]) => {
                        const count = data.stages[stage];
                        if (count === 0) return null;

                        return (
                          <div
                            key={stage}
                            className={style.bar}
                            style={{
                              width: `${(count / data.totalWords) * 100}%`,
                            }}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {Object.entries(STAGE_STYLES).map(([stage, style]) => (
                        <div key={stage} className="flex items-center gap-3">
                          <span
                            className={`h-3 w-3 rounded-full ${style.bar}`}
                          />
                          <span className="text-sm text-slate-600">
                            {style.label}
                          </span>
                          <span className="ml-auto text-sm font-semibold">
                            {data.stages[stage]}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                      Mastered means a word is now reviewed 3 weeks or more
                      apart.
                    </p>
                  </Panel>

                  {/* Recall by exercise type */}
                  <Panel
                    title="Recall by exercise"
                    description="How often you answer correctly in each format"
                  >
                    <div className="space-y-4">
                      {typeRows.map(([type, stats]) => {
                        const rate = Math.round(
                          (stats.passed / stats.total) * 100,
                        );

                        return (
                          <div key={type}>
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium">
                                {TYPE_LABELS[type] || type}
                              </span>
                              <span className="text-slate-500">
                                {rate}%{" "}
                                <span className="text-xs text-slate-400">
                                  ({stats.total}{" "}
                                  {stats.total === 1 ? "review" : "reviews"})
                                </span>
                              </span>
                            </div>

                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-[#2563EB]"
                                style={{ width: `${rate}%` }}
                              />
                            </div>

                            {stats.total < 5 && (
                              <p className="mt-1 text-xs text-slate-400">
                                Too few reviews to trust this number yet.
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </Panel>

                  {/* Trickiest words */}
                  <Panel
                    title="Trickiest words"
                    description="The words you miss most often"
                  >
                    {data.trickiest.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No missed words yet. Nice.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#E2E8F0]">
                        {data.trickiest.map(({ word, misses }) => (
                          <div
                            key={word.id}
                            className="flex items-center justify-between py-3"
                          >
                            <div>
                              <p className="font-semibold">{word.word}</p>
                              <p className="mt-0.5 text-xs text-slate-500">
                                Missed {misses}{" "}
                                {misses === 1 ? "time" : "times"}
                              </p>
                            </div>

                            <Link
                              href={`/edit-word/${word.id}`}
                              className="text-sm font-semibold text-[#2563EB]"
                            >
                              Improve it →
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="mt-4 text-xs text-slate-400">
                      Tip: a vivid example sentence makes a stubborn word easier
                      to remember.
                    </p>
                  </Panel>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
