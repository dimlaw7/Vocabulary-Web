"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { deleteWord, getWords } from "@/lib/words";
import { stageOf } from "@/lib/progress";
import AppShell from "../components/AppShell";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "learning", label: "Learning" },
  { value: "familiar", label: "Familiar" },
  { value: "mastered", label: "Mastered" },
];

const STAGE_STYLES = {
  new: "bg-slate-100 text-slate-600",
  learning: "bg-accent-100 text-accent-700",
  familiar: "bg-brand-100 text-brand-800",
  mastered: "bg-brand-600 text-white",
};

function formatNextReview(date) {
  if (!date) return "Not reviewed yet";
  return new Date(date).toLocaleDateString();
}

export default function WordsPage() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function load() {
      try {
        setWords(await getWords());
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    return words.filter((word) => {
      if (filter !== "all" && stageOf(word) !== filter) return false;
      if (!q) return true;

      return (
        word.word.toLowerCase().includes(q) ||
        word.definition.toLowerCase().includes(q)
      );
    });
  }, [words, query, filter]);

  async function handleDelete(word) {
    const confirmed = window.confirm(
      `Delete "${word.word}" and its review history?`,
    );
    if (!confirmed) return;

    await deleteWord(word.id);
    setWords((current) => current.filter((w) => w.id !== word.id));
  }

  return (
    <AppShell
      title="My words"
      subtitle={
        loading
          ? "Loading..."
          : `${words.length} ${words.length === 1 ? "word" : "words"} saved`
      }
    >
      {loading ? (
        <div className="space-y-4" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}
        </div>
      ) : words.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-slate-500">
            You haven&apos;t added any words yet.
          </p>
          <Link
            href="/add-word"
            className="text-brand-700 mt-3 inline-block font-semibold hover:underline"
          >
            Add your first word →
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search words or meanings"
              aria-label="Search words"
              className="focus:border-brand-600 focus:ring-brand-50 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-4 sm:max-w-sm"
            />

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by stage"
            >
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setFilter(item.value)}
                  aria-pressed={filter === item.value}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filter === item.value
                      ? "bg-brand-600 text-white"
                      : "hover:ring-brand-300 bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="mt-8 text-center text-slate-500">
              No words match your search.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {visible.map((word) => {
                const stage = stageOf(word);

                return (
                  <article
                    key={word.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="text-ink text-xl font-bold">
                          {word.word}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                          {[word.part_of_speech, word.language]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${STAGE_STYLES[stage]}`}
                      >
                        {stage}
                      </span>
                    </div>

                    <p className="mt-3 text-slate-700">{word.definition}</p>

                    {word.example && (
                      <p className="mt-3 text-sm text-slate-500 italic">
                        &ldquo;{word.example}&rdquo;
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm">
                      <p className="text-slate-500">
                        Next review:{" "}
                        <span className="text-ink font-medium">
                          {formatNextReview(word.next_review_at)}
                        </span>
                      </p>

                      <div className="flex gap-4">
                        <Link
                          href={`/edit-word/${word.id}`}
                          className="text-brand-700 font-semibold hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(word)}
                          className="font-semibold text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </AppShell>
  );
}
