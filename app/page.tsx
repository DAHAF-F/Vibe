import Link from "next/link";
import HeroConsole from "@/components/HeroConsole";

export default function Home() {
  return (
    <>
      <header className="wrap nav">
        <div className="nav-mark">launch<span>desk</span></div>
        <nav className="nav-links">
          <Link href="#how">How it works</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="/login">Sign in</Link>
          <Link href="/signup" className="btn btn-primary">Start free</Link>
        </nav>
      </header>

      <section className="wrap hero">
        <div className="eyebrow">Idea → live business</div>
        <h1>Give it a URL. Get back a business.</h1>
        <p className="lede">
          LaunchDesk reads your site or your idea, drafts your brand and ad copy with AI,
          and hands you a checkout link — in the time it takes to read this sentence twice.
        </p>
        <HeroConsole />
      </section>

      <section id="how" className="wrap section">
        <div className="section-head">
          <div className="eyebrow">How it works</div>
          <h2>Three real steps, not a demo video</h2>
          <p>Every step below is a working feature, not a mockup.</p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-index">01</div>
            <h3>Drop a URL or an idea</h3>
            <p>Paste a live site or describe the business you want to start.</p>
          </div>
          <div className="step">
            <div className="step-index">02</div>
            <h3>Claude drafts the brand kit</h3>
            <p>Tagline, audience, voice, ad headlines, and social captions — generated, not templated.</p>
          </div>
          <div className="step">
            <div className="step-index">03</div>
            <h3>Turn on checkout</h3>
            <p>Upgrade and your Stripe subscription is live immediately.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="wrap section">
        <div className="section-head">
          <div className="eyebrow">Pricing</div>
          <h2>Start free. Upgrade when it earns its keep.</h2>
        </div>
        <div className="cards">
          <div className="card">
            <span className="tag">Free</span>
            <h3>Try it</h3>
            <div className="price">$0</div>
            <ul>
              <li>Unlimited brand-kit drafts</li>
              <li>Ad headlines &amp; captions</li>
              <li>No card required</li>
            </ul>
          </div>
          <div className="card">
            <span className="tag">Pro</span>
            <h3>Run it</h3>
            <div className="price">$29/mo</div>
            <ul>
              <li>Everything in Free</li>
              <li>Saved brand kits</li>
              <li>Priority generation</li>
            </ul>
          </div>
          <div className="card">
            <span className="tag">Agency</span>
            <h3>Scale it</h3>
            <div className="price">Contact</div>
            <ul>
              <li>Multiple client workspaces</li>
              <li>Shared billing</li>
              <li>Direct support</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="final-cta wrap">
        <h2>Your idea is one line away from a brand kit.</h2>
        <Link href="/signup" className="btn btn-primary">Start free</Link>
      </section>

      <footer className="wrap footer">
        <span>© 2026 LaunchDesk</span>
        <span style={{ display: "flex", gap: 16 }}>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </span>
      </footer>
    </>
  );
}
