import { CONTACT_INFO } from '@/lib/constants';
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
          <p className="text-xs text-white/40">
            Copyright &copy; 2024&ndash;2026 StateWisePro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
