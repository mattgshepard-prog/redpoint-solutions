// Buyer signup at redpointhomesolutions.com/deals. Hidden from search engines and not linked from
// the seller-facing pages. Buyers reach it from an email or text; ?c= ties it to their record.
import DealsClient from "./DealsClient";

export const metadata = {
  title: "Off-Market Houses for Buyers | Redpoint Home Solutions",
  description: "Get Redpoint's off-market houses around the north Denver metro by text and email. Tell us what you buy.",
  robots: { index: false, follow: false },
};

export default async function DealsPage({ searchParams }) {
  const { c } = await searchParams;
  return <DealsClient code={typeof c === "string" ? c : ""} />;
}
