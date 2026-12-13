export default function LegalPage({ title, updated, children }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-ink text-4xl font-bold tracking-tight">{title}</h1>
      {updated && (
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
      )}

      <div className="[&_a]:text-brand-700 [&_h2]:text-ink mt-8 space-y-5 leading-8 text-slate-700 [&_a]:font-medium [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </main>
  );
}
