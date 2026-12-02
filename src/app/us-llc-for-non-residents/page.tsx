import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, SITE_URL } from '@/lib/meta';
import { getState, usd, FEES_CHECKED_ISO } from '@/lib/states';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import CTABanner from '@/components/CTABanner';

const PATH = '/us-llc-for-non-residents';
const URL = `${SITE_URL}${PATH}`;

export const metadata: Metadata = pageMeta(
  'US LLC for Non-Residents (2026): Best State, EIN & Taxes',
  'How a non-US resident forms a US LLC: Wyoming vs New Mexico vs Delaware fees, getting an EIN without an SSN, banking, and when a foreign-owned LLC must file Form 5472.',
  PATH,
);

const PICKS = ['wyoming', 'new-mexico', 'delaware', 'texas', 'florida'].map((slug) => getState(slug)!);

const FAQS = [
  {
    q: 'Can a non-US resident own a US LLC?',
    a: 'Yes. No US state requires LLC owners to be US citizens or residents. You need a registered agent with a street address in the state, and an EIN from the IRS.',
  },
  {
    q: 'Which state is best for a non-resident LLC?',
    a: 'If the business has no US location, Wyoming ($100 to form, $60 minimum a year, no state income tax) and New Mexico ($50 to form, no annual report) are the low-cost choices. Delaware ($110 to form, $400 a year) is mainly chosen when investors expect it. If you will operate in a specific state, form there.',
  },
  {
    q: 'Can I get an EIN without an SSN or ITIN?',
    a: 'Yes. File IRS Form SS-4 by fax or mail, or apply by phone through the IRS international line. The online EIN application needs an SSN or ITIN for the responsible party, so it is not available to most non-residents.',
  },
  {
    q: 'Does a foreign-owned LLC pay US tax?',
    a: 'A single-member LLC is disregarded for US income tax, so the owner is taxed on the LLC income. A non-resident generally owes US income tax on income effectively connected with a US trade or business, plus withholding on certain US-source passive income such as US interest, dividends and royalties. An LLC run entirely from abroad may owe no US income tax, but that depends on the facts, so have it reviewed. Form 5472 is a separate information filing, due in any year with reportable transactions between you and the LLC, even when no tax is owed.',
  },
  {
    q: 'Do foreign-owned US LLCs file beneficial ownership (BOI) reports?',
    a: 'No. Under FinCEN\'s August 2026 final rule, companies formed in the US are exempt from BOI reporting, whoever owns them. Only foreign companies registered to do business in the US still report.',
  },
];

export default function NonResidentLlcPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'US LLC for non-residents', isPartOf: { '@id': `${SITE_URL}/#website` }, publisher: { '@id': `${SITE_URL}/#organization` }, dateModified: FEES_CHECKED_ISO, breadcrumb: { '@id': `${URL}#breadcrumb` } }} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'LLC by State', path: '/llc' }, { name: 'For non-residents', path: PATH }], `${URL}#breadcrumb`)} />
      <JsonLd data={faqPage(FAQS, `${URL}#faq`)} />

      <section className="bg-beige-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-accent">Home</Link> / <Link href="/llc" className="hover:text-accent">LLC by State</Link> / <span>For non-residents</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">How to form a US LLC as a non-resident</h1>
          <p className="mt-6 text-lg text-foreground leading-relaxed max-w-3xl">
            You do not need to live in the US, hold a visa or have an SSN to own a US LLC. You need a state to form in, a registered agent there,
            an EIN from the IRS and a US bank account, plus Form 5472 with a pro forma Form 1120 in any year the LLC has transactions with you as its owner, which includes the year you fund it.
          </p>
          <p className="mt-3 text-sm text-muted">State fees checked on 2 December 2026. This is general information, not tax or legal advice.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6">Which state? The usual choices compared</h2>
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-beige-dark text-foreground">
                <th scope="col" className="py-3 pr-4">State</th>
                <th scope="col" className="py-3 pr-4">To form</th>
                <th scope="col" className="py-3 pr-4">Each year (state)</th>
                <th scope="col" className="py-3">Main ongoing filing</th>
              </tr>
            </thead>
            <tbody>
              {PICKS.map((s) => (
                <tr key={s.slug} className="border-b border-beige align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold"><Link href={`/llc/${s.slug}`} className="text-accent hover:underline">{s.name}</Link></th>
                  <td className="py-3 pr-4">{usd(s.filingUsd)}</td>
                  <td className="py-3 pr-4 text-muted">{s.yearlyUsd ? `About ${usd(s.yearlyUsd)}` : 'None'}</td>
                  <td className="py-3 text-muted">{s.cadence === 'None' ? 'None' : s.report}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-muted leading-relaxed">
            The rule that matters most: if the business will have an office, staff or in-person customers in one state, form there. Operating in a
            state means registering there anyway, so forming in Wyoming and operating in Texas means paying both. Every state is in the{' '}
            <Link href="/llc" className="text-accent underline">full fee table</Link>.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Step by step from abroad</h2>
          <ol className="space-y-4">
            {[
              ['Pick the state', 'Use the table above. With no US location, Wyoming and New Mexico keep yearly costs lowest.'],
              ['Appoint a registered agent', 'Required in every state. As a non-resident you will almost always use a commercial agent with an address in the state.'],
              ['File the formation document', 'Usually the Articles of Organization. Your registered agent or formation service files it online; no US visit is needed.'],
              ['Get your EIN', 'Without an SSN or ITIN, file Form SS-4 by fax or mail, or apply by phone through the IRS international line. No ITIN is needed for the EIN.'],
              ['Open a US business bank account', 'Several US banks and fintechs accept non-resident owners and open accounts remotely, using your formation documents, EIN and passport. Approval is at each bank\u2019s discretion.'],
              ['Check your home-country rules', 'Your own country may require approval or reporting before you fund a foreign company. Indian residents, for example, invest through the ODI route.'],
              ['Keep up the yearly filings', 'Your state report (if any), plus Form 5472 with a pro forma Form 1120 in any year with reportable transactions between you and the LLC, due April 15 for calendar-year LLCs. A missed Form 5472 carries a $25,000 penalty.'],
            ].map(([t, d], n) => (
              <li key={t} className="bg-white rounded-xl p-6 flex gap-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-accent text-white font-bold flex items-center justify-center">{n + 1}</span>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{t}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-muted">
            Founder in India? Read <Link href="/us-llc-from-india" className="text-accent underline">how to start a US LLC from India</Link>, including the FEMA and income tax rules.
            Official IRS pages: <a href="https://www.irs.gov/forms-pubs/about-form-ss-4" rel="noopener" target="_blank" className="underline">Form SS-4</a>,{' '}
            <a href="https://www.irs.gov/forms-pubs/about-form-5472" rel="noopener" target="_blank" className="underline">Form 5472</a>.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Questions from non-resident founders</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-beige rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTABanner
        headline="Form your US LLC from anywhere"
        description="We file the formation, get your EIN without an SSN and prepare Form 5472 whenever it is due."
        primaryCTA={{ label: 'Talk to us', href: '/contact' }}
        secondaryCTA={{ label: 'See pricing', href: '/incorporation/price' }}
        variant="dark"
      />
    </>
  );
}
