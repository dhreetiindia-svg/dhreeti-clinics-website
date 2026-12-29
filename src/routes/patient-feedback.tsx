import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";

export const Route = createFileRoute("/patient-feedback")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.dhreeticlinics.com/patient-feedback" }],
    meta: [
      { property: "og:url", content: "https://www.dhreeticlinics.com/patient-feedback" },
      { title: "Share Your Feedback | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content: "Tell Dhreeti Clinic, Maulabag, Arrah how your visit went. Your feedback is sent to the clinic team on WhatsApp.",
      },
      { property: "og:title", content: "Share your feedback — Dhreeti Clinic, Ara, Bihar" },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PatientFeedbackPage />
    </SiteLayout>
  ),
});

const ASPECT_IDS = ["staff", "doctor", "waiting", "clean", "services"] as const;
const ASPECTS_EN: Record<(typeof ASPECT_IDS)[number], string> = {
  staff: "Behaviour of the staff",
  doctor: "Doctor's explanation and care",
  waiting: "Waiting time",
  clean: "Cleanliness",
  services: "Lab and diagnostic services",
};
const OVERALL_EN = ["Poor", "Fair", "Good", "Very good", "Excellent"];

type Rating = number | "NA";

const GOOGLE_REVIEW_TEXT = {
  en: {
    title: "Also share a public review on Google",
    text: "If you wish, you can leave an honest review on Google Maps to help other families in Arrah find accurate information about Dhreeti Clinic.",
    btn: "Review on Google Maps",
  },
  hi: {
    title: "Google पर भी अपना अनुभव साझा करें",
    text: "यदि आप चाहें, तो Google Maps पर एक निष्पक्ष रिव्यू लिख सकते हैं ताकि आरा के अन्य परिवारों को सही जानकारी मिल सके।",
    btn: "Google Maps पर रिव्यू दें",
  },
  ur: {
    title: "Google پر بھی اپنی رائے شیئر کریں",
    text: "اگر آپ چاہیں تو Google Maps پر ایمانداری سے اپنا تجربہ لکھ سکتے ہیں تاکہ آرا کے دیگر خاندانوں کو درست معلومات مل سکیں۔",
    btn: "Google Maps پر ریویو دیں",
  },
} as const;

function PatientFeedbackPage() {
  const { lang } = useLang();
  const p = pageText[lang].pf;
  const gr = GOOGLE_REVIEW_TEXT[lang];

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [overall, setOverall] = useState(0);
  const [aspects, setAspects] = useState<Record<string, Rating>>({});
  const [comments, setComments] = useState("");
  const [errors, setErrors] = useState<("rating" | "mobile")[]>([]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problems: ("rating" | "mobile")[] = [];
    if (!overall) problems.push("rating");
    const digits = mobile.replace(/[\s()+-]/g, "");
    if (mobile.trim() && !/^(91)?[6-9]\d{9}$/.test(digits)) problems.push("mobile");
    setErrors(problems);
    if (problems.length) return;

    // The WhatsApp message is always in English so the clinic team reads every message the same way.
    const lines = [
      "*Dhreeti Clinic - Patient Feedback*",
      `Date: ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`,
      "",
      `Name: ${name.trim() || "Not provided"}`,
      `Mobile: ${mobile.trim() || "Not provided"}`,
      "",
      `*Overall experience: ${overall}/5 (${OVERALL_EN[overall - 1]})*`,
      "",
      "*Ratings (out of 5)*",
      ...ASPECT_IDS.map((id) => {
        const v = aspects[id];
        return `${ASPECTS_EN[id]}: ${typeof v === "number" ? `${v}/5` : "N/A"}`;
      }),
      "",
      "*Comments*",
      comments.trim() || "None",
    ];
    window.location.href = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const field =
    "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} />

      <section className="bg-gradient-soft py-10 sm:py-14">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto w-full max-w-2xl space-y-8 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
        >
          <p className="text-sm text-muted-foreground">{p.intro}</p>

          {/* Overall stars */}
          <fieldset className="space-y-3">
            <legend className="text-lg font-semibold">{p.overallTitle}</legend>
            <div className="flex items-center gap-1" role="radiogroup" aria-label={p.overallTitle}>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={overall === v}
                  aria-label={`${v} - ${p.scale[v - 1]}`}
                  onClick={() => setOverall(v)}
                  className="rounded-lg p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Star
                    className={`h-10 w-10 ${v <= overall ? "fill-amber-400 text-amber-400" : "text-border"}`}
                  />
                </button>
              ))}
            </div>
            <p className="h-5 text-sm font-medium text-primary">{overall ? p.scale[overall - 1] : ""}</p>
          </fieldset>

          {/* Aspects */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold">{p.aspectsTitle}</legend>
            {ASPECT_IDS.map((id) => {
              const cur = aspects[id];
              return (
                <div key={id} className="space-y-2" role="radiogroup" aria-label={p.aspects[id]}>
                  <p className="text-sm font-medium">{p.aspects[id]}</p>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={cur === v}
                        onClick={() => setAspects((a) => ({ ...a, [id]: v }))}
                        className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          cur === v
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={cur === "NA"}
                      onClick={() => setAspects((a) => ({ ...a, [id]: "NA" }))}
                      className={`h-10 rounded-lg border px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        cur === "NA"
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      {p.na}
                    </button>
                  </div>
                </div>
              );
            })}
          </fieldset>

          {/* Details */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold">{p.detailsLegend}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="pf-name" className="text-sm font-medium">{p.nameLabel}</label>
                <input id="pf-name" type="text" autoComplete="name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder={p.namePh} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="pf-mobile" className="text-sm font-medium">{p.mobileLabel}</label>
                <input id="pf-mobile" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={field} value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder={p.mobilePh} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="pf-comments" className="text-sm font-medium">{p.commentsLabel}</label>
              <textarea id="pf-comments" rows={4} maxLength={500} className={`${field} h-auto py-2`} value={comments} onChange={(e) => setComments(e.target.value)} placeholder={p.commentsPh} />
              <p className="text-xs text-muted-foreground" dir="ltr">{comments.length}/500</p>
            </div>
          </fieldset>

          {errors.length > 0 && (
            <div role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
              <ul className="list-disc space-y-1 ps-5">
                {errors.map((k) => (
                  <li key={k}>{p.err[k]}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-hero px-6 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
          >
            {p.submit}
          </button>
        </form>

        <div className="mx-auto mt-6 flex w-full max-w-2xl flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-foreground">{gr.title}</h2>
            <p className="text-sm text-muted-foreground">{gr.text}</p>
          </div>
          <a
            href={CLINIC.googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border-2 border-primary bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
          >
            <MapPin className="h-4 w-4" /> {gr.btn}
          </a>
        </div>
      </section>
    </>
  );
}
