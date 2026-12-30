import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Lang } from "./i18n";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: typeof translations.en };
const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fromUrl = new URLSearchParams(window.location.search).get("lang") as Lang | null;
    if (fromUrl && fromUrl in translations) {
      setLang(fromUrl);
      return;
    }
    try {
      const saved = localStorage.getItem("lang") as Lang | null;
      if (saved && saved in translations) setLang(saved);
    } catch {
      // Ignore storage access errors in strict privacy browsers.
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dir = translations[lang].dir;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Ignore storage access errors in strict privacy browsers.
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] as typeof translations.en }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};
