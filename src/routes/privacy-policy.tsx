import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { useLang } from "@/lib/lang-context";
import { legalLabels, privacyDocs } from "@/lib/legal-i18n";

const URL = "https://www.dhreeticlinics.com/privacy-policy";
const TITLE = "Privacy Policy | Dhreeti Clinic, Arrah";
const DESCRIPTION =
  "Privacy Policy for Dhreeti Clinic (Dhreeti Healthcare and Research Private Limited), Maulabag, Arrah: WhatsApp-based forms, GA4 measurement, and in-house pharmacy notice.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PrivacyPolicyPage />
    </SiteLayout>
  ),
});

function PrivacyPolicyPage() {
  const { lang } = useLang();
  const doc = privacyDocs[lang];
  const labels = legalLabels[lang];

  return (
    <>
      <PageHero
        title={doc.title}
        subtitle={doc.subtitle}
        badge={
          <span className="inline-flex items-center rounded-full bg-card px-4 py-1.5 text-xs font-semibold text-primary shadow-card">
            {labels.lastUpdatedLabel}: {labels.lastUpdatedDate}
          </span>
        }
      />

      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl space-y-8 px-4">
          {doc.sections.map((sec) => (
            <article key={sec.heading} className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-card">
              <h2 className="text-xl font-bold text-foreground">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-1.5 pt-1 text-sm text-foreground">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <p className="rounded-xl bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
            {doc.contactNote}
          </p>
        </div>
      </section>
    </>
  );
}
