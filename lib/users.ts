import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

// Storage: Vercel KV (Redis) over its REST API — plain fetch, no SDK.
// A serverless function's local filesystem is read-only in production,
// so this can't be a JSON file like it was in local dev; KV is the
// lowest-setup persistent store that works on Vercel.
const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;

export type User = { email: string; passwordHash: string; plan: "free" | "pro" };

async function kv(command: unknown[]) {
  if (!KV_URL || !KV_TOKEN) {
    throw new Error(
      "KV_REST_API_URL / KV_REST_API_TOKEN are not set. Add a Vercel KV store to this project (Vercel dashboard → Storage → Create Database → KV → Connect Project)."
    );
  }
  const res = await fetch(KV_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${KV_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV request failed: ${await res.text()}`);
  const data = await res.json();
  return data.result as string | null;
}

async function readAll(): Promise<User[]> {
  const raw = await kv(["GET", "users"]);
  return raw ? JSON.parse(raw) : [];
}

async function writeAll(users: User[]) {
  await kv(["SET", "users", JSON.stringify(users)]);
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  const candidate = scryptSync(password, salt, 64);
  const target = Buffer.from(hash, "hex");
  return candidate.length === target.length && timingSafeEqual(candidate, target);
}

export async function findUser(email: string) {
  const users = await readAll();
  return users.find((u) => u.email === email.toLowerCase());
}

export async function createUser(email: string, password: string): Promise<User> {
  const users = await readAll();
  const normalized = email.toLowerCase();
  if (users.some((u) => u.email === normalized)) {
    throw new Error("An account with that email already exists.");
  }
  const user: User = { email: normalized, passwordHash: hashPassword(password), plan: "free" };
  users.push(user);
  await writeAll(users);
  return user;
}

export async function setUserPlan(email: string, plan: "free" | "pro") {
  const users = await readAll();
  const user = users.find((u) => u.email === email.toLowerCase());
  if (!user) return;
  user.plan = plan;
  await writeAll(users);
}
