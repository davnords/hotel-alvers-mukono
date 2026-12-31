"use client";

// Countdown to midnight in Uganda, then a New Year greeting. Shown only by the New Year theme (src/app/newyear.css).
import { useEffect, useState } from "react";
import { MIDNIGHT, NEW_YEAR, isNewYear } from "@/lib/season";

const two = (n: number) => String(Math.floor(n)).padStart(2, "0");

export default function NewYearGreeting() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(isNewYear() ? Math.max(0, Date.parse(MIDNIGHT) - Date.now()) : null);
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  if (left === null) return null;
  const s = Math.ceil(left / 1000);

  return (
    <section aria-label="New Year greeting" className="nye-greeting">
      <div className="nye-card">
        {s > 0 ? (
          <>
            <h2>{NEW_YEAR} arrives in Mukono in</h2>
            <div className="nye-clock" role="timer">
              <span><b>{two(s / 3600)}</b> hours</span>
              <span><b>{two((s / 60) % 60)}</b> minutes</span>
              <span><b>{two(s % 60)}</b> seconds</span>
            </div>
          </>
        ) : (
          <h2 className="nye-big">Happy New Year!</h2>
        )}
        <p>Thank you to everyone who stayed, dined and celebrated with us in {NEW_YEAR - 1}. All of us at Hotel Alvers wish you a joyful {NEW_YEAR}.</p>
      </div>
    </section>
  );
}
