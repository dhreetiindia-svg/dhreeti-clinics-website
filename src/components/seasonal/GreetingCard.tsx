import { useEffect, useRef, useState } from "react";

const THEMES = {
  Combined: "linear-gradient(90deg,#c62f3b,#1f8a5b,#2563a8)",
  Christmas: "linear-gradient(90deg,#c62f3b,#1f8a5b)",
  "New Year": "linear-gradient(90deg,#1e3a6e,#d9a520)",
};
type Theme = keyof typeof THEMES;

export function GreetingCard({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState<Theme>("Combined");

  // showModal() makes the page behind inert and handles Esc.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.showModal();
    return () => opener?.focus();
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="season-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(92vw,28rem)] max-h-[90dvh] overflow-auto rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-xl backdrop:bg-black/50">
      <div className="h-2" style={{ background: THEMES[theme] }} />
      <div className="p-6 text-center">
        <h2 id="season-title" className="text-xl font-bold">
          Season’s Greetings — Merry Christmas &amp; Happy New Year
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          To our patients and their families: we wish you good health, safety and peace
          this festive season and in the year ahead.
        </p>
        <p className="mt-3 text-sm font-semibold">Dhreeti Clinic, Maulabag, Arrah</p>
        <div role="group" aria-label="Card style" className="mt-5 flex justify-center gap-2">
          {(Object.keys(THEMES) as Theme[]).map((t) => (
            <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}
              className="rounded-full border border-border px-3 py-1 text-xs aria-pressed:bg-primary aria-pressed:text-primary-foreground">
              {t}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => ref.current?.close()}
          className="mt-5 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">
          Close
        </button>
      </div>
    </dialog>
  );
}
