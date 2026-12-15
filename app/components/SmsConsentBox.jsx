"use client";
import Link from "next/link";
import { SELLER_SMS_CONSENT, SELLER_SMS_LABEL } from "../lib/smsConsent";

// REDPOINT_SMS_CONSENT_V1: a separate, unchecked, optional SMS checkbox with the full disclosure
// beside it. Only a checked box with a phone number counts as consent.
export default function SmsConsentBox({ id, checked, onChange }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", margin: "10px 0 16px" }}>
      <input
        id={id}
        type="checkbox"
        checked={!!checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0, accentColor: "#C4956A", cursor: "pointer" }}
      />
      <label htmlFor={id} style={{ fontSize: "0.72rem", lineHeight: 1.6, color: "rgba(232,226,214,0.62)" }}>
        <strong style={{ color: "rgba(232,226,214,0.85)", fontWeight: 600 }}>{SELLER_SMS_LABEL}.</strong>{" "}
        {SELLER_SMS_CONSENT} See our{" "}
        <Link href="/privacy-policy" style={{ color: "rgba(232,226,214,0.8)", textDecoration: "underline" }}>Privacy Policy</Link>{" "}
        and{" "}
        <Link href="/terms" style={{ color: "rgba(232,226,214,0.8)", textDecoration: "underline" }}>Terms</Link>.
      </label>
    </div>
  );
}
