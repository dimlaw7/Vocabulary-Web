"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pickExercise } from "../../lib/exercises";
import { addReview } from "../../lib/reviews";
import { calculateNextReview } from "../../lib/scheduling";
import { DEFAULT_SETTINGS, getSettings } from "../../lib/settings";
import {
  addUserSentence,
  getStudyQueue,
  getWords,
  updateWordAfterReview,
} from "../../lib/words";
import ChoiceExercise from "../components/study/ChoiceExercise";
import SentenceExercise from "../components/study/SentenceExercise";
import TypedExercise from "../components/study/TypedExercise";

const RELEARN_GAP = 3; // cards before a missed word comes back
const MAX_RELEARN_ATTEMPTS = 3;

function StudyHeader({ right }) {
  return (
    <header className="mx-auto flex h-20 max-w-5xl items-center justify-between">
      <Link
        href="/"
        className="text-lg font-bold tracking-tight text-[#172554]"
      >
        Vocabulary
      </Link>
      {right}
    </header>
  );
}

const dashboardLink = (
  <Link
    href="/"
    className="text-sm font-medium text-slate-500 hover:text-[#2563EB]"
  >
    Dashboard
  </Link>
);

export default function StudyPage() {
  const [word, setWord] = useState(null);
  const [exercise, setExercise] = useState(null);
  const [isRelearn, setIsRelearn] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [reviewedCount, setReviewedCount] = useState(0);

  const queueRef = useRef([]); // [{ word, relearn, attempts }]
  const allWordsRef = useRef([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    startSession();
  }, []);

  async function startSession() {
    try {
      setLoading(true);

      const [queue, allWords, loadedSettings] = await Promise.all([
        getStudyQueue(),
        getWords(),
        getSettings(),
      ]);

      setSettings(loadedSettings);

      allWordsRef.current = allWords;
      queueRef.current = queue.map((item) => ({
        word: item,
        relearn: false,
        attempts: 0,
      }));

      setSessionTotal(queue.length);
      showNext();
    } catch (error) {
      console.error("Failed to start session:", error);
    } finally {
      setLoading(false);
    }
  }

  function showNext() {
    const item = queueRef.current.shift();

    if (!item) {
      setWord(null);
      setExercise(null);
      setOutcome(null);
      return;
    }

    setWord(item.word);
    setIsRelearn(item.relearn);
    setAttempts(item.attempts);
    setExercise(pickExercise(item.word, allWordsRef.current));
    setOutcome(null);
    startedAt.current = Date.now();
  }

  // Put a missed word back a few cards later
  function requeue(missedWord, nextAttempts) {
    const position = Math.min(RELEARN_GAP, queueRef.current.length);

    queueRef.current.splice(position, 0, {
      word: missedWord,
      relearn: true,
      attempts: nextAttempts,
    });
  }

  async function handleComplete({
    grade,
    hintsUsed,
    retried,
    sentence,
    saveSentence,
  }) {
    const correct =
      grade === "correct" || grade === "typo" || grade === "partial";

    const typoNote =
      grade === "typo" ? `Watch the spelling: ${exercise.target}` : null;

    // Relearning pass: practice only. The schedule was already set when the
    // word was missed, so nothing is saved here.
    if (isRelearn) {
      if (!correct && attempts + 1 < MAX_RELEARN_ATTEMPTS) {
        requeue(word, attempts + 1);
      }

      setOutcome({
        result: correct ? "recalled" : "forgot",
        exerciseType: exercise.type,
        relearn: true,
        userSentence: null,
        typoNote,
      });
      return;
    }

    let reviewResult;
    if (!correct) {
      reviewResult = "forgot";
    } else if (
      exercise.type === "choice" ||
      grade === "partial" ||
      hintsUsed > 0 ||
      retried
    ) {
      reviewResult = "hint";
    } else {
      reviewResult = "recalled";
    }

    const responseTimeMs = Date.now() - startedAt.current;

    try {
      await addReview({
        wordId: word.id,
        result: reviewResult,
        hintsUsed,
        responseTimeMs,
        exerciseType: exercise.type,
      });

      const nextState = calculateNextReview({
        repetitions: word.repetitions,
        interval: word.interval,
        easeFactor: word.ease_factor,
        result: reviewResult,
        dayStartHour: settings.dayStartHour,
      });

      await updateWordAfterReview(word.id, nextState);

      if (exercise.type === "sentence" && saveSentence && sentence) {
        await addUserSentence(word.id, sentence);
      }

      const updatedWord = {
        ...word,
        repetitions: nextState.repetitions,
        interval: nextState.interval,
        ease_factor: nextState.easeFactor,
        next_review_at: nextState.nextReviewAt,
        last_reviewed_at: new Date().toISOString(),
      };

      setWord(updatedWord);

      if (reviewResult === "forgot") {
        requeue(updatedWord, 0);
      }

      setOutcome({
        result: reviewResult,
        exerciseType: exercise.type,
        relearn: false,
        userSentence: exercise.type === "sentence" ? sentence : null,
        typoNote,
      });
      setReviewedCount((current) => current + 1);
    } catch (error) {
      console.error("Failed to save review:", error);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#2563EB]" />
          <p className="mt-4 text-sm text-slate-500">
            Preparing your review...
          </p>
        </div>
      </main>
    );
  }

  if (!word) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] px-6">
        <StudyHeader right={dashboardLink} />

        <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl items-center justify-center">
          <div className="w-full rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-500">
              ✓
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#172554]">
              You&apos;re all caught up!
            </h1>

            <p className="mt-3 font-medium text-emerald-600">
              You reviewed {reviewedCount}{" "}
              {reviewedCount === 1 ? "word" : "words"} this session.
            </p>

            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
              There are no words due for review right now. Come back later and
              keep building your recall.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Back to dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (outcome) {
    const wasCorrect =
      outcome.result === "recalled" || outcome.result === "hint";

    let label = "Keep practicing";

    if (outcome.relearn) {
      label = wasCorrect ? "Back on track" : "Still tricky";
    } else if (outcome.exerciseType === "sentence") {
      if (outcome.result === "recalled") label = "Well used";
      else if (outcome.result === "hint") label = "Almost there";
    } else if (outcome.result === "recalled") {
      label = "Perfect recall";
    } else if (outcome.result === "hint") {
      label =
        outcome.exerciseType === "choice"
          ? "Correct"
          : "Correct with a little help";
    }

    return (
      <main className="min-h-screen bg-[#F8FAFC] px-6">
        <StudyHeader right={dashboardLink} />

        <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl items-center justify-center py-10">
          <div className="w-full rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm md:p-12">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-2xl ${
                wasCorrect
                  ? "bg-emerald-50 text-emerald-500"
                  : "bg-amber-50 text-amber-500"
              }`}
            >
              {wasCorrect ? "✓" : "!"}
            </div>

            <p
              className={`mt-6 text-sm font-semibold ${
                wasCorrect ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              {label}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#172554]">
              {word.word}
            </h1>

            {word.part_of_speech && (
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                {word.part_of_speech}
              </span>
            )}

            {outcome.typoNote && (
              <p className="mt-3 text-sm font-medium text-amber-600">
                {outcome.typoNote}
              </p>
            )}

            <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-slate-600">
              {word.definition}
            </p>

            {outcome.userSentence && (
              <div className="mt-7 rounded-2xl bg-blue-50 p-5 text-left">
                <p className="text-xs font-semibold tracking-wider text-blue-500 uppercase">
                  Your sentence
                </p>
                <p className="mt-2 leading-7 text-[#172554]">
                  {outcome.userSentence}
                </p>
              </div>
            )}

            {word.example && (
              <div className="mt-7 rounded-2xl bg-slate-50 p-5 text-left">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Example
                </p>
                <p className="mt-2 leading-7 text-slate-600 italic">
                  &ldquo;{word.example}&rdquo;
                </p>
              </div>
            )}

            {word.next_review_at && (
              <p className="mt-6 text-sm text-slate-400">
                Next review{" "}
                <span className="font-medium text-slate-600">
                  {new Date(word.next_review_at).toLocaleDateString()}
                </span>
              </p>
            )}

            <button
              onClick={showNext}
              className="mt-8 w-full rounded-xl bg-[#2563EB] px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue
            </button>
          </div>
        </div>
      </main>
    );
  }

  const exerciseKey = `${word.id}-${reviewedCount}-${attempts}-${isRelearn}`;

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6">
      <StudyHeader
        right={
          <div className="flex items-center gap-5">
            <span className="hidden text-sm text-slate-400 sm:block">
              Active recall
            </span>
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 hover:text-[#2563EB]"
            >
              Exit
            </Link>
          </div>
        }
      />

      <div className="mx-auto max-w-2xl pt-8 pb-16">
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Practice</span>
            <span>
              {Math.min(reviewedCount, sessionTotal)} of {sessionTotal} reviewed
            </span>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#2563EB]"
              style={{
                width: `${
                  sessionTotal > 0
                    ? (Math.min(reviewedCount, sessionTotal) / sessionTotal) *
                      100
                    : 0
                }%`,
              }}
            />
          </div>
        </div>

        {isRelearn && (
          <p className="mb-3 text-center text-xs font-semibold text-amber-600">
            Second look: you missed this one earlier
          </p>
        )}

        {exercise.type === "choice" ? (
          <ChoiceExercise
            key={exerciseKey}
            exercise={exercise}
            word={word}
            onComplete={handleComplete}
          />
        ) : exercise.type === "sentence" ? (
          <SentenceExercise
            key={exerciseKey}
            exercise={exercise}
            word={word}
            onComplete={handleComplete}
          />
        ) : (
          <TypedExercise
            key={exerciseKey}
            exercise={exercise}
            strictness={settings.typoStrictness}
            onComplete={handleComplete}
          />
        )}

        {exercise.type !== "choice" && exercise.type !== "sentence" && (
          <p className="mt-5 text-center text-xs text-slate-400">
            Press Enter to check your answer
          </p>
        )}
      </div>
    </main>
  );
}
