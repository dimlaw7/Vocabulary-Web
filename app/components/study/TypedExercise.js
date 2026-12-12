"use client";

import { useState } from "react";
import { gradeAnswer } from "@/lib/grading";

export default function TypedExercise({ exercise, strictness, onComplete }) {
  const [answer, setAnswer] = useState("");
  const [hintLevel, setHintLevel] = useState(0);
  const [retried, setRetried] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function hintText() {
    const target = exercise.target;

    if (hintLevel === 1) {
      return `Starts with "${target.charAt(0)}"`;
    }

    return target
      .split("")
      .map((character, index) =>
        index === 0 || index === target.length - 1 ? character : "_",
      )
      .join(" ");
  }

  function submit() {
    if (!answer.trim()) return;

    const grade = gradeAnswer(
      answer,
      { word: exercise.target, forms: exercise.forms },
      strictness,
    );

    // Right word family, wrong form: one free retry, nothing saved.
    if (grade === "other_form" && !retried) {
      setRetried(true);
      setFeedback(exercise.retryMessage);
      return;
    }

    onComplete({ grade, hintsUsed: hintLevel, retried });
  }

  return (
    <section className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-sm md:p-10">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-xl text-[#2563EB]">
          ?
        </div>

        <p className="mt-7 text-sm font-semibold tracking-wider text-slate-400 uppercase">
          {exercise.label}
        </p>

        <p className="mt-5 text-2xl leading-relaxed font-semibold tracking-tight text-[#172554] md:text-3xl">
          {exercise.quoted ? (
            <>&ldquo;{exercise.prompt}&rdquo;</>
          ) : (
            exercise.prompt
          )}
        </p>

        {exercise.sub && (
          <p className="mt-3 text-sm text-slate-500">{exercise.sub}</p>
        )}

        {exercise.badge && (
          <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
            {exercise.badge}
          </span>
        )}
      </div>

      <div className="mt-10">
        <label
          htmlFor="answer"
          className="mb-2 block text-sm font-medium text-slate-600"
        >
          Your answer
        </label>

        <input
          id="answer"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") submit();
          }}
          placeholder="Type your answer..."
          autoCapitalize="none"
          autoCorrect="off"
          autoFocus
          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-4 text-lg text-[#172554] transition outline-none placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50"
        />

        {feedback && (
          <div className="mt-3 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
            {feedback}
          </div>
        )}

        <button
          onClick={submit}
          disabled={!answer.trim()}
          className="mt-3 w-full rounded-xl bg-[#2563EB] px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          Check answer
        </button>
      </div>

      <div className="mt-6 text-center">
        {hintLevel > 0 && (
          <div className="mb-4 rounded-2xl bg-amber-50 px-5 py-4">
            <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase">
              Hint
            </p>
            <p className="mt-2 text-lg font-medium tracking-widest text-amber-800">
              {hintText()}
            </p>
          </div>
        )}

        {hintLevel < 2 && (
          <button
            onClick={() => setHintLevel((current) => Math.min(current + 1, 2))}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-[#2563EB]"
          >
            {hintLevel === 0 ? "Give me a hint" : "Give me another hint"}
          </button>
        )}
      </div>
    </section>
  );
}
