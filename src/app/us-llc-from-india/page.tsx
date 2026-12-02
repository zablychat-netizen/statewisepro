import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, SITE_URL } from '@/lib/meta';
import { FEES_CHECKED_ISO } from '@/lib/states';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import CTABanner from '@/components/CTABanner';

const PATH = '/us-llc-from-india';
const URL = `${SITE_URL}${PATH}`;

export const metadata: Metadata = pageMeta(
  'How to Start a US LLC from India (2026): ODI, LRS & Tax',
  'Indian residents can own a US LLC through the ODI route. Steps, the USD 250,000 LRS limit, APR and Schedule FA filings in India, plus the US EIN and Form 5472 rules.',
  PATH,
);

const FAQS = [
  {
    q: 'Can an Indian resident legally own a US LLC?',
    a: 'Yes. Investing in a US LLC is an overseas direct investment (ODI) under the Foreign Exchange Management (Overseas Investment) Rules, 2022. The investment is made through your AD Category-I bank, and resident individuals cannot invest in a foreign entity engaged in financial services. Your bank confirms eligibility for your structure.',
  },
  {
    q: 'How much money can I send to my US LLC?',
    a: 'Resident individuals invest within the Liberalised Remittance Scheme (LRS) limit of USD 250,000 per financial year. The limit is shared with your other LRS remittances, such as travel and education, in the same year.',
  },
  {
    q: 'Do I need an SSN or ITIN?',
    a: 'No. The LLC gets an EIN from the IRS by filing Form SS-4 by fax or mail, or by phone through the IRS international line. An ITIN is only needed if you personally must file a US tax return.',
  },
  {
    q: 'What do I file every year?',
    a: 'In India: an Annual Performance Report (APR) through your bank by 31 December, and, if you are resident and ordinarily resident, Schedule FA in your income tax return, even in years with no income. In the US: your state report, if your state has one, and Form 5472 with a pro forma Form 1120 by April 15 in any year with reportable transactions between you and the LLC.',
  },
];

const STEPS: [string, string][] = [
  ['Choose your state', 'If you will not operate from a US location, Wyoming and New Mexico have the lowest yearly state costs; Delaware suits founders who expect US investors. Compare them on our non-resident guide.'],
  ['Form the LLC and appoint a registered agent', 'The formation is filed online in the US. No visit, visa or US address of your own is needed.'],
  ['Get the EIN', 'File Form SS-4 by fax or mail, or apply by phone through the IRS international line. Indian founders do not need an SSN or ITIN for this.'],
  ['Report the investment in India before you fund it', 'Approach your AD Category-I bank with Form FC and the supporting documents. The bank obtains a Unique Identification Number (UIN) from the RBI before the money is remitted, and an investment is normally routed through one designated bank. Confirm the exact documents with your bank and CA.'],
  ['Open the US bank account and capitalise the LLC', 'Fund the LLC only through the ODI route, within your LRS limit. Tax collected at source (TCS) can apply to LRS remittances above the yearly threshold; your CA can confirm the current rate and how to claim it against your tax.'],
  ['Keep both countries’ filings', 'India: APR by 31 December, and Schedule FA if you are resident and ordinarily resident. US: state report (if any), and Form 5472 with a pro forma Form 1120 by April 15 in any year with reportable transactions between you and the LLC; a missed Form 5472 carries a $25,000 penalty.'],
];

