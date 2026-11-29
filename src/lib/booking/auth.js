// Admin login with two levels:
//   • Staff       – daily work: bookings, enquiries, rooms & prices, photos, hotel info.
//   • Superadmin  – everything staff can do, plus: set/reset the staff password, change the
//                   superadmin password, overbook (override availability) and permanently delete.
//
// Passwords are stored hashed (scrypt) in the database and changed in /admin → "Password".
// Start / emergency:
//   ADMIN_PASSWORD (Vercel)          – works as the superadmin password until a superadmin
//                                      password has been set in /admin.
//   ADMIN_RECOVERY_PASSWORD (Vercel) – optional master key: always logs in as superadmin.
//                                      Use it if the superadmin password is forgotten.
// The login is remembered with a signed cookie for 7 days. Changing a password logs out
// everyone who used the old one.
import crypto from "crypto";
import { query } from "./db";

export const COOKIE = "ba_admin";
const MAX_AGE = 7 * 24 * 3600;
export const MIN_PASSWORD_LENGTH = 10;

function secret() {
  return (process.env.ADMIN_SESSION_SECRET || "") + "|" + (process.env.ADMIN_PASSWORD || "") + "|alvers-admin";
}
function sign(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}
function safeEqualText(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pw, salt, 32).toString("hex");
  return `scrypt$${salt}$${hash}`;
}
function verifyHash(pw, stored) {
  if (!stored || !stored.startsWith("scrypt$")) return false;
  const [, salt, hash] = stored.split("$");
  const calc = crypto.scryptSync(pw, salt, 32);
  const want = Buffer.from(hash, "hex");
  return want.length === calc.length && crypto.timingSafeEqual(calc, want);
}

export async function authState() {
  const { rows } = await query(
    "SELECT key, value FROM ba_settings WHERE key IN ('auth_super_hash','auth_staff_hash','auth_super_ver','auth_staff_ver')"
  );
  const m = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return {
    superHash: m.auth_super_hash || "",
    staffHash: m.auth_staff_hash || "",
    superVer: m.auth_super_ver || "0",
    staffVer: m.auth_staff_ver || "0",
  };
}

// Returns "super", "staff" or null.
export async function checkLogin(pw) {
  if (typeof pw !== "string" || !pw) return null;
  const a = await authState();
  if (process.env.ADMIN_RECOVERY_PASSWORD && safeEqualText(pw, process.env.ADMIN_RECOVERY_PASSWORD)) return "super";
  if (a.superHash) {
    if (verifyHash(pw, a.superHash)) return "super";
  } else if (process.env.ADMIN_PASSWORD && safeEqualText(pw, process.env.ADMIN_PASSWORD)) {
    return "super";
  }
  if (a.staffHash && verifyHash(pw, a.staffHash)) return "staff";
  return null;
}

// Is `pw` the current password of `role`? (used before changing your own password)
export async function isCurrentPassword(role, pw) {
  if (typeof pw !== "string" || !pw) return false;
  const a = await authState();
  if (role === "super") {
    if (process.env.ADMIN_RECOVERY_PASSWORD && safeEqualText(pw, process.env.ADMIN_RECOVERY_PASSWORD)) return true;
    return a.superHash ? verifyHash(pw, a.superHash) : !!process.env.ADMIN_PASSWORD && safeEqualText(pw, process.env.ADMIN_PASSWORD);
  }
  return verifyHash(pw, a.staffHash);
}

export async function setPassword(role, pw) {
  const a = await authState();
  const keyHash = role === "super" ? "auth_super_hash" : "auth_staff_hash";
  const keyVer = role === "super" ? "auth_super_ver" : "auth_staff_ver";
  const nextVer = String(Number(role === "super" ? a.superVer : a.staffVer) + 1);
  for (const [k, v] of [[keyHash, hashPassword(pw)], [keyVer, nextVer]]) {
    await query(
      "INSERT INTO ba_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
      [k, v]
    );
  }
}

export async function createSessionValue(role) {
  const a = await authState();
  const ver = role === "super" ? a.superVer : a.staffVer;
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  return `${exp}.${role}.${sign(`${exp}.${role}.${ver}`)}`;
}

// Returns the logged-in role ("super" / "staff") or null.
export async function getRole(request) {
  const v = request.cookies.get(COOKIE)?.value;
  if (!v) return null;
  const [exp, role, sig] = v.split(".");
  if (!exp || !sig || (role !== "super" && role !== "staff") || Number(exp) < Date.now() / 1000) return null;
  const a = await authState();
  const good = sign(`${exp}.${role}.${role === "super" ? a.superVer : a.staffVer}`);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  return role;
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: MAX_AGE,
};
