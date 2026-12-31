import UnsubscribeClient from "./UnsubscribeClient";

export const metadata = {
  title: "Unsubscribe | Redpoint Home Solutions",
  robots: { index: false, follow: false },
};

export default async function Page({ searchParams }) {
  const { c } = await searchParams;
  return <UnsubscribeClient code={typeof c === "string" ? c : ""} />;
}
