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
  authors: [{ name: 'StateWisePro' }],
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
              '@type': 'Organization',
              '@id': `${siteUrl}/#organization`,
              name: 'StateWisePro',
              url: siteUrl,
              logo: `${siteUrl}/logo-statewisepro.svg`,
              description: 'Online company incorporation, accounting and corporate secretary services for businesses in the USA, UK, Singapore and Hong Kong.',
              email: 'hello@statewisepro.com',
              telephone: '+1 201 293 6628',
              foundingDate: '2024',
              areaServed: [
                { '@type': 'Country', name: 'United States' },
                { '@type': 'Country', name: 'United Kingdom' },
                { '@type': 'Country', name: 'Singapore' },
                { '@type': 'Country', name: 'Hong Kong' },
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'hello@statewisepro.com',
                telephone: '+1 201 293 6628',
                availableLanguage: 'en',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${siteUrl}/#website`,
              name: 'StateWisePro',
              url: siteUrl,
              publisher: { '@id': `${siteUrl}/#organization` },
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
