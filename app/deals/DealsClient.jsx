// @ts-nocheck
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import DealsHeader from "./DealsHeader";
import { BUYER_CONSENT, AREAS, PRICE_RANGES, CONDITIONS } from "../lib/dealsConsent";

const EMPTY = { firstName: "", lastName: "", phone: "", email: "", areas: [], priceRange: "", condition: [], notes: "", consent: false, company: "" };

export default function DealsClient({ code }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [failed, setFailed] = useState("");
  const formRef = useRef(null);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const toggle = (key, v) => set(key, form[key].includes(v) ? form[key].filter((x) => x !== v) : [...form[key], v]);

  const submit = async (e) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "Enter your first name.";
    if (!form.lastName.trim()) errs.lastName = "Enter your last name.";
    if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) errs.phone = "Enter a 10-digit US cell number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Enter a valid email.";
    if (!form.areas.length) errs.areas = "Pick at least one area.";
    if (!form.priceRange) errs.priceRange = "Pick a price range.";
    if (!form.consent) errs.consent = "Check the box so we can text and email you houses.";
    setErrors(errs);
    setFailed("");
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/submit-deals-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, code }),
      });
      if (res.ok) {
        setStatus("sent");
        window.scrollTo({ top: 0 });
        return;
      }
      const out = await res.json().catch(() => ({}));
      setFailed(out.error || "We couldn't save your signup. Please try again.");
    } catch {
      setFailed("We couldn't save your signup. Please try again.");
    }
    setStatus("idle");
  };

  const input = (key, label, props) => (
    <div style={{ marginBottom: 20 }}>
      <label htmlFor={`d-${key}`} style={labelStyle}>{label}</label>
      <input
        id={`d-${key}`}
        data-field={key}
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        aria-required="true"
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `d-${key}-err` : undefined}
        style={inputStyle}
        {...props}
      />
      <Err id={`d-${key}-err`} msg={errors[key]} />
    </div>
  );

  return (
    <>
      <DealsHeader />
      <main id="main-content" style={{ background: "var(--bg)" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "56px 20px 72px" }}>
          {status === "sent" ? (
            <div role="status" style={{ textAlign: "center", padding: "60px 0" }}>
              <h1 style={h1Style}>You&apos;re on the list.</h1>
              <p style={leadStyle}>
                When we have a house that fits what you buy, we&apos;ll text and email it to you. Reply STOP to any text or &ldquo;unsubscribe&rdquo; to any email and we&apos;ll stop.
              </p>
            </div>
          ) : (
            <>
              <div style={{ textAlign: "center", marginBottom: 36 }}>
                <h1 style={h1Style}>Get Redpoint&apos;s off-market houses by text and email.</h1>
                <p style={leadStyle}>Tell us what you buy. We only reach out when we have something that fits.</p>
              </div>

              <form ref={formRef} onSubmit={submit} noValidate aria-label="Buyer signup" className="deals-card">
                <div className="deals-two">
                  {input("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 80 })}
                  {input("lastName", "Last name", { type: "text", autoComplete: "family-name", maxLength: 80 })}
                  {input("phone", "Cell number", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(303) 555-0000", maxLength: 25 })}
                  {input("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@email.com", maxLength: 200 })}
                </div>

                <Choices name="areas" legend="Where do you buy?" hint="Pick all that fit." options={AREAS} selected={form.areas} onPick={(v) => toggle("areas", v)} error={errors.areas} multi />
                <Choices name="priceRange" legend="What's the most you'd pay for a house?" options={PRICE_RANGES} selected={[form.priceRange]} onPick={(v) => set("priceRange", v)} error={errors.priceRange} />
                <Choices name="condition" legend="What condition do you want? (optional)" options={CONDITIONS} selected={form.condition} onPick={(v) => toggle("condition", v)} multi />

                <div style={{ marginBottom: 24 }}>
                  <label htmlFor="d-notes" style={labelStyle}>Anything else we should know? (optional)</label>
                  <textarea id="d-notes" rows={3} maxLength={1500} value={form.notes} onChange={(e) => set("notes", e.target.value)} style={{ ...inputStyle, resize: "vertical" }} />
                </div>

                <div aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="d-company">Leave this empty</label>
                  <input id="d-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set("company", e.target.value)} />
                </div>

                <div style={{ background: "rgba(196,149,106,0.07)", border: `1px solid ${errors.consent ? "#E58A8A" : "rgba(196,149,106,0.3)"}`, borderRadius: 10, padding: "18px 18px", marginBottom: 20 }}>
                  <label htmlFor="d-consent" style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", fontSize: "0.9rem", lineHeight: 1.6, color: "rgba(232,226,214,0.9)" }}>
                    <input
                      id="d-consent"
                      data-field="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      aria-required="true"
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "d-consent-err" : undefined}
                      style={{ marginTop: 3, width: 20, height: 20, accentColor: "#C4956A", flexShrink: 0 }}
                    />
                    <span>{BUYER_CONSENT}</span>
                  </label>
                  <Err id="d-consent-err" msg={errors.consent} />
                </div>

                <button type="submit" disabled={status === "sending"} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, var(--warm), var(--warm-dark))", color: "var(--bg)", border: "none", borderRadius: 10, fontSize: "1.05rem", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>
                  {status === "sending" ? "Signing you up..." : "Sign me up"}
                </button>
                <div role="alert">{failed && <p style={{ ...errStyle, textAlign: "center", marginTop: 12 }}>{failed}</p>}</div>

                <p style={{ fontSize: "0.82rem", color: "rgba(232,226,214,0.7)", textAlign: "center", lineHeight: 1.6, margin: "16px 0 0" }}>
                  Tapping &ldquo;Sign me up&rdquo; is your electronic signature on the agreement above. See our{" "}
                  <Link href="/privacy-policy" style={linkStyle}>Privacy Policy</Link> and <Link href="/terms" style={linkStyle}>Terms</Link>.
                </p>
              </form>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
      <style>{`
        .deals-card { position: relative; background: var(--card-bg); border: 1px solid rgba(232,226,214,0.1); border-radius: 16px; padding: 32px 28px; }
        .deals-two { display: grid; grid-template-columns: 1fr 1fr; column-gap: 16px; }
        @media (max-width: 560px) { .deals-two { grid-template-columns: 1fr; } .deals-card { padding: 24px 18px; } }
        .deals-chip { position: relative; display: inline-flex; }
        .deals-chip input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
        .deals-chip span { padding: 10px 16px; border-radius: 8px; border: 1px solid rgba(232,226,214,0.28); color: rgba(232,226,214,0.88); font-size: 0.92rem; }
        .deals-chip input:checked + span { border-color: var(--warm); background: var(--warm); color: var(--bg); font-weight: 600; }
        .deals-chip input:focus-visible + span { outline: 2px solid var(--cream); outline-offset: 2px; }
        .deals-card input::placeholder { color: rgba(232,226,214,0.5); }
      `}</style>
    </>
  );
}

function Choices({ name, legend, hint, options, selected, onPick, error, multi }) {
  return (
    <fieldset style={{ border: "none", padding: 0, margin: "0 0 24px" }} aria-describedby={error ? `d-${name}-err` : undefined}>
      <legend style={{ ...labelStyle, padding: 0 }}>
        {legend}
        {hint && <span style={{ fontWeight: 400, color: "rgba(232,226,214,0.65)" }}> {hint}</span>}
      </legend>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((opt, i) => (
          <label key={opt} className="deals-chip">
            <input type={multi ? "checkbox" : "radio"} name={`d-${name}`} value={opt} data-field={i === 0 ? name : undefined} checked={selected.includes(opt)} onChange={() => onPick(opt)} />
            <span>{opt}</span>
          </label>
        ))}
      </div>
      <Err id={`d-${name}-err`} msg={error} />
    </fieldset>
  );
}

function Err({ id, msg }) {
  return msg ? <p id={id} role="alert" style={errStyle}>{msg}</p> : null;
}

const h1Style = { fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 2.6rem)", fontWeight: 600, color: "var(--cream)", lineHeight: 1.2, margin: "0 0 14px" };
const leadStyle = { fontSize: "1.05rem", lineHeight: 1.65, color: "rgba(232,226,214,0.78)", margin: 0 };
const labelStyle = { display: "block", fontSize: "0.92rem", fontWeight: 600, color: "rgba(232,226,214,0.92)", marginBottom: 8 };
const errStyle = { color: "#F0A3A3", fontSize: "0.87rem", margin: "8px 0 0" };
const linkStyle = { color: "var(--warm-light)", textDecoration: "underline" };
const inputStyle = { width: "100%", padding: "13px 14px", background: "rgba(232,226,214,0.05)", border: "1px solid rgba(232,226,214,0.28)", borderRadius: 9, color: "var(--cream)", fontSize: "1rem", fontFamily: "'DM Sans', sans-serif" };
