const POINTS = [
  "Matched jobs picked for your skills",
  "Company research before you apply",
  "Every application tracked in one place",
];

export function ProductLine() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-16">
      <div className="rounded-2xl border border-border bg-surface p-8 md:p-12 text-center">
        <p className="text-[12px] font-medium tracking-[0.2em] text-accent-dark uppercase">
          Built for the whole search
        </p>
        <h2 className="mt-6 max-w-3xl mx-auto text-[22px] md:text-[26px] font-medium leading-snug text-text-primary">
          One place for matched jobs, company research, and every application
          you send.
        </h2>
        <ul className="mt-6 flex flex-col items-center gap-2 text-[14px] leading-5 text-text-secondary">
          {POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
