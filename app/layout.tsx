import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/host-grotesk/wght.css";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | AI video ads, UGC and drama series`,
  description: "UGC-style clips, ads, drama series and animation, made with AI. See the work and start a project.",
  openGraph: { type: "website", siteName: site.name, images: ["/media/first-coffee.jpg"] },
};
export const viewport: Viewport = { themeColor: "#eef3ff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
