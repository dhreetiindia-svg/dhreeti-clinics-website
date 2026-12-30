import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, MapPin, BookOpen, CircleHelp, Briefcase, HeartPulse, Heart } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";
import { legalLabels } from "@/lib/legal-i18n";
import logo from "@/assets/logo.png";

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20"
    >
      {children}
    </a>
  );
}

export function SiteFooter() {
  const { lang, t } = useLang();
  const p = pageText[lang];
  const legal = legalLabels[lang];

  return (
    <footer className="bg-foreground py-12 text-background">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <img src={logo} alt="Dhreeti Clinic logo" width={48} height={48} className="h-12 w-12 rounded-lg bg-white p-1" />
            <div>
              <div className="text-lg font-bold">Dhreeti Clinic</div>
              <div className="text-xs opacity-70">{t.tagline}</div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-3 font-semibold">{p.nav.links}</div>
          <ul className="space-y-2.5 text-sm">
            {[
              { to: "/patient-visitor-guide", label: p.nav.guide, Icon: BookOpen },
              { to: "/womens-health-ara", label: lang === "hi" ? "महिला स्वास्थ्य (OB-GYN)" : lang === "ur" ? "خواتین کی صحت (OB-GYN)" : "Women's Health (OB-GYN)", Icon: Heart },
              { to: "/disease-and-conditions", label: p.nav.conditions, Icon: HeartPulse },
              { to: "/faq", label: p.nav.faq, Icon: CircleHelp },
              { to: "/careers", label: p.nav.careers, Icon: Briefcase },
            ].map(({ to, label, Icon }) => (
              <li key={to}>
                <Link to={to} className="group inline-flex items-center gap-3 opacity-90 transition-opacity hover:opacity-100">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-3 font-semibold">{t.footer.follow}</div>
          <div className="flex items-center gap-3">
            <SocialLink href={CLINIC.facebook} label="Facebook"><Facebook className="h-5 w-5" /></SocialLink>
            <SocialLink href={CLINIC.instagram} label="Instagram"><Instagram className="h-5 w-5" /></SocialLink>
            <SocialLink href={CLINIC.youtube} label="YouTube"><Youtube className="h-5 w-5" /></SocialLink>
            <SocialLink href={CLINIC.mapsLink} label="Maps"><MapPin className="h-5 w-5" /></SocialLink>
            <SocialLink href={`mailto:${CLINIC.email}`} label="Email"><Mail className="h-5 w-5" /></SocialLink>
          </div>
        </div>

        <div className="text-sm opacity-80">
          <div className="mb-3 font-semibold opacity-100">Contact</div>
          <p>{t.contact.address}</p>
          <a href={`tel:${CLINIC.phone1Tel}`} className="mt-2 block">{CLINIC.phone1}</a>
          <a href={`tel:${CLINIC.phone2Tel}`} className="block">{CLINIC.phone2}</a>
        </div>
      </div>
      <div className="container mx-auto mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 text-center text-sm opacity-80 sm:flex-row sm:text-start">
        <p>© {new Date().getFullYear()} {CLINIC.company} · Dhreeti Clinic. {t.footer.rights}.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <Link to="/privacy-policy" className="underline-offset-4 hover:underline">
            {legal.privacyLink}
          </Link>
          <Link to="/medical-disclaimer" className="underline-offset-4 hover:underline">
            {legal.disclaimerLink}
          </Link>
        </div>
      </div>
    </footer>
  );
}
