// Server only. Calls one OverWatch database function with the site's existing key.
export async function overwatchRpc(fn, args) {
  const url = process.env.OVERWATCH_SUPABASE_URL;
  const key = process.env.OVERWATCH_SUPABASE_KEY;
  if (!url || !key) throw new Error("OVERWATCH_SUPABASE_URL/KEY not set");
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${fn}: ${res.status} ${(await res.text().catch(() => "")).slice(0, 300)}`);
  return res.json();
}
