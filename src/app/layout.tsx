import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyWhatsAppBar from "@/components/StickyWhatsAppBar";
import { generateLocalBusinessSchema } from "@/config/seo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.abarani.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F2EEE7",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Abarani Cloth Shop — School Uniforms & Tailoring, Alipurduar",

  description:
    "Shop school uniforms, institutional uniforms, accessories, custom tailoring and Bengali ethnic wear at Abarani Cloth Shop, Marwari Patty, Rishi Road, Alipurduar.",

  keywords: [
    "Abarani Cloth Shop",
    "Abarani Alipurduar",
    "school uniforms Alipurduar",
    "school dress shop Alipurduar",
    "uniform supplier Alipurduar",
    "institutional tailoring West Bengal",
    "Marwari Patty cloth store",
    "Rishi Road uniform shop",
    "Kendriya Vidyalaya Alipurduar uniform",
    "Dooars school dress supplier",
    "Bengali dhotis Alipurduar",
    "ethnic wear Alipurduar",
    "custom tailoring Alipurduar",
  ],

  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },

  authors: [{ name: "Abarani Cloth Shop" }],
  creator: "Abarani Cloth Shop",
  publisher: "Abarani Cloth Shop",

  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },

  openGraph: {
    title: "Abarani Cloth Shop (আবরনী) — School Uniforms & Tailoring | Alipurduar",
    description:
      "Discover school uniforms, institutional uniforms, accessories, custom tailoring and Bengali ethnic wear at Abarani Cloth Shop, Alipurduar.",
    url: siteUrl,
    siteName: "Abarani Cloth Shop",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/logo.jpg`,
        width: 1024,
        height: 559,
        alt: "Abarani Cloth Shop Official Brand Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Abarani Cloth Shop — School Uniforms & Tailoring | Alipurduar",
    description:
      "School uniforms, institutional tailoring and ethnic wear at Abarani Cloth Shop, Marwari Patty, Rishi Road, Alipurduar.",
    images: [`${siteUrl}/logo.jpg`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = generateLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="bg-ivory text-charcoal font-sans antialiased min-h-screen flex flex-col selection:bg-gold/30 selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-navy focus:text-pearl focus:border focus:border-gold focus:font-poppins focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>

        <Footer />
        <StickyWhatsAppBar />
      </body>
    </html>
  );
}
