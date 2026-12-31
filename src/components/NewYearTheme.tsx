"use client";

// Fireworks behind the page, drifting mirror-ball light, a bottle to pop and an on/off button.
// Styles: src/app/newyear.css. Dates: src/lib/season.ts.
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NEW_YEAR, isNewYear } from "@/lib/season";

const STORE = "alvers-fireworks-off";
const COLORS = ["#f6c65b", "#ff8a3d", "#2fd3bd", "#ff5c93", "#fff3dc"];
const WISHES = [
  `🥂 Cheers to ${NEW_YEAR} from all of us at Hotel Alvers!`,
  "🎆 Tap anywhere on the page to launch a firework!",
  "🎉 Webale nnyo! Thank you for being our guest!",
  "✨ May your new year be full of good food and good company!",
];

type Rocket = { x: number; y: number; top: number; v: number; color: string };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string };
type Paper = { x: number; y: number; vx: number; vy: number; spin: number; life: number; color: string };

const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export default function NewYearTheme() {
  const path = usePathname() || "/";
  const admin = path.startsWith("/admin");
  const [on, setOn] = useState(false);
  const [moving, setMoving] = useState(false);
  const [wish, setWish] = useState("");
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const paper = useRef<Paper[]>([]);
  const count = useRef(0);

  // Checked every 20 seconds, so a page left open also returns to the ordinary design on time
  useEffect(() => {
    const check = () => {
      const active = isNewYear() && !admin;
      setOn(active);
      document.documentElement.classList.toggle("nye", active);
    };
    check();
    let off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { off = off || localStorage.getItem(STORE) === "1"; } catch {}
    setMoving(!off);
    const t = setInterval(check, 20000);
    return () => clearInterval(t);
  }, [admin]);

  useEffect(() => {
    document.documentElement.classList.toggle("nye-calm", on && !moving);
  }, [on, moving]);

  useEffect(() => {
    const b = back.current, f = front.current;
    const g = b?.getContext("2d"), top = f?.getContext("2d");
    if (!on || !moving || !b || !f || !g || !top) return;
    let w = 0, h = 0, raf = 0, last = performance.now(), next = 0.2, clock = 0, dirty = false;
    let rockets: Rocket[] = [], sparks: Spark[] = [];
    const lights = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: 5 + Math.random() * 13, v: 0.012 + Math.random() * 0.02, p: Math.random() * 6.3, c: pick() }));

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      for (const [c, x] of [[b, g], [f, top]] as const) { c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); }
    };
    const burst = (x: number, y: number, color: string) => {
      if (sparks.length > 700) return;
      const n = w < 700 ? 54 : 90, power = Math.min(330, 150 + w * 0.12) * (0.7 + Math.random() * 0.5), ring = Math.random() < 0.3, second = pick();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + Math.random() * 0.1, v = power * (ring ? 0.95 : Math.sqrt(Math.random()));
        const max = 1.1 + Math.random() * 0.9;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max, color: i % 3 ? color : second });
      }
    };
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; clock += dt;
      g.clearRect(0, 0, w, h);
      for (const l of lights) {
        l.x += l.v * dt;
        if (l.x > 1.05) l.x = -0.05;
        g.globalAlpha = 0.1 + 0.12 * Math.sin(clock * 1.3 + l.p) ** 2;
        g.fillStyle = l.c;
        g.beginPath(); g.ellipse(l.x * w, l.y * h, l.r * 1.4, l.r, 0.3, 0, 6.3); g.fill();
      }
      if ((next -= dt) < 0) {
        next = 0.35 + Math.random() * 0.8;
        rockets.push({ x: w * (0.08 + Math.random() * 0.84), y: h * 0.75, top: h * (0.1 + Math.random() * 0.28), v: h * 0.75, color: pick() });
      }
      g.lineCap = "round"; g.globalAlpha = 0.9; g.lineWidth = 2.5;
      rockets = rockets.filter((r) => {
        r.y -= r.v * dt;
        g.strokeStyle = r.color;
        g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x, r.y + 22); g.stroke();
        if (r.y > r.top) return true;
        burst(r.x, r.y, r.color);
        return false;
      });
      sparks = sparks.filter((p) => (p.life -= dt) > 0);
      const drag = Math.exp(-1.7 * dt);
      for (const p of sparks) {
        p.vx *= drag; p.vy = p.vy * drag + 70 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = Math.min(1, (p.life / p.max) * 1.4);
        g.strokeStyle = p.color; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.07, p.y - p.vy * 0.07); g.stroke();
      }
      g.globalAlpha = 1;
      if (dirty) { top.clearRect(0, 0, w, h); dirty = false; }
      paper.current = paper.current.filter((p) => (p.life -= dt) > 0 && p.y < h + 20);
      for (const p of paper.current) {
        dirty = true;
        p.vx *= Math.exp(-0.9 * dt); p.vy = Math.min(190, p.vy + 620 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        const a = p.spin * p.life;
        top.save(); top.translate(p.x, p.y); top.rotate(a); top.scale(1, Math.cos(a * 1.7));
        top.fillStyle = p.color; top.fillRect(-5, -4, 10, 8); top.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    const tap = (e: PointerEvent) => burst(e.clientX, e.clientY, pick());
    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointerdown", tap, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); window.removeEventListener("pointerdown", tap); };
  }, [on, moving]);

  useEffect(() => {
    if (!wish) return;
    const t = setTimeout(() => setWish(""), 5000);
    return () => clearTimeout(t);
  }, [wish]);

  if (!on) return null;

  const toggle = () => {
    try { localStorage.setItem(STORE, moving ? "1" : "0"); } catch {}
    paper.current = [];
    setMoving(!moving);
  };
  const pop = () => {
    setWish(WISHES[count.current++ % WISHES.length]);
    if (!moving) return;
    const power = Math.max(700, window.innerHeight * 1.15);
    for (let i = 0; i < 130; i++) {
      const a = Math.PI * (1.08 + Math.random() * 0.42), v = power * (0.35 + Math.random() * 0.75);
      paper.current.push({ x: window.innerWidth - 44, y: window.innerHeight - 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v, spin: 3 + Math.random() * 6, life: 5, color: COLORS[i % COLORS.length] });
    }
  };

  return (
    <>
      {moving && (
        <>
          <canvas ref={back} className="nye-sky" aria-hidden="true" />
          <canvas ref={front} className="nye-paper" aria-hidden="true" />
        </>
      )}
      <button type="button" className="nye-btn nye-toggle" onClick={toggle} aria-pressed={moving}>
        <span aria-hidden="true">🎆</span><span className="nye-toggle-text">{moving ? "Stop fireworks" : "Start fireworks"}</span>
      </button>
      <button type="button" className={`nye-btn nye-bottle ${path === "/" ? "" : "max-md:!hidden"}`} onClick={pop} aria-label="Pop a bottle for the New Year">
        <span aria-hidden="true">🍾</span>
      </button>
      <div role="status">{wish && <p className="nye-wish">{wish}</p>}</div>
    </>
  );
}
