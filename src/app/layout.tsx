import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ConditionalSiteChrome from "@/components/ConditionalSiteChrome";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const SITE_URL = "https://activatedbyaj.co.za";
const DEFAULT_TITLE = "Activated by AJ – Online Padel & Tennis Coaching, South Africa";
const DEFAULT_DESCRIPTION =
  "Online padel, tennis and pickleball coaching across South Africa with former ITF player AJ: video analysis, training plans and remote programmes, plus padel venue development for investors.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "online padel coaching South Africa",
    "online tennis coaching South Africa",
    "online pickleball coaching South Africa",
    "tennis video analysis South Africa",
    "padel coaching",
    "padel venue development",
    "padel investment South Africa",
    "Activated by AJ",
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-192.png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: "Activated by AJ",
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: "/hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "Activated by AJ – online padel and tennis coaching in South Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/hero-poster.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Activated by AJ",
  "description": DEFAULT_DESCRIPTION,
  "url": SITE_URL,
  "logo": `${SITE_URL}/logo.png`,
  "image": `${SITE_URL}/hero-poster.jpg`,
  "email": "activatedbookingsbyaj@gmail.com",
  "areaServed": { "@type": "Country", "name": "South Africa" },
  "sameAs": ["https://www.instagram.com/activatedbyaj_"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-ZA">
      <head>
        <link rel="preload" href="/hero-poster.jpg" as="image" fetchPriority="high" />
      </head>
      <body className={`${geist.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <ConditionalSiteChrome>{children}</ConditionalSiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
