import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: `Get in touch with the ${site.name} team.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-ink text-4xl font-bold tracking-tight">Contact us</h1>

      <div className="mt-8 space-y-5 text-lg leading-8 text-slate-700">
        <p>
          Found a bug, have a suggestion, or want to ask about our guides or
          policies? Email us and we will reply as soon as we can.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
            Email
          </p>
          <a
            href={`mailto:${site.email}`}
            className="text-brand-700 mt-1 inline-block text-xl font-semibold hover:underline"
          >
            {site.email}
          </a>
          <p className="mt-3 text-sm text-slate-500">
            {/* TODO: set a response time you can keep */}
            We aim to reply within a few business days.
          </p>
        </div>
      </div>
    </main>
  );
}
