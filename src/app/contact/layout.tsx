import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with StateWisePro. Visit our office, call us, or send a message. We\'re here to help with incorporation, accounting, and compliance.',
  alternates: { canonical: 'https://statewisepro.com/contact' },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
