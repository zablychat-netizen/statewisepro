import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import { CONTACT_INFO } from '@/lib/constants';

export const metadata: Metadata = pageMeta('Privacy Policy', 'How StateWisePro collects, uses, stores and protects the personal data you share with us for incorporation, accounting and compliance services.', '/privacy');

// ponytail: plain-English policy covering what the site actually collects; have counsel review before relying on it.
export default function PrivacyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 prose prose-neutral">
      <h1 className="text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted mb-10">Last updated: 7 September 2026</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Who we are</h2>
      <p className="text-muted mb-4">StateWisePro (&quot;we&quot;, &quot;us&quot;) provides online company incorporation, accounting and corporate secretary services for businesses in the United States, United Kingdom, Singapore and Hong Kong. You can reach us at <a href={`mailto:${CONTACT_INFO.email}`} className="text-accent hover:underline">{CONTACT_INFO.email}</a>.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">What we collect</h2>
      <ul className="list-disc pl-6 text-muted space-y-2 mb-4">
        <li><strong>Contact details</strong> you submit through our contact form: name, email address, service of interest and your message.</li>
        <li><strong>Identity and address documents</strong> required by company registries and banks when you engage us to incorporate a company: passport or national ID copies, proof of residential address, and details of directors and shareholders.</li>
        <li><strong>Financial records</strong> you share with us for bookkeeping, tax filing and financial statements.</li>
        <li><strong>Technical data</strong> such as IP address and browser type, collected by our hosting provider in standard server logs.</li>
      </ul>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Why we collect it</h2>
      <p className="text-muted mb-4">We use your data to respond to enquiries, deliver the services you have engaged us for, meet know-your-customer and anti-money-laundering obligations that apply to incorporation and accounting providers, and file documents with government registries, tax authorities and banks on your behalf.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Who we share it with</h2>
      <p className="text-muted mb-4">We share your data only where necessary to deliver the service: company registries and tax authorities in the relevant jurisdiction, partner banks when you ask us to help open an account, and the software and hosting providers we use to run our business. We do not sell personal data.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">How long we keep it</h2>
      <p className="text-muted mb-4">We keep identity and financial records for as long as required by the laws of the jurisdiction your company is registered in, which is typically five to seven years after the end of the engagement. Contact-form enquiries that do not lead to an engagement are deleted within 12 months.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Your rights</h2>
      <p className="text-muted mb-4">Depending on where you live, you may have the right to access, correct, delete or export your personal data, and to object to or restrict certain processing. Email us at <a href={`mailto:${CONTACT_INFO.email}`} className="text-accent hover:underline">{CONTACT_INFO.email}</a> and we will respond within 30 days.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Cookies</h2>
      <p className="text-muted mb-4">This website does not set tracking or advertising cookies.</p>

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-3">Changes</h2>
      <p className="text-muted mb-4">We will post any changes to this policy on this page and update the date above.</p>
    </article>
  );
}
