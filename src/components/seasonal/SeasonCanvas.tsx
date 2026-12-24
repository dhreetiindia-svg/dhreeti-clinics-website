import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; p: number };
type Gift = { x: number; y: number; life: number };

function drawSanta(c: CanvasRenderingContext2D, x: number, y: number, t: number) {
  const box = (color: string, bx: number, by: number, w: number, h: number) => {
    c.fillStyle = color;
    c.fillRect(x + bx, y + by, w, h);
  };
  const dot = (color: string, dx: number, dy: number, r: number) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    c.fill();
  };
  const step = Math.sin(t / 110) * 4;
  box("#3b2a22", -6 + step, -6, 6, 6); // boots
  box("#3b2a22", 3 - step, -6, 6, 6);
  dot("#8a5a33", -11, -20, 8); // sack
  box("#c62f3b", -7, -23, 17, 18); // coat
  box("#ffffff", -7, -13, 17, 3); // belt
  dot("#f1c7a5", 3, -28, 6); // face
  dot("#ffffff", 5, -23, 5); // beard
  c.fillStyle = "#c62f3b"; // hat
  c.beginPath();
  c.moveTo(x - 3, y - 32);
  c.lineTo(x + 10, y - 32);
  c.lineTo(x - 7, y - 42);
  c.fill();
  dot("#ffffff", -7, -42, 2.5);
}

export default function SeasonCanvas({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) wake.current();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    let w = 0, h = 0, raf = 0, last = 0, santaX = -40, drop = 0;
    let flakes: Flake[] = [];
    let gifts: Gift[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: w < 640 ? 22 : 55 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1 + Math.random() * 2.2, p: Math.random() * 6,
      }));
    };

    const frame = (now: number) => {
      raf = 0;
      if (pausedRef.current) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 32) return; // about 30 fps
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      c.clearRect(0, 0, w, h);

      for (const f of flakes) {
        f.y += (12 + f.r * 10) * dt;
        f.x += Math.sin(now / 1400 + f.p) * 8 * dt;
        if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
        c.fillStyle = `rgba(125,170,215,${0.25 + f.r * 0.12})`;
        c.beginPath();
        c.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        c.fill();
      }

      // Santa rests while someone is filling in a form.
      if (document.activeElement?.matches("input, textarea, select")) return;
      santaX += 55 * dt;
      if (santaX > w + 200) santaX = -40; // short break between runs
      drop += dt;
      if (drop > 2.5 && santaX > 0 && santaX < w) {
        gifts.push({ x: santaX - 20, y: h - 24, life: 1 });
        drop = 0;
      }
      gifts = gifts.filter((g) => (g.life -= dt / 2) > 0);
      for (const g of gifts) {
        g.y = Math.min(h - 10, g.y + 30 * dt);
        c.globalAlpha = g.life;
        c.fillStyle = "#1f8a5b";
        c.fillRect(g.x, g.y, 9, 9);
        c.fillStyle = "#f2c14e";
        c.fillRect(g.x + 3.5, g.y, 2, 9);
      }
      c.globalAlpha = 0.9;
      drawSanta(c, santaX, h - 3, now);
      c.globalAlpha = 1;
    };

    wake.current = () => {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    resize();
    window.addEventListener("resize", resize);
    if (!pausedRef.current) wake.current();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full print:hidden" />
  );
}
