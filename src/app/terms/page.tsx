import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { CONTACT_INFO } from '@/lib/constants';

export const metadata: Metadata = pageMeta('Terms of Service', 'The terms on which StateWisePro provides company incorporation, accounting and corporate secretary services.', '/terms');

// ponytail: minimal service terms; have counsel review before relying on it.
export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h1 className="text-4xl font-bold text-foreground mb-2">Terms of Service</h1>
      <p className="text-sm text-muted mb-10">Last updated: 7 September 2026</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Our services</h2>
      <p className="text-muted mb-4">StateWisePro provides company incorporation, accounting, tax filing and corporate secretary services in the United States, United Kingdom, Singapore and Hong Kong. Each engagement is confirmed in writing with the scope, price and jurisdiction before work begins.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Fees and government charges</h2>
      <p className="text-muted mb-4">Prices on this website are in US dollars and cover our professional fees. Government filing fees, registered agent or address fees where not included, bank charges and taxes are charged separately at cost and vary by jurisdiction.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Your responsibilities</h2>
      <p className="text-muted mb-4">You must provide accurate and complete information and documents, respond to requests from us or from registries and banks in good time, and tell us promptly about changes to directors, shareholders or business activities. We rely on what you give us and are not responsible for delays or rejections caused by incomplete or inaccurate information.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Timelines</h2>
      <p className="text-muted mb-4">Incorporation and bank account timelines depend on the registry, the bank and your document readiness. Any timeline we quote is an estimate, not a guarantee.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Refunds</h2>
      <p className="text-muted mb-4">Professional fees are refundable in full if we have not yet started work on your engagement. Once documents have been prepared or filed, fees are non-refundable. Government fees already paid on your behalf cannot be refunded.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Not legal or tax advice</h2>
      <p className="text-muted mb-4">Content on this website is general information. It is not legal, tax or investment advice for your situation. Seek advice from a qualified professional in the relevant jurisdiction before relying on it.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Liability</h2>
      <p className="text-muted mb-4">To the extent permitted by law, our total liability for any engagement is limited to the professional fees you paid us for that engagement. We are not liable for indirect or consequential loss.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Contact</h2>
      <p className="text-muted mb-4">Questions about these terms: <a href={`mailto:${CONTACT_INFO.email}`} className="text-accent hover:underline">{CONTACT_INFO.email}</a>.</p>
    </article>
  );
}
