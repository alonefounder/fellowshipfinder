import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "FellowshipFinder India — every real fellowship, matched to you",
  description: "Verified Indian fellowships with source links, exact money and paperwork. No agents, no fees.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{ margin: 0 }}>{children}</body></html>);
}
