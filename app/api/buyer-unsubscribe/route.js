// POST /api/buyer-unsubscribe?c=<link code>
// Marks the buyer do-not-contact in OverWatch. POST only, so a mail scanner that opens links
// can't opt anyone out. Also works as a one-click List-Unsubscribe-Post target.
import { overwatchRpc } from "../../lib/overwatchRpc";

export const runtime = "nodejs";

export async function POST(request) {
  const code = new URL(request.url).searchParams.get("c") || "";
  if (!/^[a-f0-9]{20}$/.test(code)) return Response.json({ ok: false }, { status: 400 });
  try {
    const r = await overwatchRpc("rp_buyer_unsubscribe", { p_code: code });
    return Response.json({ ok: !!r?.ok }, { status: r?.ok ? 200 : 404 });
  } catch (err) {
    console.error("[buyer-unsubscribe] failed:", err?.message);
    return Response.json({ ok: false }, { status: 500 });
  }
}
