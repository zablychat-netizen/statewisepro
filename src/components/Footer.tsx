import { CONTACT_INFO } from '@/lib/constants';
import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="mb-4">
                <Logo size="md" variant="full" color="white" />
              </div>
              <p className="text-sm text-white/60">{CONTACT_INFO.address}</p>
              <p className="text-sm text-white/60">{CONTACT_INFO.phone}</p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <p className="text-xs text-white/40">
              Copyright &copy; 2024&ndash;2026 StateWisePro. All rights reserved.
            </p>
            <nav className="flex gap-4 text-xs text-white/60" aria-label="Legal">
              <Link href="/llc" className="hover:text-white transition-colors">LLC by State</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
