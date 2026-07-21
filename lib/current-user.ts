import { cookies } from "next/headers";
import { verifySessionToken } from "./session";

export function getCurrentSession() {
  const token = cookies().get("session")?.value;
  return verifySessionToken(token);
}
