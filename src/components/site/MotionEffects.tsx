import { useEffect } from "react";
import { useClinicAnalytics } from "@/lib/analytics";

/**
 * Lightweight, zero-dependency 3D tilt + scroll-reveal controller.
 * - Pointer tilt runs only on fine-pointer hover devices (desktop/laptop), never interfering with touch scrolling.
 * - Scroll-reveal uses IntersectionObserver with progressive enhancement (visible by default without JS).
 * - Automatically disabled when prefers-reduced-motion is enabled.
 */
export function MotionEffects() {
  useClinicAnalytics();
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.documentElement.classList.add("motion-ready");

    // --- Scroll reveal ---
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const observeAll = () => {
      const nodes = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
      nodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-visible");
        } else {
          io.observe(el);
        }
      });
    };

    observeAll();
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety fallback so nothing ever remains hidden.
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) el.classList.add("is-visible");
      });
    }, 1500);

    // --- Pointer-tracked 3D card tilt (desktop only) ---
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let activeCard: HTMLElement | null = null;

    const resetCard = (card: HTMLElement | null) => {
      if (!card) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest?.(".card-3d") as HTMLElement | null;
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (!card) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 9;
      const ry = (px - 0.5) * 9;
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      resetCard(activeCard);
      activeCard = null;
    };

    if (canHover) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave, { passive: true });
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(safetyTimer);
      if (canHover) {
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      }
      resetCard(activeCard);
    };
  }, []);

  return null;
}
