import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/current-user";
import { findUser } from "@/lib/users";
import DashboardApp from "@/components/DashboardApp";

// Private/user-specific page — keep it out of search results even though
// robots.ts already disallows /dashboard (defense in depth).
export const metadata: Metadata = {
  title: "Dashboard — LaunchDesk",
  robots: { index: false, follow: false },
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { prefill?: string; upgraded?: string };
}) {
  const session = getCurrentSession();
  if (!session) redirect("/login");

  // Look up the live plan rather than trusting the (possibly stale) session
  // cookie, since Stripe's webhook updates the store directly. Fail soft to
  // the cookie's plan if KV isn't reachable, rather than crashing the page.
  const user = await findUser(session.email).catch(() => undefined);

  return (
    <DashboardApp
      email={session.email}
      plan={user?.plan ?? session.plan}
      prefill={searchParams.prefill || ""}
      justUpgraded={searchParams.upgraded === "1"}
    />
  );
}
