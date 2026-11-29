"use client";
// Phone field where the "+" for the country code is always visible.
// The value passed to onChange always starts with "+" (or is empty).
import s from "./booking.module.css";

export default function PhoneInput({ id = "phone", value, onChange, required }) {
  const shown = String(value || "").replace(/^\+/, "");
  return (
    <div className={s.phoneWrap}>
      <span className={s.phonePlus} aria-hidden="true">+</span>
      <input id={id} type="tel" inputMode="tel" className={`${s.input} ${s.phoneInput}`} required={required}
        placeholder="256 7XX XXX XXX" autoComplete="tel" value={shown}
        onChange={(e) => {
          const v = e.target.value.replace(/^\s*\+/, "");
          onChange(v.trim() ? "+" + v : "");
        }}
        onBlur={() => {
          // A local Ugandan number (07…) is turned into the international form (+256 7…).
          const v = String(value || "").replace(/^\+/, "").trim();
          if (/^0\d/.test(v)) onChange("+256 " + v.slice(1));
        }} />
    </div>
  );
}
