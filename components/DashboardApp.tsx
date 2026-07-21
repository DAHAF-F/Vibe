"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type BrandKit = {
  brandName: string;
  tagline: string;
  audience: string;
  voice: string;
  adHeadlines: string[];
  socialCaptions: string[];
};

export default function DashboardApp({
  email,
  plan,
  prefill,
  justUpgraded,
}: {
  email: string;
  plan: "free" | "pro";
  prefill: string;
  justUpgraded: boolean;
}) {
  const router = useRouter();
  const [input, setInput] = useState(prefill);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [kit, setKit] = useState<BrandKit | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    if (prefill) generate(prefill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function generate(value: string) {
    if (!value.trim()) return;
    setLoading(true);
    setError("");
    setKit(null);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ input: value.trim() }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Generation failed.");
      return;
    }
    setKit(data.brandKit);
  }

  async function upgrade() {
    setCheckoutLoading(true);
    const res = await fetch("/api/checkout", { method: "POST" });
    const data = await res.json();
    setCheckoutLoading(false);
    if (data.url) window.location.href = data.url;
    else setError(data.error || "Could not start checkout.");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <>
      <header className="wrap dash-nav">
        <div className="nav-mark">launch<span>desk</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span className={`plan-badge ${plan}`}>{plan}</span>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{email}</span>
          <button className="btn btn-ghost" onClick={logout}>Sign out</button>
        </div>
      </header>

      <main className="wrap dash-grid">
        <section>
          <div className="eyebrow">Brand extractor</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 28, margin: "8px 0 20px" }}>
            Drop a URL or an idea
          </h1>
          <form
            className="console-form"
            onSubmit={(e) => {
              e.preventDefault();
              generate(input);
            }}
          >
            <input
              className="console-input"
              placeholder="yourwebsite.com or a one-line idea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Running…" : "Run"}
            </button>
          </form>

          {justUpgraded && (
            <p style={{ color: "var(--success)", fontSize: 14, marginTop: 16 }}>
              You&apos;re on Pro now — thanks for upgrading.
            </p>
          )}
          {error && <div className="form-error" style={{ marginTop: 16 }}>{error}</div>}

          {kit && (
            <div className="result-grid">
              <div className="result-row">
                <div className="label">Brand</div>
                <div className="value"><strong>{kit.brandName}</strong> — {kit.tagline}</div>
              </div>
              <div className="result-row">
                <div className="label">Audience</div>
                <div className="value">{kit.audience}</div>
              </div>
              <div className="result-row">
                <div className="label">Voice</div>
                <div className="value">{kit.voice}</div>
              </div>
              <div className="result-row">
                <div className="label">Ad headlines</div>
                <div className="value">
                  <ul className="result-list">
                    {kit.adHeadlines.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              </div>
              <div className="result-row">
                <div className="label">Captions</div>
                <div className="value">
                  <ul className="result-list">
                    {kit.socialCaptions.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>

        <aside className="card">
          <span className="tag">{plan === "pro" ? "Your plan" : "Upgrade"}</span>
          <h3>{plan === "pro" ? "Pro — active" : "Save your brand kits"}</h3>
          <p>
            {plan === "pro"
              ? "Thanks for being a Pro subscriber. Generation is unlimited and prioritized."
              : "Pro saves every brand kit you generate and skips the queue. $29/month, cancel anytime."}
          </p>
          {plan !== "pro" && (
            <button className="btn btn-primary" onClick={upgrade} disabled={checkoutLoading} style={{ marginTop: 8 }}>
              {checkoutLoading ? "Redirecting…" : "Upgrade to Pro"}
            </button>
          )}
        </aside>
      </main>
    </>
  );
}
