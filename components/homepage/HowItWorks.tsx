const STEPS = [
  {
    title: "Add profile",
    body: "Upload your resume or fill in your skills, experience, and preferences.",
  },
  {
    title: "Get matched jobs",
    body: "JobPilot finds roles that fit and researches the companies for you.",
  },
  {
    title: "Track and apply",
    body: "Keep every application organized and move each one forward.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1440px] px-8 py-16">
      <div className="text-center">
        <h2 className="text-[40px] md:text-[48px] font-bold leading-tight tracking-tight text-text-primary">
          How it works
        </h2>
        <p className="mt-4 text-[16px] leading-6 text-text-secondary">
          Three steps from profile to offer.
        </p>
      </div>
      <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-muted text-[14px] font-semibold text-accent-dark">
              {index + 1}
            </span>
            <h3 className="mt-4 text-[16px] font-semibold leading-6 text-text-primary">
              {step.title}
            </h3>
            <p className="mt-2 text-[14px] leading-5 text-text-secondary">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
