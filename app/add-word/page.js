"use client";

import { useState } from "react";
import Link from "next/link";
import { addWord, getWords } from "@/lib/words";
import AppShell from "../components/AppShell";
import WordForm from "../components/WordForm";

export default function AddWordPage() {
  const [message, setMessage] = useState(null); // { type, text }

  async function handleSubmit(values) {
    const existing = await getWords();

    const duplicate = existing.some(
      (w) => w.word.trim().toLowerCase() === values.word.toLowerCase(),
    );

    if (duplicate) {
      setMessage({
        type: "error",
        text: `"${values.word}" is already in your list.`,
      });
      return false;
    }

    await addWord(values);

    setMessage({
      type: "success",
      text: `Added "${values.word}". Add another, or start practicing.`,
    });
    return true;
  }

  return (
    <AppShell title="Add a word" subtitle="Save something you want to remember">
      <div className="mx-auto max-w-2xl">
        {message && (
          <div
            role="status"
            className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-4 text-sm ${
              message.type === "success"
                ? "bg-brand-50 text-brand-800"
                : "bg-red-50 text-red-700"
            }`}
          >
            <span>{message.text}</span>
            {message.type === "success" && (
              <Link href="/study" className="font-semibold underline">
                Practice now
              </Link>
            )}
          </div>
        )}

        <WordForm
          submitLabel="Add word"
          onSubmit={handleSubmit}
          resetOnSuccess
          autoFocus
        />
      </div>
    </AppShell>
  );
}
