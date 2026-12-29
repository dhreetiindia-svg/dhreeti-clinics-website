import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function sendEvent(name: string, params: Record<string, string>) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  } catch {
    // Ignore analytics errors (e.g. blocked by browser privacy extensions).
  }
}

/**
 * Delegated GA4 click tracking for key patient actions across the entire site:
 * tel: calls, WhatsApp links, Google Maps directions, and /book requests.
 * Zero extra dependencies and never affects navigation if analytics is blocked.
 */
export function useClinicAnalytics() {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const pagePath = window.location.pathname;

      if (href.startsWith("tel:")) {
        sendEvent("clinic_call_click", { page_path: pagePath, link_url: href });
      } else if (href.includes("wa.me/")) {
        sendEvent("clinic_whatsapp_click", { page_path: pagePath, link_url: href.slice(0, 120) });
      } else if (href.includes("g.page/r/")) {
        sendEvent("clinic_google_review_click", { page_path: pagePath, link_url: href });
      } else if (href.includes("google.com/maps")) {
        sendEvent("clinic_maps_click", { page_path: pagePath, link_url: href.slice(0, 120) });
      } else if (href === "/book" || href.startsWith("/book?")) {
        sendEvent("clinic_book_click", { page_path: pagePath });
      }
    };

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);
}
