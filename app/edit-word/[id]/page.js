"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getWord, updateWord } from "@/lib/words";
import AppShell from "../../components/AppShell";
import WordForm from "../../components/WordForm";

export default function EditWordPage() {
  const params = useParams();
  const router = useRouter();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getWord(Number(params.id));

      if (!data) {
        router.push("/words");
        return;
      }

      setInitial({
        word: data.word,
        definition: data.definition,
        example: data.example || "",
        pronunciation: data.pronunciation || "",
        language: data.language || "English",
        part_of_speech: data.part_of_speech || "",
        forms: data.forms || {},
      });
    }

    load();
  }, [params.id, router]);

  async function handleSubmit(values) {
    await updateWord(Number(params.id), values);
    router.push("/words");
    return false;
  }

  return (
    <AppShell title="Edit word" subtitle="Improve it so it sticks">
      <div className="mx-auto max-w-2xl">
        {initial ? (
          <WordForm
            initial={initial}
            submitLabel="Save changes"
            onSubmit={handleSubmit}
            cancelHref="/words"
          />
        ) : (
          <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
        )}
      </div>
    </AppShell>
  );
}
