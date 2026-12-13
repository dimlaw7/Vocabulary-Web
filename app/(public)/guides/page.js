import Link from "next/link";
import { guides } from "@/lib/guides";

export const metadata = {
  title: "Vocabulary learning guides",
  description:
    "Practical, research-informed guides on learning vocabulary you can actually use: spaced repetition, active recall, word forms and more.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-ink text-4xl font-bold tracking-tight">
        Vocabulary learning guides
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Practical guides on learning words you can use in real speaking and
        writing, not just recognize on a page.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group hover:border-brand-300 rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-sm"
          >
            <p className="text-brand-700 text-xs font-semibold tracking-wider uppercase">
              {guide.minutes} min read
            </p>
            <h2 className="text-ink group-hover:text-brand-700 mt-2 text-xl font-bold">
              {guide.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {guide.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
