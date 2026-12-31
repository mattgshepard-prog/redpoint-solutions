// @ts-nocheck
"use client";

import { useState } from "react";
import SiteFooter from "../../components/SiteFooter";
import DealsHeader from "../DealsHeader";

export default function UnsubscribeClient({ code }) {
  const valid = /^[a-f0-9]{20}$/.test(code);
  const [status, setStatus] = useState(valid ? "ready" : "bad");

  const go = async () => {
    setStatus("sending");
    try {
      const r = await fetch(`/api/buyer-unsubscribe?c=${code}`, { method: "POST" });
      setStatus(r.ok ? "done" : r.status === 404 ? "bad" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <DealsHeader />
      <main id="main-content" style={{ background: "var(--bg)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 600, color: "var(--cream)", marginBottom: 16 }}>
            {status === "done" ? "You're off the list." : "Stop hearing from us?"}
          </h1>
          <div role="status" aria-live="polite" style={{ color: "rgba(232,226,214,0.8)", lineHeight: 1.7 }}>
            {status === "done" && <p>We won&apos;t email or text you again.</p>}
            {status === "bad" && <p>This link is incomplete. Reply &ldquo;unsubscribe&rdquo; to the email you got and we&apos;ll take you off.</p>}
            {status === "error" && <p>That didn&apos;t go through. Please try again, or reply &ldquo;unsubscribe&rdquo; to the email you got.</p>}
            {(status === "ready" || status === "sending") && <p>Press the button and Redpoint Home Solutions won&apos;t email or text you again.</p>}
          </div>
          {["ready", "sending", "error"].includes(status) && (
            <button
              type="button"
              onClick={go}
              disabled={status === "sending"}
              style={{ marginTop: 24, padding: "15px 32px", background: "linear-gradient(135deg, var(--warm), var(--warm-dark))", color: "var(--bg)", border: "none", borderRadius: 10, fontSize: "1rem", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}
            >
              {status === "sending" ? "Working..." : "Unsubscribe"}
            </button>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
