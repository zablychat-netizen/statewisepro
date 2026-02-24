import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const siteUrl = 'https://statewisepro.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'StateWisePro - Hassle-free Incorporation & Accounting Worldwide',
    template: '%s | StateWisePro',
  },
  description: 'Start your business with fast online company incorporation. Expert accounting, corporate secretary, and compliance services for businesses in the USA, UK, Singapore & Hong Kong.',
  keywords: ['company incorporation', 'business registration', 'accounting services', 'corporate secretary', 'tax filing', 'bookkeeping', 'StateWisePro', 'start a business', 'company formation'],
  authors: [{ name: 'StateWisePro' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'StateWisePro',
    title: 'StateWisePro - Hassle-free Incorporation & Accounting Worldwide',
    description: 'Start your business with fast online company incorporation. Expert accounting, corporate secretary, and compliance services worldwide.',
    images: [
      {
        url: '/images/hero-illustration.png',
        width: 1200,
        height: 630,
        alt: 'StateWisePro - Business Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StateWisePro - Hassle-free Incorporation & Accounting Worldwide',
    description: 'Start your business with fast online company incorporation. Expert accounting, corporate secretary, and compliance services worldwide.',
    images: ['/images/hero-illustration.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'StateWisePro',
              description: 'Hassle-free incorporation and expert accounting services worldwide.',
              url: siteUrl,
              telephone: '+1 201 293 6628',
              email: 'hello@statewisepro.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '131 Oak Ave, Apt 15',
                addressLocality: 'Redwood City',
                addressRegion: 'CA',
                postalCode: '94061',
                addressCountry: 'US',
              },
            }),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
