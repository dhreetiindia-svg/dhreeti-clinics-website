import type { ReactNode } from "react";
import { LangProvider } from "@/lib/lang-context";
import { Header } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

/**
 * Shared page frame: language provider + header + footer + WhatsApp button.
 * Every page except the home page wraps itself in this, so all pages look the same.
 * (Later step: move this into __root.tsx and remove it from each page.)
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppFab />
      </div>
    </LangProvider>
  );
}
