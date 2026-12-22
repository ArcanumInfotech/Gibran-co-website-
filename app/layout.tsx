import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { RestaurantJsonLd } from "@/components/seo/restaurant-json-ld";

export const metadata: Metadata = {
  metadataBase: new URL("https://gibranandco.ae"),
  title: {
    default: "Gibran & Co. — Modern Lebanese Deli | Lulu Island, Abu Dhabi",
    template: "%s | Gibran & Co. Abu Dhabi",
  },
  description:
    "Gibran & Co. is a modern Lebanese deli and all-day dining destination on Lulu Island, Abu Dhabi. Warm bread, strong coffee, authentic mezza, and grills.",
  keywords: [
    "Gibran & Co.",
    "Lebanese restaurant Abu Dhabi",
    "Modern Lebanese deli",
    "Lulu Island restaurant",
    "Lulu Island Abu Dhabi dining",
    "Lebanese breakfast Abu Dhabi",
    "mezza and grills Abu Dhabi",
    "warm bread",
    "strong coffee",
  ],
  authors: [{ name: "Gibran & Co." }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://gibranandco.ae",
    siteName: "Gibran & Co.",
    title: "Gibran & Co. — Modern Lebanese Deli | Lulu Island, Abu Dhabi",
    description:
      "Gibran is the inspiration. You are the '& Co.' An open kitchen, a generous table, and modern Lebanese dining on Lulu Island, Abu Dhabi.",
    images: ["/images/hero.png"],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gibran & Co. — Modern Lebanese Deli | Lulu Island, Abu Dhabi",
    description:
      "Modern Lebanese deli & all-day dining on Lulu Island, Abu Dhabi. Warm bread, strong coffee, mezza, and grills.",
    images: ["/images/hero.png"],
  },
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Amiri:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <SmoothScrollProvider>
          <RestaurantJsonLd />
          <a
            href="#hero"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-oliveDark focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-white"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <FirebaseAnalytics />
          {children}
          <FloatingWhatsApp />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
