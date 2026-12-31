// @ts-nocheck
// Plain header for buyer pages. They are not part of the seller site's menu.
export default function DealsHeader() {
  return (
    <header style={{ padding: "20px 24px", borderBottom: "1px solid rgba(232,226,214,0.06)", background: "var(--bg)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <div aria-hidden="true" style={{ width: 28, height: 28, background: "linear-gradient(135deg, var(--warm), var(--warm-dark))", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "var(--bg)" }}>
          R
        </div>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 600, color: "var(--cream)" }}>Redpoint Home Solutions</span>
        <span style={{ padding: "3px 10px", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--warm)", background: "rgba(196,149,106,0.1)", borderRadius: 4 }}>
          For buyers
        </span>
      </div>
    </header>
  );
}
