export default function InfoPage({ title, draft, children }: { title: string; draft?: boolean; children: React.ReactNode }) {
  return (
    <div className="wrap max-w-3xl py-12">
      <h1 className="heading">{title}</h1>
      {draft && <p className="mt-3 rounded-xl bg-neutral-100 p-3 text-sm">Draft wording. The store owner should review this before launch.</p>}
      <div className="mt-6 space-y-4 leading-relaxed text-neutral-700 [&_h2]:pt-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-neutral-900">{children}</div>
    </div>
  );
}
