import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  tint?: boolean;
};

export function Section({ id, eyebrow, title, children, tint }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-anchor px-6 py-20 ${tint ? "bg-tint" : "bg-paper"}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-3 flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight text-slate md:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
