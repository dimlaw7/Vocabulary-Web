"use client";

import { useState } from "react";

export default function ChoiceExercise({ exercise, word, onComplete }) {
  const [selectedKey, setSelectedKey] = useState(null);

  function pick(option) {
    if (selectedKey) return;

    setSelectedKey(option.key);

    // Brief pause so the user sees which option was right
    setTimeout(() => {
      onComplete({
        grade: option.correct ? "correct" : "wrong",
        hintsUsed: 0,
        retried: false,
      });
    }, 900);
  }

  function optionStyle(option) {
    if (!selectedKey) {
      return "border-slate-200 hover:border-brand-600 hover:bg-brand-50";
    }
    if (option.correct) {
      return "border-emerald-400 bg-emerald-50 text-emerald-800";
    }
    if (option.key === selectedKey) {
      return "border-amber-400 bg-amber-50 text-amber-800";
    }
    return "border-slate-200 opacity-50";
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
      <div className="text-center">
        <div className="bg-brand-50 text-brand-600 mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-xl">
          ?
        </div>

        <p className="mt-7 text-sm font-semibold tracking-wider text-slate-400 uppercase">
          {exercise.label}
        </p>

        <p className="text-ink mt-5 text-4xl font-bold tracking-tight">
          {word.word}
        </p>

        {word.pronunciation && (
          <p className="mt-2 text-sm text-slate-400">{word.pronunciation}</p>
        )}

        {exercise.badge && (
          <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
            {exercise.badge}
          </span>
        )}
      </div>

      <div className="mt-8 space-y-3">
        {exercise.options.map((option) => (
          <button
            key={option.key}
            onClick={() => pick(option)}
            disabled={Boolean(selectedKey)}
            className={`text-ink w-full rounded-xl border px-5 py-4 text-left transition ${optionStyle(option)}`}
          >
            {option.text}
          </button>
        ))}
      </div>
    </section>
  );
}
