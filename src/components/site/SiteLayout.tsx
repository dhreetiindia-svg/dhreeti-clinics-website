import type { ReactNode } from "react";
import { LangProvider } from "@/lib/lang-context";
import { Header } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { MotionEffects } from "@/components/site/MotionEffects";

/**
 * Shared page frame: language provider + header + footer + WhatsApp button + 3D motion effects.
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppFab />
        <MotionEffects />
      </div>
    </LangProvider>
  );
}
