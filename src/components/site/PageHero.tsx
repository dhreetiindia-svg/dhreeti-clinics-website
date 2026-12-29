import type { ReactNode } from "react";

/** Top section of inner pages, with soft gradient and ambient 3D depth orbs. */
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
        className="anim-orb pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full bg-gradient-hero opacity-20 blur-3xl"
      />
      <div
        aria-hidden
        className="anim-orb-slow pointer-events-none absolute -bottom-24 -start-16 h-64 w-64 rounded-full bg-primary-glow opacity-15 blur-3xl"
      />
      <div className="container relative mx-auto px-4 py-10 sm:py-16">
        {badge && <div className="anim-fade-up mb-5">{badge}</div>}
        <h1 className="anim-fade-delay-1 max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="anim-fade-delay-2 mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
