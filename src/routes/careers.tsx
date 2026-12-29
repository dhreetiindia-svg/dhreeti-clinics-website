import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Baby,
  BadgeCheck,
  Clock,
  ClipboardList,
  HeartHandshake,
  Home,
  Receipt,
  Scissors,
  Stethoscope,
  UserPlus,
  Users,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { useLang } from "@/lib/lang-context";
import { CLINIC } from "@/lib/page-i18n";
import {
  CAREERS_MODEL_EN,
  CAREERS_ROLE_EN,
  careersText,
  type ModelId,
  type RoleId,
  type TrackId,
  type VacancyId,
} from "@/lib/careers-i18n";

const URL = "https://www.dhreeticlinics.com/careers";
const TITLE = "Careers & Vacancies in Arrah | Dhreeti Clinic";
const DESCRIPTION =
  "Local healthcare jobs and vacancies at Dhreeti Clinic, Maulabag, Arrah: General Duty Assistant (10th/12th pass), General Surgeon, Pediatrician, OB-GYN Surgeon and other trained medical professionals.";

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

const VACANCY_IDS: VacancyId[] = [
  "gda",
  "generalSurgeon",
  "pediatrician",
  "obgynSurgeon",
  "trainedProfessionals",
];

const VACANCY_ICONS: Record<VacancyId, React.ComponentType<{ className?: string }>> = {
  gda: Users,
  generalSurgeon: Scissors,
  pediatrician: Baby,
  obgynSurgeon: Stethoscope,
  trainedProfessionals: UserPlus,
};

const TRACK_IDS: TrackId[] = ["visiting", "shift", "support"];
const MODEL_IDS: ModelId[] = ["case", "hourly", "both"];

const TRACK_ICONS: Record<TrackId, React.ComponentType<{ className?: string }>> = {
  visiting: Stethoscope,
  shift: Clock,
  support: ClipboardList,
};

const TRUST_ICONS = [BadgeCheck, Receipt, HeartHandshake];

