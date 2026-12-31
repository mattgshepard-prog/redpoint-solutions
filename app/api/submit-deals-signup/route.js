// POST /api/submit-deals-signup
//
// Buyer signup from /deals. Saves the signup, the exact consent wording and the buy box in
// OverWatch (rp_buyer_signup), then emails the operator. The save is what counts: if it fails the
// buyer sees an error and can retry. If only the email fails, the signup still stands.

import { Resend } from "resend";
import { BUYER_CONSENT, AREAS, PRICE_RANGES, CONDITIONS } from "../../lib/dealsConsent";
import { toE164 } from "../../lib/recordSmsConsent";
import { overwatchRpc } from "../../lib/overwatchRpc";

export const runtime = "nodejs";

const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, allowed) => (Array.isArray(v) ? allowed.filter((a) => v.includes(a)) : []);

export async function POST(request) {
  let body;
  try {
    body = (await request.json()) || {};
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Hidden field that people never see. Bots fill it in.
  if (text(body.company, 100)) return Response.json({ ok: true });

  const firstName = text(body.firstName, 80);
  const lastName = text(body.lastName, 80);
  const email = text(body.email, 200).toLowerCase();
  const phone = toE164(body.phone);
  const areas = pick(body.areas, AREAS);
  const priceRange = PRICE_RANGES.includes(body.priceRange) ? body.priceRange : "";
  const condition = pick(body.condition, CONDITIONS);
  const notes = text(body.notes, 1500);
  const code = /^[a-f0-9]{20}$/.test(body.code || "") ? body.code : "";

  const missing = [];
  if (!firstName) missing.push("first name");
  if (!lastName) missing.push("last name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push("a valid email");
  if (!phone || !/^\+1[2-9]\d{2}[2-9]\d{6}$/.test(phone)) missing.push("a valid US cell number");
  if (!areas.length) missing.push("at least one area");
  if (!priceRange) missing.push("a price range");
  if (body.consent !== true) missing.push("the consent box");
  if (missing.length) {
    return Response.json({ ok: false, error: `Please add ${missing.join(", ")}.` }, { status: 400 });
  }

  const name = `${firstName} ${lastName}`;
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  let saved;
  try {
    saved = await overwatchRpc("rp_buyer_signup", {
      p: {
        code,
        name,
        email,
        phone_e164: phone,
        areas,
        price_range: priceRange,
        condition,
        notes,
        consent_text: BUYER_CONSENT,
        source_page: "redpointhomesolutions.com/deals",
        ip,
        user_agent: request.headers.get("user-agent") || "",
      },
    });
  } catch (err) {
    console.error("[deals-signup] save failed:", err?.message);
    return Response.json({ ok: false, error: "We couldn't save your signup. Please try again." }, { status: 500 });
  }

  if (!saved?.repeat) await notify({ name, email, phone, areas, priceRange, condition, notes, saved });
  return Response.json({ ok: true });
}

async function notify({ name, email, phone, areas, priceRange, condition, notes, saved }) {
  const { RESEND_API_KEY: key, FROM_EMAIL: from, NOTIFICATION_EMAIL: to } = process.env;
  if (!key || !from || !to) {
    console.warn("[deals-signup] saved, no notice email: RESEND_API_KEY, FROM_EMAIL or NOTIFICATION_EMAIL not set");
    return;
  }
  try {
    const r = await new Resend(key).emails.send({
      from,
      replyTo: email,
      to,
      subject: `[Buyer signup] ${name}: ${areas.join(", ")}, ${priceRange}`,
      text: [
        `${name} signed up on the deals page and agreed to texts and emails.`,
        "",
        `Email: ${email}`,
        `Cell: ${phone}`,
        `Areas: ${areas.join(", ")}`,
        `Price: ${priceRange}`,
        `Condition: ${condition.join(", ") || "not given"}`,
        `Notes: ${notes || "none"}`,
        "",
        saved?.needs_review
          ? `NOT cleared to contact yet: ${saved.needs_review}.`
          : "Saved to the buyer list with the consent record. Wes can text and email this buyer.",
      ].join("\n"),
    });
    if (r?.error) console.error("[deals-signup] notice email failed:", r.error);
  } catch (err) {
    console.error("[deals-signup] notice email failed:", err?.message);
  }
}
