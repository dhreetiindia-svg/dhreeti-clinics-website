import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Clock, ClipboardList, HeartHandshake, Receipt, Stethoscope } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC } from "@/lib/page-i18n";

const URL = "https://www.dhreeticlinics.com/careers";
const TITLE = "Careers & Empanelment | Dhreeti Clinic, Arrah";
const DESCRIPTION =
  "Join Dhreeti Clinic, Maulabag, Arrah: flexible, visiting, case-based and shift roles for doctors, specialists and support staff. Apply or express interest.";

export const Route = createFileRoute("/careers")({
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
      <CareersPage />
    </SiteLayout>
  ),
});

type TrackId = "visiting" | "shift" | "support";

const TRACKS: {
  id: TrackId;
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  mode: string;
  commitment: string;
  fee: string;
}[] = [
  {
    id: "visiting",
    title: "Visiting Specialists & Surgeons",
    Icon: Stethoscope,
    mode: "Empanelment, on a case-based or on-call basis",
    commitment: "Scheduled visits or individual cases, as agreed with you",
    fee: "Professional fee per case or per visit, as set out in the empanelment agreement",
  },
  {
    id: "shift",
    title: "Shift & Hourly Doctors",
    Icon: Clock,
    mode: "Defined shift or hourly slots",
    commitment: "OPD, day-care or duty blocks of agreed hours",
    fee: "Fee per hour or per slot, as agreed in writing",
  },
  {
    id: "support",
    title: "Operations & Group D Support",
    Icon: ClipboardList,
    mode: "Hourly or part-time shifts",
    commitment: "Fixed shifts agreed in advance, with a path to a full-time role based on performance and need",
    fee: "A clear daily or hourly rate, stated in writing when you join",
  },
];

const ROLE_LABEL: Record<TrackId, string> = {
  visiting: "Visiting specialist / surgeon (case-based or on-call)",
  shift: "Shift / hourly doctor",
  support: "Operations / Group D support staff",
};

const MODEL_LABEL = { case: "Case-based / on-call", hourly: "Hourly / shift", both: "Both" } as const;
type ModelId = keyof typeof MODEL_LABEL;

const STEPS = [
  { t: "Apply", d: "Send the short form below. We reply on WhatsApp or by phone." },
  { t: "Credential & KYC check", d: "We verify your registration (NMC or State Medical Council for doctors) and identity documents." },
  { t: "Case / slot alignment", d: "We agree the first cases, slots or shifts, the scope of work and the timings in advance." },
  { t: "Empanelment agreement", d: "A written agreement sets out your role, timings and fee settlement." },
];

const TRUST = [
  { Icon: BadgeCheck, t: "Registration verification", d: "Doctors are empanelled after their registration with the NMC or State Medical Council is verified." },
  { Icon: Receipt, t: "Clear fee settlement", d: "Fees and settlement timelines are written in the agreement before work starts." },
  { Icon: HeartHandshake, t: "Respectful work culture", d: "Clear roles, advance scheduling and respect for every team member's time." },
];

function CareersPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<TrackId | "">("");
  const [credentials, setCredentials] = useState("");
  const [availability, setAvailability] = useState("");
  const [model, setModel] = useState<ModelId | "">("");
  const [errors, setErrors] = useState<string[]>([]);

  function apply(id: TrackId) {
    setRole(id);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problems: string[] = [];
    if (!name.trim()) problems.push("Please enter your name.");
    const digits = phone.replace(/[\s()+-]/g, "");
    if (!/^(91)?[6-9]\d{9}$/.test(digits)) problems.push("Please enter a valid 10-digit mobile number.");
    if (!role) problems.push("Please choose the role you are interested in.");
    setErrors(problems);
    if (problems.length) return;

    const lines = [
      "*Dhreeti Clinic - Careers / Empanelment Interest*",
      `Date: ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`,
      "",
      `Name: ${name.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Role: ${role ? ROLE_LABEL[role] : ""}`,
      `Registration no. / experience: ${credentials.trim() || "Not provided"}`,
      `Availability: ${availability.trim() || "Not provided"}`,
      `Preferred model: ${model ? MODEL_LABEL[model] : "Not specified"}`,
    ];
    window.location.href = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const field =
    "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <>
      <PageHero
        title="Join Dhreeti Clinic – Flexible Medical & Support Roles"
        subtitle="We partner with visiting physicians, surgeons, specialists and dedicated support staff on case-based, on-call, shift and hourly engagements as our clinic grows in Arrah."
        badge={
          <div className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary shadow-card">
            करियर और पैनलमेंट · फ्लेक्सिबल, विज़िटिंग व केस-आधारित अवसर
          </div>
        }
      />

      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Build with us as we grow</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Dhreeti Clinic is growing its outpatient, diagnostic and care pathways in Maulabag, Arrah. To keep care
            responsive and flexible, we welcome visiting specialists and surgeons on case-based or on-call empanelment,
            doctors for defined hourly or shift blocks, and reliable Group D support staff on flexible shifts, with clear
            pathways to larger roles as patient volume grows.
          </p>
        </div>
      </section>

      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">Open tracks</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {TRACKS.map(({ id, title, Icon, mode, commitment, fee }) => (
              <div key={id} className="card-3d flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{title}</h3>
                <dl className="mt-4 flex-1 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground">Mode</dt>
                    <dd className="text-muted-foreground">{mode}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Expected commitment</dt>
                    <dd className="text-muted-foreground">{commitment}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Fee settlement</dt>
                    <dd className="text-muted-foreground">{fee}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => apply(id)}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-hero px-5 py-3 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">How onboarding works</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-hero text-lg font-bold text-white shadow-soft">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-gradient-hero py-12 text-white sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {TRUST.map(({ Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-white/20 bg-white/10 p-6">
                <Icon className="mb-3 h-9 w-9" />
                <h3 className="mb-2 text-xl font-bold">{t}</h3>
                <p className="leading-relaxed text-white/90">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <form
            onSubmit={submit}
            noValidate
            className="mx-auto w-full max-w-2xl space-y-6 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
          >
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Apply or express interest</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your details open in WhatsApp and you send them directly to the clinic. We do not store them on this website.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="c-name" className="text-sm font-medium">Full name</label>
                <input id="c-name" type="text" autoComplete="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-phone" className="text-sm font-medium">Phone / WhatsApp</label>
                <input id="c-phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-role" className="text-sm font-medium">Role</label>
              <select id="c-role" className={field} value={role} onChange={(e) => setRole(e.target.value as TrackId | "")}>
                <option value="">Select a role</option>
                {(Object.keys(ROLE_LABEL) as TrackId[]).map((id) => (
                  <option key={id} value={id}>{ROLE_LABEL[id]}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-cred" className="text-sm font-medium">Registration number and experience</label>
              <textarea
                id="c-cred"
                rows={3}
                maxLength={300}
                className={`${field} h-auto py-2`}
                value={credentials}
                onChange={(e) => setCredentials(e.target.value)}
                placeholder="Doctors: NMC / State Medical Council registration number, speciality, years of experience. Support staff: previous work and years of experience."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="c-avail" className="text-sm font-medium">Availability</label>
                <input id="c-avail" type="text" className={field} value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder="Days and hours you can give" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-model" className="text-sm font-medium">Preferred model</label>
                <select id="c-model" className={field} value={model} onChange={(e) => setModel(e.target.value as ModelId | "")}>
                  <option value="">Select</option>
                  {(Object.keys(MODEL_LABEL) as ModelId[]).map((id) => (
                    <option key={id} value={id}>{MODEL_LABEL[id]}</option>
                  ))}
                </select>
              </div>
            </div>

            {errors.length > 0 && (
              <div role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <ul className="list-disc space-y-1 ps-5">
                  {errors.map((e) => (<li key={e}>{e}</li>))}
                </ul>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-hero px-6 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Send on WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
