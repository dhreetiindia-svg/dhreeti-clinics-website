import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";

/** "Need an appointment?" band shown at the bottom of the inner pages. */
export function CtaBand() {
  const { lang } = useLang();
  const p = pageText[lang];
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(p.cta.appointmentMsg)}`;
  return (
    <section className="pb-14 pt-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-gradient-hero p-6 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">{p.guide.ctaTitle}</h2>
            <p className="mt-1 text-white/90">{p.guide.ctaText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-primary">
              <MessageCircle className="h-5 w-5" /> {p.cta.whatsapp}
            </a>
            <a href={`tel:${CLINIC.phone1Tel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-3 font-semibold text-white">
              <Phone className="h-5 w-5" /> {p.cta.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
