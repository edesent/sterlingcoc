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
  "Sterling City Church of Christ, 901 5th Street, Sterling City, Texas. Sunday Bible class at 10, worship at 11, Wednesday Adult Bible Study at 6:00 pm, resuming January 2027. In 2027 we mark one hundred years on this corner.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  icons: { icon: "/logo/tree-green.png" },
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
          data-agent-icon-url={"data:image/jpeg;base64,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"}
          data-accent-color={chat.accentColor}
          data-brand-color={chat.brandColor}
          data-greeting={chat.greeting}
          defer
        />
      </body>
    </html>
  );
}
