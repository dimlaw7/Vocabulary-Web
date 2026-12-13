import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/lib/guides";
import AdUnit from "@/app/components/ads/AdUnit";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { type: "article", publishedTime: guide.date },
  };
}

function ListItem({ item }) {
  if (typeof item === "string") return <li>{item}</li>;

  return (
    <li>
      <strong className="text-ink font-semibold">{item.lead}</strong>{" "}
      {item.text}
    </li>
  );
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const date = new Date(guide.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 2);

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/guides" className="hover:text-brand-700">
          Guides
        </Link>{" "}
        / <span>{guide.title}</span>
      </nav>

      <article>
        <header className="mt-6">
          <h1 className="text-ink text-4xl leading-tight font-bold tracking-tight">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            {date} · {guide.minutes} min read
          </p>
        </header>

        {guide.sections.map((section, index) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-ink text-2xl font-bold tracking-tight">
              {section.heading}
            </h2>

            {section.paragraphs?.map((text) => (
              <p key={text} className="mt-4 text-lg leading-8 text-slate-700">
                {text}
              </p>
            ))}

            {section.list && (
              <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-8 text-slate-700">
                {section.list.map((item, i) => (
                  <ListItem key={i} item={item} />
                ))}
              </ul>
            )}

            {/* One ad, mid-article, between paragraphs of real content */}
            {index === 1 && (
              <AdUnit slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE} />
            )}
          </section>
        ))}
      </article>

      <aside className="bg-brand-50 mt-14 rounded-2xl p-6">
        <h2 className="text-ink text-xl font-bold">Put it into practice</h2>
        <p className="mt-2 text-slate-600">
          Add the words you are learning, and LexiMind will test them with
          recall, word forms and sentences you write yourself.
        </p>
        <Link
          href="/dashboard"
          className="bg-brand-600 hover:bg-brand-700 mt-4 inline-block rounded-full px-5 py-2.5 text-sm font-semibold text-white"
        >
          Start learning free
        </Link>
      </aside>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-ink text-xl font-bold">More guides</h2>
          <ul className="mt-4 space-y-3">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="text-brand-700 font-medium hover:underline"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
