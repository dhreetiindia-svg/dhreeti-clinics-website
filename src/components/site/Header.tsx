import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Globe, Phone, MessageSquareHeart } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { LANG_NAMES } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { CLINIC, pageText } from "@/lib/page-i18n";
import logo from "@/assets/logo.png";

type NavItem =
  | { to: "/"; hash: string; label: string }
  | { to: "/about" | "/services" | "/doctors" | "/patient-visitor-guide" | "/faq" | "/contact" | "/disease-and-conditions"; hash?: undefined; label: string };

export function Header() {
  const { lang, setLang, t } = useLang();
  const p = pageText[lang];
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Close the language menu on outside click or Escape.
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  // Home-page sections use "/" + hash, so these links also work from other pages.
  const links: NavItem[] = [
    { to: "/", hash: "home", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/services", label: t.nav.services },
    { to: "/doctors", label: t.nav.doctors },
    { to: "/disease-and-conditions", label: p.nav.conditions },
    { to: "/patient-visitor-guide", label: p.nav.guide },
    { to: "/faq", label: p.nav.faq },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3">
        <Link to="/" hash="home" className="flex min-w-0 items-center gap-2">
          <img src={logo} alt="Dhreeti Clinic" className="h-11 w-11 object-contain" />
          <div className="min-w-0">
            <div className="truncate text-base font-bold leading-tight text-primary sm:text-lg">Dhreeti Clinic</div>
            <div className="truncate text-[10px] text-muted-foreground sm:text-xs">{t.tagline}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              hash={l.hash}
              className="text-sm font-medium transition-colors hover:text-primary"
              activeProps={{ className: l.hash ? undefined : "text-sm font-medium text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${CLINIC.phone1Tel}`} className="hidden items-center gap-2 text-sm font-semibold text-primary xl:inline-flex">
            <Phone className="h-4 w-4" /> {CLINIC.phone1}
          </a>

          {/* Feedback */}
          <Link
            to="/patient-feedback"
            className="hidden min-h-11 items-center gap-1.5 rounded-lg bg-gradient-hero px-3 py-2 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            <MessageSquareHeart className="h-4 w-4" />
            <span className="hidden xl:inline">{p.nav.feedback}</span>
            <span className="sr-only xl:hidden">{p.nav.feedback}</span>
          </Link>

          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="true"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted"
              aria-label="Language"
            >
              <Globe className="h-4 w-4" />
              <span>{LANG_NAMES[lang]}</span>
            </button>
            {langOpen && (
              <div className="absolute end-0 mt-2 w-40 overflow-hidden rounded-lg border border-border bg-card shadow-card">
                {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setLangOpen(false); }}
                    className={`w-full px-4 py-3 text-start text-sm hover:bg-muted ${lang === l ? "bg-secondary font-semibold text-primary" : ""}`}
                  >
                    {LANG_NAMES[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="min-h-11 min-w-11 rounded-lg border border-border p-2 lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="container mx-auto flex flex-col px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                hash={l.hash}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-base font-medium last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/patient-feedback"
              onClick={() => setOpen(false)}
              className="border-b border-border py-3 text-base font-medium"
            >
              {p.nav.patientFeedback}
            </Link>
            <a href={`tel:${CLINIC.phone1Tel}`} className="mt-2 inline-flex items-center gap-2 py-3 font-semibold text-primary">
              <Phone className="h-4 w-4" /> {CLINIC.phone1}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
