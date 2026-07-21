"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroConsole() {
  const [input, setInput] = useState("");
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    router.push(`/signup?prefill=${encodeURIComponent(input.trim())}`);
  }

  return (
    <div className="console">
      <div className="console-bar">
        <span className="console-dot" />
        <span className="console-dot" />
        <span className="console-dot" />
        <span>brand-extract.sh</span>
      </div>
      <div className="console-body">
        <form className="console-form" onSubmit={submit}>
          <span className="console-prompt">$</span>
          <input
            className="console-input"
            placeholder="yourwebsite.com or a one-line idea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Business URL or idea"
          />
          <button type="submit" className="btn btn-primary">
            Run
          </button>
        </form>
        <div className="console-out">
          <span className="k">→</span> pulls brand, audience, and voice<br />
          <span className="k">→</span> drafts ad copy and captions<br />
          <span className="k">→</span> wires up checkout
        </div>
      </div>
    </div>
  );
}
