import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/current-user";

const SYSTEM_PROMPT = `You are a brand strategist. Given a business URL or a short idea description, infer (or invent, if it's just an idea) a plausible brand and return ONLY valid JSON, no markdown fences, matching exactly this shape:
{
  "brandName": string,
  "tagline": string,
  "audience": string,
  "voice": string,
  "adHeadlines": [string, string, string],
  "socialCaptions": [string, string, string]
}`;

export async function POST(req: NextRequest) {
  const session = getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const { input } = await req.json();
  if (!input || typeof input !== "string" || input.trim().length < 3) {
    return NextResponse.json({ error: "Give me a URL or a short idea." }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: input.trim() }],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json({ error: `Anthropic API error: ${text}` }, { status: 502 });
  }

  const data = await res.json();
  const raw = data.content?.find((b: any) => b.type === "text")?.text ?? "{}";

  try {
    const brandKit = JSON.parse(raw);
    return NextResponse.json({ brandKit });
  } catch {
    return NextResponse.json({ error: "Model returned unparseable output. Try again." }, { status: 502 });
  }
}
