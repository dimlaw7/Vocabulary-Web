import Link from "next/link";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const metadata = {
  title: { absolute: `${site.name}: ${site.tagline}` },
  description: site.description,
  alternates: { canonical: "/" },
};

const steps = [
  {
    title: "Save words that matter to you",
    text: "Add a word with its meaning, part of speech, related forms, pronunciation and an example. Learn English, Yoruba, Igbo, Hausa, French, Spanish or anything else.",
  },
  {
    title: "Practice at the right level",
    text: "New words start as multiple choice. As you improve, they become fill-in-the-blank, typed recall, word-form drills and sentences you write yourself.",
  },
  {
    title: "Review right before you forget",
    text: "Spaced repetition schedules each word further out every time you get it right, and brings missed words back within the same session.",
  },
  {
    title: "See what is sticking",
    text: "Track your streak, how many words are new, learning, familiar or mastered, and which words keep tripping you up.",
  },
];

const features = [
  {
    title: "Knows grammar, not just spelling",
    text: "Answer with the noun when the card wants the adjective, and you get a gentle retry instead of an unfair miss.",
  },
  {
    title: "Your sentences become your practice",
    text: "Sentences you write and rate well come back later as fill-in-the-blank cards, so you practice with your own language.",
  },
  {
    title: "Typos handled sensibly",
    text: "Choose how forgiving spelling checks should be, from strict to lenient.",
  },
  {
    title: "Private by design",
    text: "No account needed. Your words are stored in your own browser and are not uploaded to our servers.",
  },
  {
    title: "Paced to avoid burnout",
    text: "Set a daily limit for new words and a daily goal, and choose when your study day starts.",
  },
  {
    title: "Free to use",
    text: "The app is free. Ads, if any, appear only on our guides, never inside your study sessions.",
  },
];

const faqs = [
  {
    q: "Is LexiMind really free?",
    a: "Yes. You can use the app without paying or creating an account.",
  },
  {
    q: "Where are my words stored?",
    a: "On your own device, in your browser. We do not receive them. The trade-off is that clearing your browser's site data for this site also clears your words, so avoid that or keep a separate copy of important lists.",
  },
  {
    q: "What is spaced repetition?",
    a: "A study method that schedules each review a little later every time you remember a word, and sooner when you forget. It aims to refresh memories just as they start to fade.",
  },
  {
    q: "Which languages can I learn?",
    a: "Any. The word, definition and example fields accept any text. English, Yoruba, Igbo, Hausa, French and Spanish are listed for convenience, with an Other option.",
  },
];

export default function LandingPage() {
  const latest = guides.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="from-brand-50 bg-gradient-to-b to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="bg-accent-100 text-accent-700 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
              Free · No account needed
            </p>
            <h1 className="text-ink mt-5 text-4xl leading-tight font-bold tracking-tight md:text-6xl">
              Don&apos;t just recognize words. Use them.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              {site.name} is a spaced-repetition vocabulary app that moves words
              from &ldquo;I know it when I see it&rdquo; to &ldquo;I can say it
              and write it,&rdquo; with recall practice, word-form drills and
              sentences of your own.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="bg-brand-600 hover:bg-brand-700 rounded-full px-7 py-3.5 font-semibold text-white transition"
              >
                Start learning free
              </Link>
              <a
                href="#how-it-works"
                className="text-ink hover:border-brand-400 rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold transition"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Static preview of a review card */}
          <div aria-hidden="true" className="mx-auto w-full max-w-md">
            <div className="shadow-brand-900/5 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
              <p className="text-center text-xs font-semibold tracking-wider text-slate-400 uppercase">
                What adjective means
              </p>
              <p className="font-display text-ink mt-4 text-center text-2xl font-semibold">
                &ldquo;hardworking and careful in your work&rdquo;
              </p>
              <div className="border-brand-400 text-ink ring-brand-50 mt-6 rounded-xl border bg-white px-4 py-3 text-lg ring-4">
                dilig<span className="text-slate-300">|</span>
              </div>
              <div className="bg-brand-50 text-brand-800 mt-3 rounded-xl px-4 py-3 text-sm">
                Close! That&apos;s a different form. This one needs the
                adjective.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="text-ink text-3xl font-bold tracking-tight">
          Recognizing a word is not the same as knowing it
        </h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Most learners understand far more words than they can actually use.
          Rereading lists builds familiarity; pulling a word out of memory, in
          the right form, builds the ability to use it. {site.name} is designed
          around that difference.
        </p>
        <Link
          href="/guides/active-vs-passive-vocabulary"
          className="text-brand-700 mt-4 inline-block font-semibold hover:underline"
        >
          Read: active vs passive vocabulary →
        </Link>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-ink text-center text-3xl font-bold tracking-tight">
            How it works
          </h2>

          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <span className="bg-brand-600 flex h-9 w-9 items-center justify-center rounded-full font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-ink mt-4 text-lg font-bold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-ink text-center text-3xl font-bold tracking-tight">
          Built for real recall
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-ink text-lg font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <h2 className="text-ink text-3xl font-bold tracking-tight">
              From the guides
            </h2>
            <Link
              href="/guides"
              className="text-brand-700 text-sm font-semibold hover:underline"
            >
              All guides →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="hover:border-brand-300 rounded-2xl border border-slate-200 p-6 transition"
              >
                <p className="text-brand-700 text-xs font-semibold tracking-wider uppercase">
                  {guide.minutes} min read
                </p>
                <h3 className="text-ink mt-2 font-bold">{guide.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-ink text-center text-3xl font-bold tracking-tight">
          Questions
        </h2>

        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.q} className="group p-5">
              <summary className="text-ink cursor-pointer list-none font-semibold">
                {faq.q}
              </summary>
              <p className="mt-3 leading-7 text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-800 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Ready to make your words stick?
        </h2>
        <Link
          href="/dashboard"
          className="bg-accent-400 text-ink hover:bg-accent-500 mt-6 inline-block rounded-full px-8 py-3.5 font-semibold transition"
        >
          Start learning free
        </Link>
      </section>
    </main>
  );
}
