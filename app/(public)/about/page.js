import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `Why ${site.name} exists and how it helps you learn vocabulary you can use.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-ink text-4xl font-bold tracking-tight">
        About {site.name}
      </h1>

      <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
        <p>
          {site.name} exists because recognizing a word and being able to use it
          are two different skills, and most study tools only train the first.
          We built a vocabulary trainer around the second: recalling a word from
          its meaning, choosing the right form, and putting it into your own
          sentences.
        </p>

        <h2 className="text-ink pt-4 text-2xl font-bold">How it works</h2>
        <p>
          The app combines spaced repetition, which schedules reviews just as a
          memory starts to fade, with exercises that get harder as a word
          becomes familiar: multiple choice, fill-in-the-blank, typed recall,
          word-form drills and sentence writing. It also understands that
          &ldquo;diligent&rdquo; and &ldquo;diligence&rdquo; are different parts
          of speech, a distinction many learners trip over.
        </p>

        <h2 className="text-ink pt-4 text-2xl font-bold">Who is behind it</h2>
        <p>
          {/* TODO: replace with 2 to 4 honest sentences about you: who you are,
              why you built this, your experience with language learning. */}
          {site.name} is built and maintained by {site.owner}.
        </p>

        <h2 className="text-ink pt-4 text-2xl font-bold">Privacy first</h2>
        <p>
          You do not need an account, and the words you add stay in your own
          browser. Read the details in our{" "}
          <Link
            href="/privacy"
            className="text-brand-700 font-medium underline"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <p>
          Questions or ideas? We would like to hear them on our{" "}
          <Link
            href="/contact"
            className="text-brand-700 font-medium underline"
          >
            contact page
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
