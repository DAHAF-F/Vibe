import Link from "next/link";

export default function NotFound() {
  return (
    <div className="auth-shell">
      <div className="auth-card" style={{ textAlign: "center" }}>
        <div className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>404</div>
        <h1>This page didn&apos;t launch</h1>
        <p className="sub">There&apos;s nothing at this URL. It may have moved or never existed.</p>
        <Link href="/" className="btn btn-primary" style={{ justifyContent: "center" }}>
          Back to LaunchDesk
        </Link>
      </div>
    </div>
  );
}
