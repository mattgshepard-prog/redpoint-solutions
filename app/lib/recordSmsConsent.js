// Server only. Writes one SMS consent to OverWatch so Avery and Wes may text this number.
// Uses the same OVERWATCH_SUPABASE_URL / OVERWATCH_SUPABASE_KEY as /api/seller-lead.
// Never throws: a failed write is logged and the form still succeeds.
export function toE164(raw) {
  const d = String(raw || "").replace(/\D/g, "");
  if (d.length === 10) return "+1" + d;
  if (d.length === 11 && d.startsWith("1")) return "+" + d;
  return null;
}

export async function recordSmsConsent({ phone, email, name, consentText, sourcePage, ip, source }) {
  const url = process.env.OVERWATCH_SUPABASE_URL;
  const key = process.env.OVERWATCH_SUPABASE_KEY;
  const phoneE164 = toE164(phone);
  if (!url || !key || !phoneE164 || !consentText) {
    console.warn("[sms-consent] not recorded:", { haveUrl: !!url, haveKey: !!key, phoneOk: !!phoneE164 });
    return false;
  }
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/sms_consents`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        phone_e164: phoneE164,
        email: (email || "").trim().toLowerCase() || null,
        name: (name || "").trim() || null,
        entity_slug: "redpoint",
        source: source || "web_form",
        source_page: (sourcePage || "").slice(0, 300) || null,
        consent_text: consentText,
        ip: (ip || "").slice(0, 80) || null,
        consented_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      console.warn("[sms-consent] OverWatch write failed:", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (e) {
    console.warn("[sms-consent] OverWatch write error:", e?.message);
    return false;
  }
}
