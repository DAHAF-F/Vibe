import { NextRequest, NextResponse } from "next/server";
import { findUser, verifyPassword } from "@/lib/users";
import { createSessionToken } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  let user;
  try {
    user = await findUser(email || "");
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }

  if (!user || !verifyPassword(password || "", user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = createSessionToken(user.email, user.plan);
  const res = NextResponse.json({ ok: true });
  res.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
