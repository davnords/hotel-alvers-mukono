"use client";

// Falling snow, Santa's sleigh, a present to open and an on/off button. Styles: src/app/christmas.css
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isChristmas } from "@/lib/season";

const STORE = "alvers-snow-off";
const WISHES = [
  "🎄 Merry Christmas from all of us at Hotel Alvers!",
  "⭐ Wishing you joy, peace and good food this season!",
  "🎅 Ho ho ho! Thank you for visiting us!",
  "❄️ Snow in Mukono? Only on our website!",
];

type Flake = { x: number; y: number; r: number; v: number; sway: number; phase: number; spin: number; star: boolean };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };

export default function ChristmasTheme() {
  const path = usePathname() || "/";
  const admin = path.startsWith("/admin");
  const [on, setOn] = useState(false);
  const [moving, setMoving] = useState(false);
  const [wish, setWish] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const count = useRef(0);

  useEffect(() => {
    const active = isChristmas() && !admin;
    setOn(active);
    document.documentElement.classList.toggle("xmas", active);
    let off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { off = off || localStorage.getItem(STORE) === "1"; } catch {}
    setMoving(!off);
  }, [admin]);

  useEffect(() => {
    document.documentElement.classList.toggle("xmas-calm", on && !moving);
  }, [on, moving]);

  useEffect(() => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!on || !moving || !c || !g) return;
    let w = 0, h = 0, raf = 0, last = performance.now();
    let flakes: Flake[] = [];
    const make = (anywhere: boolean): Flake => {
      const star = Math.random() < 0.3;
      const r = star ? 5 + Math.random() * 5 : 1.5 + Math.random() * 3;
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : -12, r, v: 22 + r * 7 + Math.random() * 18, sway: 8 + Math.random() * 20, phase: Math.random() * 6.3, spin: Math.random() - 0.5, star };
    };
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      const widthChanged = w !== window.innerWidth;
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * d; c.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      if (widthChanged) flakes = Array.from({ length: Math.round(Math.min(110, Math.max(28, w / 12))) }, () => make(true));
    };
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      g.clearRect(0, 0, w, h);
      g.lineCap = "round";
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.v * dt;
        f.phase += dt;
        if (f.y > h + 12) { flakes[i] = make(false); continue; }
        const x = f.x + Math.sin(f.phase) * f.sway;
        if (f.star) {
          g.beginPath();
          for (let k = 0; k < 3; k++) {
            const a = f.phase * f.spin + (k * Math.PI) / 3;
            const dx = Math.cos(a) * f.r, dy = Math.sin(a) * f.r;
            g.moveTo(x - dx, f.y - dy);
            g.lineTo(x + dx, f.y + dy);
          }
          // A blue edge keeps the white flakes visible on light backgrounds
          g.strokeStyle = "rgba(104,160,196,.75)"; g.lineWidth = 3; g.stroke();
          g.strokeStyle = "#fff"; g.lineWidth = 1.5; g.stroke();
        } else {
          g.beginPath();
          g.arc(x, f.y, f.r, 0, 6.3);
          g.fillStyle = "rgba(208,229,242,.95)"; g.fill();
        }
      }
      sparks.current = sparks.current.filter((p) => (p.life -= dt) > 0);
      for (const p of sparks.current) {
        p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = Math.min(1, p.life);
        g.fillStyle = p.color;
        g.fillRect(p.x - 4, p.y - 4, 8, 8);
      }
      g.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    size();
    window.addEventListener("resize", size);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, [on, moving]);

  useEffect(() => {
    if (!wish) return;
    const t = setTimeout(() => setWish(""), 5000);
    return () => clearTimeout(t);
  }, [wish]);

  if (!on) return null;

  const toggle = () => {
    try { localStorage.setItem(STORE, moving ? "1" : "0"); } catch {}
    setMoving(!moving);
  };
  const open = () => {
    setWish(WISHES[count.current++ % WISHES.length]);
    if (!moving) return;
    const colors = ["#c8102e", "#f3c65b", "#2f8f57", "#ffffff", "#4aa3ff"];
    for (let i = 0; i < 70; i++) {
      const a = Math.PI + Math.random() * (Math.PI / 2 + 0.2), v = 250 + Math.random() * 550;
      sparks.current.push({ x: window.innerWidth - 44, y: window.innerHeight - 50, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1.2 + Math.random(), color: colors[i % colors.length] });
    }
  };

  return (
    <>
      {moving && (
        <>
          <canvas ref={canvas} className="xmas-snow" aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 60, pointerEvents: "none" }} />
          <div className="xmas-sleigh" aria-hidden="true">
            <span>🦌</span><span>🦌</span><span>🦌</span><span className="santa"><i>🎅</i>🛷</span>
          </div>
        </>
      )}
      <button type="button" className="xmas-btn xmas-toggle" onClick={toggle} aria-pressed={moving}>
        <span aria-hidden="true">❄️</span><span className="xmas-toggle-text">{moving ? "Stop snow" : "Let it snow"}</span>
      </button>
      <button type="button" className={`xmas-btn xmas-gift ${path === "/" ? "" : "max-md:!hidden"}`} onClick={open} aria-label="Open a Christmas present">
        <span aria-hidden="true">🎁</span>
      </button>
      <div role="status">{wish && <p className="xmas-wish">{wish}</p>}</div>
    </>
  );
}
