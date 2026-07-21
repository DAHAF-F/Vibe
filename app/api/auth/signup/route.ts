import { NextRequest, NextResponse } from "next/server";
import { createUser } from "@/lib/users";
import { createSessionToken } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { email, password, company } = await req.json();

  // Honeypot: a hidden field real users never fill. Any value here means
  // the request skipped the browser form (a bot), so reject it quietly
  // rather than revealing that it was detected.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  if (!email || !password || password.length < 8) {
    return NextResponse.json(
      { error: "Email and an 8+ character password are required." },
      { status: 400 }
    );
  }

  try {
    const user = await createUser(email, password);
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
  } catch (err: any) {
    const status = err.message?.includes("already exists") ? 409 : 500;
    return NextResponse.json({ error: err.message }, { status });
  }
}
