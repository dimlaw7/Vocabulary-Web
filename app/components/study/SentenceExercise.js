"use client";

import { useState } from "react";
import { checkSentence } from "@/lib/sentences";

export default function SentenceExercise({ exercise, word, onComplete }) {
  const [sentence, setSentence] = useState("");
  const [phase, setPhase] = useState("write"); // "write" | "review"
  const [feedback, setFeedback] = useState(null);
  const [warned, setWarned] = useState(false);
  const [checks, setChecks] = useState([false, false, false]);

  const pos = word.part_of_speech;

  const checklist = [
    pos ? `I used it correctly (${pos})` : "I used it with the right meaning",
    "The sentence sounds natural",
    "Someone reading it could tell what the word means",
  ];

  function submitSentence() {
    const text = sentence.trim();
    if (!text) return;

    const check = checkSentence(text, word);

    if (check === "too_short") {
      setFeedback(
        "Write a full sentence (at least 5 words) so the word has some context.",
      );
      return;
    }

    if (check === "missing") {
      setFeedback(`Include the word "${word.word}" in your sentence.`);
      return;
    }

    // Different form of the word: warn once, then let them keep it
    if (check === "other_form" && !warned) {
      setWarned(true);
      setFeedback(
        `That's a different form of the word. Try using "${word.word}" itself${
          pos ? ` (${pos})` : ""
        }, or submit again to keep your sentence.`,
      );
      return;
    }

    setFeedback(null);
    setPhase("review");
  }

  function toggleCheck(index) {
    setChecks((current) =>
      current.map((value, i) => (i === index ? !value : value)),
    );
  }

  function finish() {
    const score = checks.filter(Boolean).length;

    onComplete({
      grade: score === 3 ? "correct" : score > 0 ? "partial" : "wrong",
      hintsUsed: 0,
      retried: false,
      sentence: sentence.trim(),
      saveSentence: score === 3,
    });
  }

  return (
    <section className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-sm md:p-10">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-xl text-[#2563EB]">
          ✎
        </div>

        <p className="mt-7 text-sm font-semibold tracking-wider text-slate-400 uppercase">
          {exercise.label}
        </p>

        <p className="mt-5 text-4xl font-bold tracking-tight text-[#172554]">
          {word.word}
        </p>

        {exercise.badge && (
          <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
            {exercise.badge}
          </span>
        )}

        <p className="mx-auto mt-4 max-w-md text-slate-500">{exercise.sub}</p>
      </div>

      {phase === "write" ? (
        <div className="mt-8">
          <label
            htmlFor="sentence"
            className="mb-2 block text-sm font-medium text-slate-600"
          >
            Write your own sentence
          </label>

          <textarea
            id="sentence"
            value={sentence}
            onChange={(event) => setSentence(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submitSentence();
              }
            }}
            rows={3}
            autoFocus
            placeholder={`Use "${word.word}" in a sentence about your own life...`}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-4 text-lg text-[#172554] transition outline-none placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50"
          />

          {feedback && (
            <div className="mt-3 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
              {feedback}
            </div>
          )}

          <button
            onClick={submitSentence}
            disabled={!sentence.trim()}
            className="mt-3 w-full rounded-xl bg-[#2563EB] px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            Check my sentence
          </button>
        </div>
      ) : (
        <div className="mt-8">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Your sentence
            </p>
            <p className="mt-2 leading-7 text-[#172554]">{sentence.trim()}</p>
          </div>

          {word.example && (
            <div className="mt-3 rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Example to compare
              </p>
              <p className="mt-2 leading-7 text-slate-600 italic">
                &ldquo;{word.example}&rdquo;
              </p>
            </div>
          )}

          <p className="mt-6 mb-3 text-sm font-medium text-slate-600">
            Be honest: tick what is true
          </p>

          <div className="space-y-2">
            {checklist.map((item, index) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E2E8F0] px-4 py-3 text-[#172554] hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={checks[index]}
                  onChange={() => toggleCheck(index)}
                  className="h-4 w-4 accent-[#2563EB]"
                />
                {item}
              </label>
            ))}
          </div>

          <button
            onClick={finish}
            className="mt-5 w-full rounded-xl bg-[#2563EB] px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Done
          </button>
        </div>
      )}
    </section>
  );
}
