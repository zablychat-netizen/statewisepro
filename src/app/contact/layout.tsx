import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';

export const metadata: Metadata = pageMeta('Contact Us', 'Get in touch with StateWisePro. Call, email, or send a message. We\'re here to help with incorporation, accounting, and compliance.', '/contact');

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