export default function UsLlcFromIndiaPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'How to start a US LLC from India', isPartOf: { '@id': `${SITE_URL}/#website` }, publisher: { '@id': `${SITE_URL}/#organization` }, dateModified: FEES_CHECKED_ISO, breadcrumb: { '@id': `${URL}#breadcrumb` } }} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'LLC by State', path: '/llc' }, { name: 'From India', path: PATH }], `${URL}#breadcrumb`)} />
      <JsonLd data={faqPage(FAQS, `${URL}#faq`)} />

      <section className="bg-beige-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-accent">Home</Link> / <Link href="/llc" className="hover:text-accent">LLC by State</Link> / <span>From India</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">How to start a US LLC from India</h1>
          <p className="mt-6 text-lg text-foreground leading-relaxed max-w-3xl">
            An Indian resident can own a US LLC, but two sets of rules apply. In the US, you form the LLC, get an EIN and file Form 5472 in years with owner transactions,
            like any non-resident. In India, the money you put in is an overseas direct investment under FEMA: it goes through your AD bank, counts
            against the USD 250,000 LRS limit, and needs an Annual Performance Report and, for resident and ordinarily resident individuals, Schedule FA disclosure every year.
          </p>
          <p className="mt-3 text-sm text-muted">Checked on 2 December 2026. General information, not tax or legal advice: have a chartered accountant review your setup.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">The rules at a glance</h2>
          <dl className="divide-y divide-beige border-y border-beige">
            {[
              ['Allowed?', 'Yes, as overseas direct investment (ODI) under the Foreign Exchange Management (Overseas Investment) Rules, 2022'],
              ['Who handles it in India', 'Your AD Category-I bank (Form FC; the bank gets a UIN from the RBI)'],
              ['How much', 'Within the LRS limit of USD 250,000 per financial year, shared with other LRS remittances'],
              ['Restrictions for individuals', 'No investment in a foreign entity engaged in financial services; limits also apply to entities with subsidiaries or step-down subsidiaries. Your AD bank confirms eligibility.'],
              ['India, every year', 'Annual Performance Report by 31 December; Schedule FA in your income tax return (resident and ordinarily resident individuals)'],
              ['US, yearly', 'State report (depends on state); Form 5472 with pro forma Form 1120 by April 15 in any year with owner transactions'],
              ['US BOI report', 'Not required for US-formed LLCs since FinCEN’s August 2026 final rule'],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-4">
                <dt className="font-semibold text-foreground">{k}</dt>
                <dd className="sm:col-span-2 text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Step by step</h2>
          <ol className="space-y-4">
            {STEPS.map(([t, d], n) => (
              <li key={t} className="bg-white rounded-xl p-6 flex gap-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-accent text-white font-bold flex items-center justify-center">{n + 1}</span>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{t}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Tax: what Indian founders should know</h2>
          <ul className="space-y-3 list-disc pl-5 text-muted leading-relaxed max-w-3xl">
            <li>If you are resident and ordinarily resident in India, Indian tax applies to your worldwide income. Whether LLC profit is taxed in India as it is earned or only when distributed depends on how India classifies the LLC, so get a CA’s view.</li>
            <li>A single-member LLC is disregarded for US income tax. A non-resident owner generally owes US tax on income effectively connected with a US trade or business, plus withholding on certain US-source passive income such as US interest, dividends and royalties. An LLC run entirely from India may owe no US income tax, depending on the facts.</li>
            <li>India and the US can classify an LLC differently, which affects whether US tax paid can be credited in India under the India-US tax treaty. This is the point to get professional advice on.</li>
            <li>If the LLC is effectively managed from India, Indian tax rules on place of effective management can treat it as Indian tax resident.</li>
            <li>Not disclosing foreign assets in Schedule FA can attract penalties under the Black Money Act, separately from any tax due.</li>
          </ul>
          <p className="mt-6 text-sm text-muted">
            Official sources: <a href="https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx" rel="noopener" target="_blank" className="underline">RBI Master Directions (Overseas Investment)</a>,{' '}
            <a href="https://www.incometax.gov.in/" rel="noopener" target="_blank" className="underline">Income Tax Department</a>,{' '}
            <a href="https://www.irs.gov/forms-pubs/about-form-ss-4" rel="noopener" target="_blank" className="underline">IRS Form SS-4</a>,{' '}
            <a href="https://www.irs.gov/forms-pubs/about-form-5472" rel="noopener" target="_blank" className="underline">IRS Form 5472</a>.
            Compare states in our <Link href="/us-llc-for-non-residents" className="text-accent underline">non-resident LLC guide</Link>.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Questions from Indian founders</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-white rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTABanner
        headline="Start your US LLC from India"
        description="We form the LLC, get your EIN without an SSN, and keep the US filings on time while your CA handles the India side."
        primaryCTA={{ label: 'Talk to us', href: '/contact' }}
        secondaryCTA={{ label: 'See pricing', href: '/incorporation/price' }}
        variant="dark"
      />
    </>
  );
}
