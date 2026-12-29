import { useEffect, useState } from "react";
import { Gift, Pause, Play, X } from "lucide-react";
import { HIDE_KEY, NUDGE_KEY, isSeasonActive, seasonId, store } from "./config";
import SeasonCanvas from "./SeasonCanvas";
import { GreetingCard } from "./GreetingCard";

const btn = "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-full px-2 hover:bg-accent";
// Keep form pages free of floating seasonal controls/overlays so buttons are never obstructed.
const FORM_PATHS = ["/patient-feedback", "/careers"];

export default function SeasonalLayer() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [hidden, setHidden] = useState(() => {
    const forced = new URLSearchParams(window.location.search).get("season") === "on";
    return !forced && store.get("localStorage", HIDE_KEY) === seasonId();
  });
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);

  // SeasonalLayer is mounted outside RouterProvider, so poll pathname safely alongside popstate.
  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", sync);
    const id = window.setInterval(sync, 400);
    return () => {
      window.removeEventListener("popstate", sync);
      window.clearInterval(id);
    };
  }, []);

  const isFormPage = FORM_PATHS.includes(pathname);

  // A small corner hint once per visit, never an automatic popup.
  useEffect(() => {
    if (hidden || isFormPage || store.get("sessionStorage", NUDGE_KEY)) return;
    let off = 0;
    const on = window.setTimeout(() => {
      store.set("sessionStorage", NUDGE_KEY, "1");
      setNudge(true);
      off = window.setTimeout(() => setNudge(false), 8000);
    }, 3000);
    return () => { clearTimeout(on); clearTimeout(off); };
  }, [hidden, isFormPage]);

  if (hidden || isFormPage || !isSeasonActive()) return null;

  const show = () => { setNudge(false); setOpen(true); };

  return (
    <div className="print:hidden">
      <SeasonCanvas paused={paused || open} />
      <div className="fixed bottom-14 start-3 z-50 flex flex-col items-start gap-2">
        {nudge && (
          <button type="button" onClick={show}
            className="rounded-xl border border-border bg-card px-3 py-2 text-xs text-card-foreground shadow-lg">
            Season’s greetings from Dhreeti Clinic. View card
          </button>
        )}
        <div role="group" aria-label="Seasonal effects"
          className="flex items-center rounded-full border border-border bg-card text-xs text-card-foreground shadow-md">
          <button type="button" className={btn} onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play animation" : "Pause animation"}>
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button type="button" className={btn} onClick={show}>
            <Gift className="h-4 w-4" /> Greeting card
          </button>
          <button type="button" className={btn} aria-label="Hide seasonal effects"
            onClick={() => { store.set("localStorage", HIDE_KEY, seasonId()); setHidden(true); }}>
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      {open && <GreetingCard onClose={() => setOpen(false)} />}
    </div>
  );
}
