import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { chat, church, isDemo, siteUrl } from "@/lib/site";
import "./globals.css";

// Dated things (the next service, the window's panes, events that expire) switch over on their own; re-render hourly.
export const revalidate = 3600;

// Fonts are self-hosted (bash scripts/get-font.sh "<Family>" <weight>). Never next/font/google.
const besley = localFont({
  src: [
    { path: "../fonts/besley-400-900.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/besley-400-900-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-besley",
  display: "swap",
});
const barlow = localFont({
  src: [
    { path: "../fonts/barlow-400.woff2", weight: "400" },
    { path: "../fonts/barlow-500.woff2", weight: "500" },
    { path: "../fonts/barlow-600.woff2", weight: "600" },
  ],
  variable: "--font-barlow",
  display: "swap",
});
const barlowCondensed = localFont({
  src: [
    { path: "../fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "../fonts/barlow-condensed-700.woff2", weight: "700" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const description =
  "Sterling City Church of Christ, 901 5th Street, Sterling City, Texas. Sunday Bible class at 10, worship at 11, Wednesday at 6:30. In 2027 we mark one hundred years on this corner.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  /** Each page names its own address on the church's domain, so www and the old preview address are not indexed as copies. */
  alternates: { canonical: "./" },
  title: {
    default: `${church.name} · Sterling City, Texas`,
    template: `%s · ${church.short}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: `${church.name} · 100 years on this corner`,
    description,
    url: siteUrl,
    images: [{ url: "/photos/og.jpg", width: 1200, height: 630, alt: "The Sterling City Church of Christ building and steeple, with the words One hundred years on this corner." }],
  },
  twitter: { card: "summary_large_image", images: ["/photos/og.jpg"] },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#f7f1e5",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${church.streetNumber} ${church.street}`.trim(),
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  sameAs: [church.facebook, church.youtube].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${besley.variable} ${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Live chat. A plain script on purpose: the widget reads its own data- attributes off this tag. */}
        <script
          src={`${chat.origin}/widget/wbc-chat.js`}
          data-api={chat.origin}
          data-key={chat.apiKey}
          data-agent-icon-url={chat.agentIcon}
          data-accent-color={chat.accentColor}
          data-brand-color={chat.brandColor}
          data-greeting={chat.greeting}
          defer
        />
      </body>
    </html>
  );
}