function CareersPage() {
  const { lang } = useLang();
  const c = careersText[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<RoleId | "">("");
  const [credentials, setCredentials] = useState("");
  const [availability, setAvailability] = useState("");
  const [model, setModel] = useState<ModelId | "">("");
  const [errors, setErrors] = useState<("name" | "phone" | "role")[]>([]);

  function apply(id: RoleId) {
    setRole(id);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const problems: ("name" | "phone" | "role")[] = [];
    if (!name.trim()) problems.push("name");
    const digits = phone.replace(/[\s()+-]/g, "");
    if (!/^(91)?[6-9]\d{9}$/.test(digits)) problems.push("phone");
    if (!role) problems.push("role");
    setErrors(problems);
    if (problems.length) return;

    // The WhatsApp message is always in English so the clinic team reads every enquiry consistently.
    const lines = [
      "*Dhreeti Clinic - Careers / Empanelment Interest*",
      `Date: ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`,
      "",
      `Name: ${name.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Role: ${role ? CAREERS_ROLE_EN[role] : ""}`,
      `Qualification / reg. no. / experience: ${credentials.trim() || "Not provided"}`,
      `Availability: ${availability.trim() || "Not provided"}`,
      `Preferred model: ${model ? CAREERS_MODEL_EN[model] : "Not specified"}`,
    ];
    window.location.href = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const field =
    "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <>
      <PageHero
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        badge={
          <div className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary shadow-card">
            {c.hero.badge}
          </div>
        }
      />

      {/* Intro + Local Opportunity Mission */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-4xl space-y-8 px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">{c.intro.title}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{c.intro.text}</p>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-primary/30 bg-secondary/60 p-6 shadow-card sm:flex-row sm:items-start sm:p-7">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-hero text-white shadow-soft">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">{c.localMission.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{c.localMission.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Vacancies */}
      <section id="vacancies" className="scroll-mt-24 bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">{c.vacanciesHeading}</h2>
            <p className="mt-2 text-muted-foreground">{c.vacanciesSubtitle}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VACANCY_IDS.map((id) => {
              const Icon = VACANCY_ICONS[id];
              const v = c.vacancies[id];
              return (
                <div
                  key={id}
                  className="card-3d flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                  <dl className="mt-4 flex-1 space-y-2.5 border-t border-border pt-4 text-sm">
                    <div>
                      <dt className="font-semibold text-foreground">{c.vacanciesLabels.qualification}</dt>
                      <dd className="text-muted-foreground">{v.qualification}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">{c.vacanciesLabels.engagement}</dt>
                      <dd className="text-muted-foreground">{v.engagement}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => apply(id)}
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-hero px-5 py-3 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
                  >
                    {c.vacanciesLabels.apply}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* General Engagement Tracks */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">{c.tracksHeading}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {TRACK_IDS.map((id) => {
              const Icon = TRACK_ICONS[id];
              const track = c.tracks[id];
              return (
                <div key={id} className="card-3d flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{track.title}</h3>
                  <dl className="mt-4 flex-1 space-y-3 text-sm">
                    <div>
                      <dt className="font-semibold text-foreground">{c.labels.mode}</dt>
                      <dd className="text-muted-foreground">{track.mode}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">{c.labels.commitment}</dt>
                      <dd className="text-muted-foreground">{track.commitment}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">{c.labels.fee}</dt>
                      <dd className="text-muted-foreground">{track.fee}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => apply(id)}
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-primary bg-card px-5 py-3 font-semibold text-primary transition-colors hover:bg-secondary"
                  >
                    {c.labels.apply}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">{c.stepsTitle}</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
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
            {c.trust.map((item, i) => {
              const Icon = TRUST_ICONS[i] ?? BadgeCheck;
              return (
                <div key={item.t} className="rounded-2xl border border-white/20 bg-white/10 p-6">
                  <Icon className="mb-3 h-9 w-9" />
                  <h3 className="mb-2 text-xl font-bold">{item.t}</h3>
                  <p className="leading-relaxed text-white/90">{item.d}</p>
                </div>
              );
            })}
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
              <h2 className="text-2xl font-bold sm:text-3xl">{c.form.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{c.form.intro}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="c-name" className="text-sm font-medium">{c.form.nameLabel}</label>
                <input id="c-name" type="text" autoComplete="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-phone" className="text-sm font-medium">{c.form.phoneLabel}</label>
                <input id="c-phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={c.form.phonePh} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-role" className="text-sm font-medium">{c.form.roleLabel}</label>
              <select id="c-role" className={field} value={role} onChange={(e) => setRole(e.target.value as RoleId | "")}>
                <option value="">{c.form.rolePh}</option>
                <optgroup label={c.roleGroups.vacancies}>
                  {VACANCY_IDS.map((id) => (
                    <option key={id} value={id}>{c.roleOptions[id]}</option>
                  ))}
                </optgroup>
                <optgroup label={c.roleGroups.tracks}>
                  {TRACK_IDS.map((id) => (
                    <option key={id} value={id}>{c.roleOptions[id]}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-cred" className="text-sm font-medium">{c.form.credLabel}</label>
              <textarea
                id="c-cred"
                rows={3}
                maxLength={300}
                className={`${field} h-auto py-2`}
                value={credentials}
                onChange={(e) => setCredentials(e.target.value)}
                placeholder={c.form.credPh}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="c-avail" className="text-sm font-medium">{c.form.availLabel}</label>
                <input id="c-avail" type="text" className={field} value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder={c.form.availPh} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-model" className="text-sm font-medium">{c.form.modelLabel}</label>
                <select id="c-model" className={field} value={model} onChange={(e) => setModel(e.target.value as ModelId | "")}>
                  <option value="">{c.form.modelPh}</option>
                  {MODEL_IDS.map((id) => (
                    <option key={id} value={id}>{c.modelOptions[id]}</option>
                  ))}
                </select>
              </div>
            </div>

            {errors.length > 0 && (
              <div role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <ul className="list-disc space-y-1 ps-5">
                  {errors.map((k) => (<li key={k}>{c.form.err[k]}</li>))}
                </ul>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-hero px-6 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              {c.form.submit}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
