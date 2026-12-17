import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta, SITE_URL } from '@/lib/meta';
import {
  STATES, getState, FEES_CHECKED_ISO, isIndexed, allFacts, rankOf, similarStates, usd, type UsState,
} from '@/lib/states';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import CTABanner from '@/components/CTABanner';

export const dynamicParams = false;
export const generateStaticParams = () => STATES.map((s) => ({ state: s.slug }));

type Props = { params: Promise<{ state: string }> };

const CHECKED_LABEL = new Date(FEES_CHECKED_ISO).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const noReport = (s: UsState) => s.cadence === 'None';
const filingShort = (s: UsState) => s.filing.split(/ \(| plus| per the/)[0].replace(/,$/, '');

// Longest version that fits Google's ~160 characters, always ending on a full sentence.
// Drops the due date before it drops any fee detail.
function metaDescription(s: UsState) {
  const start = `${s.name} LLC: ${filingShort(s)} to file the ${s.form.replace(/ \([^)]*\)/, '')}, then ${noReport(s) ? 'no annual report' : s.report}`;
  const full = s.due ? `${start} due ${s.due}.` : `${start}.`;
  const trimmed = full.replace(', starting the year after formation', '');
  const options = [
    `${full} Steps and official sources for US and non-US founders.`,
    `${full} Steps and official sources.`,
    `${trimmed} Steps and official sources.`,
    trimmed,
  ];
  return options.find((o) => o.length <= 160) ?? `${start}.`;
}

function ongoingSentence(s: UsState) {
  if (noReport(s)) return `${s.name} has no annual report for a standard LLC.`;
  return `After that, the main state filing is the ${s.report}, due ${s.due}.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getState((await params).state);
  if (!s) return {};
  const meta = pageMeta(
    `Start an LLC in ${s.name} (2026): Fees & Steps`,
    metaDescription(s),
    `/llc/${s.slug}`,
  );
  return isIndexed(s) ? meta : { ...meta, robots: { index: false, follow: true } };
}

function faqsFor(s: UsState) {
  const faqs = [
    {
      q: `How much does it cost to form an LLC in ${s.name}?`,
      a: `The state fee to file the ${s.form} with the ${s.office} is ${s.filing}.${s.yearlyUsd != null ? ` Ongoing state costs are about ${usd(s.yearlyUsd)} a year.` : ''}${s.publication ? ' The newspaper publication requirement adds to the first-year cost.' : ''} A registered agent and any formation service are extra.`,
    },
    {
      q: noReport(s) ? `Does a ${s.name} LLC file an annual report?` : `When is the ${s.name} LLC report due?`,
      a: noReport(s)
        ? `No. ${s.name} does not require an annual report for a standard LLC. Federal tax filings still apply.`
        : `The ${s.report} is due ${s.due}. Missing it can lead to late fees and, eventually, administrative dissolution.`,
    },
    {
      q: `Can a non-US resident form an LLC in ${s.name}?`,
      a: `Yes. ${s.name} has no citizenship or residency rule for LLC owners. You need a registered agent with a street address in ${s.name}, and an EIN, which you can get from the IRS without a Social Security Number.`,
    },
  ];
  faqs.push({ q: `What is different about forming an LLC in ${s.name}?`, a: allFacts(s).join(' ') });
  return faqs;
}

export default async function StateLlcPage({ params }: Props) {
  const s = getState((await params).state);
  if (!s) notFound();
  const url = `${SITE_URL}/llc/${s.slug}`;
  const faqs = faqsFor(s);
  const fRank = rankOf(s, 'filingUsd');
  const yRank = rankOf(s, 'yearlyUsd');
  const similar = similarStates(s);

  const facts: [string, string][] = [
    ['Formation document', s.form],
    ['Filed with', s.office],
    ['State filing fee', s.filing],
    ['Main ongoing filing', noReport(s) ? 'None' : s.report],
    ...(s.due ? [['Due', s.due.charAt(0).toUpperCase() + s.due.slice(1)] as [string, string]] : []),
    ...(s.yearlyUsd != null ? [['Ongoing state cost', s.yearlyUsd === 0 ? 'No recurring state fee' : `About ${usd(s.yearlyUsd)} a year`] as [string, string]] : []),
    ['Newspaper publication', s.publication ? 'Required (see below)' : 'Not required'],
  ];

  const steps = [
    { t: 'Choose and check your LLC name', d: `The name must be distinguishable from other businesses on the ${s.name} register and include "LLC", "L.L.C." or "Limited Liability Company". Search the ${s.office} business database before you file.` },
    { t: `Appoint a ${s.name} registered agent`, d: `Your agent needs a street address in ${s.name} (no PO box) and receives court papers and state notices for the LLC.` },
    { t: `File the ${s.form}`, d: `File with the ${s.office}. The state fee is ${s.filing}.` },
    ...(s.publication ? [{ t: 'Meet the publication requirement', d: s.publication }] : []),
    { t: 'Write an operating agreement', d: 'It sets out who owns the LLC, how profits are split and how decisions are made. Banks usually ask for it, and it supports the liability shield for single-member LLCs.' },
    { t: 'Get an EIN from the IRS', d: 'The EIN is free. You can apply online if the responsible party has an SSN or ITIN; otherwise file Form SS-4 by fax or mail, or apply by phone through the IRS international line.' },
    { t: 'Open a US business bank account', d: 'Keep business money separate from personal money. Several US banks and fintechs open accounts remotely for non-resident owners.' },
    {
      t: 'Stay compliant every year',
      d: `${noReport(s) ? `${s.name} has no annual report, but federal filings still apply.` : `File the ${s.report}, due ${s.due}.`} If a non-US person owns 25% or more of a single-member LLC, the LLC files IRS Form 5472 with a pro forma Form 1120 in any year the LLC has a reportable transaction with its foreign owner (money put in, taken out or lent counts), due April 15 for calendar-year filers. The penalty for a missed form is $25,000. US-formed LLCs no longer file beneficial ownership (BOI) reports with FinCEN, after its August 2026 final rule.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: `How to start an LLC in ${s.name}`,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          dateModified: FEES_CHECKED_ISO,
          breadcrumb: { '@id': `${url}#breadcrumb` },
          mainEntity: { '@id': `${url}#faq` },
        }}
      />
      <JsonLd
        data={breadcrumbs(
          [
            { name: 'Home', path: '' },
            { name: 'LLC by State', path: '/llc' },
            { name: s.name, path: `/llc/${s.slug}` },
          ],
          `${url}#breadcrumb`,
        )}
      />
      <JsonLd data={faqPage(faqs, `${url}#faq`)} />

      <section className="bg-beige-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-accent">Home</Link> /{' '}
            <Link href="/llc" className="hover:text-accent">LLC by State</Link> / <span>{s.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">How to start an LLC in {s.name}</h1>
          <p className="mt-6 text-lg text-foreground leading-relaxed max-w-3xl">
            Forming a {s.name} LLC costs {s.filing} in state fees to file the {s.form} with the {s.office}. {ongoingSentence(s)}
          </p>
          <p className="mt-3 text-sm text-muted">
            Fees checked on {CHECKED_LABEL} against the published state fee schedule (
            <a href={s.source} rel="nofollow noopener" target="_blank" className="underline">source</a>). State fees change; confirm before filing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex items-center px-8 py-3.5 font-semibold text-white bg-accent hover:bg-accent-hover rounded-full">
              Form my {s.name} LLC
            </Link>
            <Link href="/incorporation/price" className="inline-flex items-center px-8 py-3.5 font-semibold text-foreground bg-white hover:bg-beige rounded-full border border-beige-dark">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">{s.name} LLC at a glance</h2>
          {s.verify && <p className="mb-4 rounded-xl bg-beige p-4 text-sm text-foreground">{s.verify}</p>}
          <dl className="divide-y divide-beige border-y border-beige">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-4">
                <dt className="font-semibold text-foreground">{k}</dt>
                <dd className="sm:col-span-2 text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted">
            State fees only. Our service fees are on the <Link href="/incorporation/price" className="underline">pricing page</Link>.
          </p>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">What to know about {s.name}</h2>
            <ul className="space-y-3 list-disc pl-5 text-muted leading-relaxed">
              {allFacts(s).map((f) => <li key={f}>{f}</li>)}
              {s.publication && <li>{s.publication}</li>}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">How {s.name} compares</h2>
            <ul className="space-y-3 list-disc pl-5 text-muted leading-relaxed">
              {s.yearlyUsd != null && (
                <li>
                  In state fees: about {usd(s.filingUsd)} to form{s.publication ? ', plus publication costs' : ''}, then{' '}
                  {s.yearlyUsd === 0 ? 'no recurring state fee' : `about ${usd(s.yearlyUsd)} a year`}.
                </li>
              )}
              {fRank && <li>The {filingShort(s)} filing fee ranks {fRank.rank} of {fRank.of} (1 is the cheapest of the 50 states and DC).</li>}
              {yRank && (s.yearlyUsd === 0
                ? <li>No recurring state filing fee, which ties {s.name} for the cheapest state to keep a standard LLC in (state taxes aside).</li>
                : <li>Ongoing state costs of about {usd(s.yearlyUsd!)} a year rank {yRank.rank} of {yRank.of} (1 is the cheapest).</li>)}
              <li>
                Not based in {s.name}? Owners with no US location often compare{' '}
                <Link href="/llc/wyoming" className="text-accent underline">Wyoming</Link>,{' '}
                <Link href="/llc/new-mexico" className="text-accent underline">New Mexico</Link> and{' '}
                <Link href="/llc/delaware" className="text-accent underline">Delaware</Link> (see the <Link href="/us-llc-for-non-residents" className="text-accent underline">non-resident guide</Link>). If the business operates in {s.name}, it must register there anyway.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Step by step: forming your {s.name} LLC</h2>
          <ol className="space-y-4">
            {steps.map((st, n) => (
              <li key={st.t} className="bg-white rounded-xl p-6 flex gap-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-accent text-white font-bold flex items-center justify-center">{n + 1}</span>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{st.t}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{st.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">How StateWisePro helps</h2>
          <p className="text-muted leading-relaxed max-w-3xl">
            We prepare and file your {s.form}, get your EIN (including for owners without an SSN), and track your {s.name} and
            federal deadlines after that. Founders outside the US can do all of it remotely, see{' '}
            <Link href="/incorporation/for-foreigners" className="text-accent underline">incorporation for foreigners</Link>. Once
            you are running, our <Link href="/accounting" className="text-accent underline">accounting and tax team</Link> handles
            bookkeeping and filings like Form 5472.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">{s.name} LLC questions</h2>
          {faqs.map((f) => (
            <details key={f.q} className="bg-white rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">States with similar yearly costs</h2>
          <ul className="flex flex-wrap gap-3">
            {similar.map((o) => (
              <li key={o.slug}>
                <Link href={`/llc/${o.slug}`} className="inline-block px-4 py-2 rounded-full border border-beige-dark text-sm hover:border-accent hover:text-accent">
                  LLC in {o.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/llc" className="inline-block px-4 py-2 rounded-full bg-foreground text-white text-sm">All states and DC</Link>
            </li>
          </ul>
        </div>
      </section>

      <CTABanner
        headline={`Ready to start your ${s.name} LLC?`}
        description="Tell us about your business and we will handle the filings, the EIN and the yearly compliance."
        primaryCTA={{ label: 'Talk to us', href: '/contact' }}
        variant="dark"
      />
    </>
  );
}
