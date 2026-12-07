import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PageLoader } from "@/components/PageLoader";
import { SITE } from "@/lib/content";
import { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Site-wide defaults; each page overrides title/description/canonical/OG via pageMetadata().
  ...pageMetadata({ path: "/", description: DEFAULT_DESCRIPTION }),
  title: {
    default: DEFAULT_TITLE,
    template: `%s · ${SITE.name}`,
  },
  applicationName: SITE.name,
  keywords: [
    "aligner treatment planning",
    "clear aligner design",
    "white-label aligners",
    "private label clear aligners",
    "dental treatment plan QC",
    "implant design",
    "crown and bridge design",
    "digital denture design",
    "remote CAD/CAM",
    "digital dentistry workflow",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Dental technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: "/favicon/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b1220",
};

/** schema.org Organization — helps search engines show the brand, logo, and contact. */
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon/android-chrome-512x512.png?v=2`,
  image: `${SITE_URL}/og-image.jpg`,
  description: DEFAULT_DESCRIPTION,
  email: SITE.email,
  telephone: SITE.phone,
  foundingDate: SITE.founded,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
};

/** Cloudflare Web Analytics site token (public by design — it only identifies the site). */
const CF_BEACON_TOKEN = "e21d91eacd7248d7bbf40ae449c986e3";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <PageLoader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        {/* Cloudflare Web Analytics — production builds only, so local dev isn't counted. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
