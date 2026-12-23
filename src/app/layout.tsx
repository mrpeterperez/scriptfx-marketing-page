import type { Metadata, Viewport } from "next";
import { site, pageMetadata } from "@/lib/site/config";
import { pricingPlans } from "@/lib/site/pricing";
import { Analytics } from "@/components/site/analytics";
import { SiteFrame } from "@/components/site/site-frame";
import { Manrope, Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "./catalog.css";
import "./shadcn-theme.css";
import "./brand-refinement.css";
import { DesignProvider } from "@/components/design-kit/design-provider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Variable.woff2", weight: "300 900", style: "normal" },
    { path: "../fonts/Satoshi-VariableItalic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

/** Plans billed by the month. The yearly Enterprise agreement is quoted, so it stays out of the price range. */
const monthlyPlans = pricingPlans.filter(plan => plan.interval === "month");

/** Phone browsers paint their own bar in the brand black, so it meets the header. */
export const viewport: Viewport = { themeColor: "#080808" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata(site.line, site.description, "/"),
  title: { default: `ScriptFX. ${site.line}`, template: "%s | ScriptFX" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en" className={`${outfit.variable} ${manrope.variable} ${satoshi.variable}`}>
      <body
        className="min-h-screen bg-surface text-on-surface antialiased font-body"
      >
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteFrame>{children}</SiteFrame>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, slogan: site.line, url: site.url, logo: `${site.url}/brand/ScriptFXLogo.svg`, parentOrganization: { "@type": "Organization", name: site.operator }, contactPoint: [{ "@type": "ContactPoint", contactType: "sales", url: `${site.url}/contact-sales` }, { "@type": "ContactPoint", contactType: "customer support", url: `${site.url}/contact` }] }, { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, description: site.description, publisher: { "@id": `${site.url}/#organization` } }, { "@type": "SoftwareApplication", name: site.name, applicationCategory: "MultimediaApplication", operatingSystem: "Web", description: site.description, url: site.url, publisher: { "@id": `${site.url}/#organization` }, offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: 0, highPrice: Math.max(...monthlyPlans.map(plan => plan.price)), offerCount: monthlyPlans.length, url: `${site.url}/pricing` } }] }).replace(/</g, "\\u003c") }} />

        <DesignProvider />

        {/* Film grain layer above all content */}
      </body>
    </html>
  );
}
