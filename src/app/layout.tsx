import type { Metadata } from "next";
import { Open_Sans, Playfair_Display, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import FloatingBookButton from "@/components/layout/FloatingBookButton";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SPA_PROFILE } from "@/data/spaProfile";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SPA_PROFILE.websiteUrl),
  title: `${SPA_PROFILE.name} | Nungwi, Zanzibar Island`,
  description: SPA_PROFILE.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/assets/img/cinnamon-logo.jpeg",
    apple: "/assets/img/cinnamon-logo.jpeg",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  name: SPA_PROFILE.name,
  description: SPA_PROFILE.description,
  url: SPA_PROFILE.websiteUrl,
  telephone: SPA_PROFILE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nungwi",
    addressRegion: "Nungwi",
    addressCountry: "TZ",
  },
  areaServed: SPA_PROFILE.serviceArea,
  openingHours: "Mo-Su 09:00-19:00",
};

import { BookingProvider } from "@/context/BookingContext";
import BookingModal from "@/components/ui/BookingModal";
import BookingCartIndicator from "@/components/layout/BookingCartIndicator";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${playfairDisplay.variable} ${poppins.variable} scroll-smooth overflow-x-hidden`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-DBHJHSSD4Q"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-DBHJHSSD4Q');
        `}
      </Script>
      <body className="font-sans antialiased overflow-x-hidden w-full">
        <BookingProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingBookButton />
          <BookingCartIndicator />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
