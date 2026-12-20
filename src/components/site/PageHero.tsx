import type { ReactNode } from "react";

/** Top section of inner pages, in the same soft gradient style as the home hero. */
export function PageHero({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      <div
        aria-hidden
        className="anim-float pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-gradient-hero opacity-20 blur-3xl"
      />
      <div className="container relative mx-auto px-4 py-10 sm:py-16">
        {badge && <div className="mb-5">{badge}</div>}
        <h1 className="anim-fade-up max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
