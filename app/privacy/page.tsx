import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — LaunchDesk",
  description: "How LaunchDesk collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <div className="wrap section" style={{ maxWidth: 720, borderTop: "none" }}>
      <div className="eyebrow">Legal</div>
      <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 34 }}>Privacy Policy</h1>
      <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Last updated: [DATE]</p>

      <div style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.8 }}>
        <p>
          This policy explains what data LaunchDesk (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you use
          this site, and how it&apos;s used.
        </p>

        <h2 style={headingStyle}>Information we collect</h2>
        <ul>
          <li><strong>Account data:</strong> your email address and a hashed (never plaintext) password.</li>
          <li><strong>Content you submit:</strong> any URL or business idea you enter, used to generate a brand kit.</li>
          <li><strong>Billing data:</strong> if you subscribe, Stripe processes and stores your payment details directly — we never see or store your card number.</li>
        </ul>

        <h2 style={headingStyle}>How we use it</h2>
        <p>
          To operate your account, generate brand kits (your input is sent to Anthropic&apos;s Claude API for
          processing), manage billing through Stripe, and maintain the security of the service.
        </p>

        <h2 style={headingStyle}>Third parties</h2>
        <p>
          We share data only with the vendors needed to run the service: Anthropic (AI generation), Stripe
          (payments), and our hosting/database provider. We don&apos;t sell your data.
        </p>

        <h2 style={headingStyle}>Cookies</h2>
        <p>
          We use a single session cookie to keep you signed in. It&apos;s required for the site to function
          and isn&apos;t used for advertising or tracking.
        </p>

        <h2 style={headingStyle}>Your rights</h2>
        <p>
          You can request a copy or deletion of your account data at any time by contacting us at
          [CONTACT EMAIL].
        </p>

        <h2 style={headingStyle}>Changes</h2>
        <p>We&apos;ll update the &ldquo;last updated&rdquo; date above if this policy changes materially.</p>

        <p style={{ marginTop: 32, fontSize: 13 }}>
          This is a starting-point draft, not legal advice — have it reviewed by a lawyer before relying on
          it, particularly for GDPR/CCPA compliance if you have EU or California users.
        </p>
      </div>

      <p style={{ marginTop: 32 }}><Link href="/">&larr; Back to LaunchDesk</Link></p>
    </div>
  );
}

const headingStyle = {
  fontFamily: "var(--font-display)",
  fontWeight: 400 as const,
  fontSize: 20,
  color: "var(--text)",
  margin: "28px 0 10px",
};
