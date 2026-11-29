// POST = log in (staff or superadmin password), DELETE = log out.
import { NextResponse } from "next/server";
import { checkLogin, createSessionValue, COOKIE, cookieOptions } from "@/lib/booking/auth";

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch {}
  let role = null;
  try {
    role = await checkLogin(body.password);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not check the password (database not reachable)." }, { status: 500 });
  }
  if (!role) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true, role });
  res.cookies.set(COOKIE, await createSessionValue(role), cookieOptions);
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
