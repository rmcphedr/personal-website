import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";
import "./globals.css";

const title = "Ryan McPhedrain | AI agents & automation";
const description = "I build AI agents and automation workflows for teams. Explore services and real work, then book a scoping call.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Ryan McPhedrain" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: site.name, locale: "en_CA", url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "AI agents and automation your team can run" }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-CA"><body id="top"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/></body></html>;
}
