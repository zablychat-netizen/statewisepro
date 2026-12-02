import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/meta';
import { STATES, getState, FEES_CHECKED, type UsState } from '@/lib/states';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import CTABanner from '@/components/CTABanner';

export const dynamicParams = false;
export const generateStaticParams = () => STATES.map((s) => ({ state: s.slug }));

type Props = { params: Promise<{ state: string }> };

const noReport = (s: UsState) => s.cadence === 'None';
// Lowercase a sentence-initial word so a due date reads mid-sentence (keeps month names and acronyms).
const lc = (t: string) => (/^(On|By|Last|First|Anniversary|Recurring|Reporting|Window|Normally|Within)\b/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getState((await params).state);
  if (!s) return {};
  const ongoing = noReport(s) ? 'no annual report' : s.cadence === 'Every year' ? 'a yearly state report' : 'a state report every 2 years';
  return pageMeta(
    `Start an LLC in ${s.name} (2026): Fees & Steps`,
    `${s.name} LLC: ${s.filing.split(' (')[0]} state filing fee, ${ongoing}. Steps, due dates and official sources for US and non-US founders.`,
    `/llc/${s.slug}`,
  );
}

function faqsFor(s: UsState) {
  return [
    {
      q: `How much does it cost to start an LLC in ${s.name}?`,
      a: `The ${s.name} state filing fee for Articles of Organization (or Certificate of Formation) is ${s.filing}.${s.publication ? ' A newspaper publication requirement can add to this.' : ''} Add a registered agent and, optionally, a formation service.`,
    },
    {
      q: `Does a ${s.name} LLC have to file an annual report?`,
      a: noReport(s)
        ? `No. ${s.name} does not require a periodic report for a standard domestic LLC.${s.note ? ` ${s.note}` : ''}`
        : `Yes: ${s.report}, ${s.cadence.toLowerCase()}${s.due ? `, due ${lc(s.due)}` : ''}.`,
    },
    {
      q: `Can a non-US resident form an LLC in ${s.name}?`,
      a: `Yes. There is no citizenship or residency requirement. You need a registered agent with a street address in ${s.name}, and an EIN, which non-residents can get from the IRS without a Social Security Number.`,
    },
    {
      q: `Do I need a registered agent in ${s.name}?`,
      a: `Yes. Every ${s.name} LLC must name a registered agent with a physical address in the state who accepts legal papers during business hours. You can act as your own agent only if you have such an address.`,
    },
  ];
}

export default async function StateLlcPage({ params }: Props) {
  const s = getState((await params).state);
  if (!s) notFound();
  const faqs = faqsFor(s);
  const i = STATES.indexOf(s);
  const others = [...STATES.slice(i + 1), ...STATES.slice(0, i)].slice(0, 8);

  const facts: [string, string][] = [
    ['State filing fee', s.filing],
    ['Ongoing state filing', s.report],
    ['How often', s.cadence],
    ...(s.due ? [['Due', s.due] as [string, string]] : []),
    ['Newspaper publication', s.publication ?? 'Not required'],
    ...(s.note ? [['State tax and other notes', s.note] as [string, string]] : []),
  ];

  const steps = [
    {
      t: 'Choose and check your LLC name',
      d: `The name must be distinguishable from other businesses on the ${s.name} register and include "LLC", "L.L.C." or "Limited Liability Company". Search the state business database before you file.`,
    },
    {
      t: `Appoint a ${s.name} registered agent`,
      d: `Your agent needs a street address in ${s.name} (no PO box) and receives court papers and state notices for the LLC.`,
    },
    {
      t: 'File your formation document',
      d: `File the Articles of Organization (some states call it a Certificate of Formation) with the state. The fee is ${s.filing}.`,
    },
    ...(s.publication ? [{ t: 'Meet the publication requirement', d: s.publication }] : []),
    {
      t: 'Write an operating agreement',
      d: 'It sets out who owns the LLC, how profits are split and how decisions are made. Banks often ask for it, and it protects the liability shield for single-member LLCs.',
    },
    {
      t: 'Get an EIN from the IRS',
      d: 'The EIN is free and is needed for banking and taxes. US persons apply online; owners without an SSN file Form SS-4 by fax or mail.',
    },
    {
      t: 'Open a US business bank account',
      d: 'Keep business money separate from personal money. Several US banks and fintechs open accounts remotely for non-resident owners.',
    },
    {
      t: 'Stay compliant every year',
      d: noReport(s)
        ? `${s.name} has no periodic report for a standard LLC, but federal tax filings still apply. Foreign-owned single-member LLCs must file IRS Form 5472 with a pro forma Form 1120 every year.`
        : `File the ${s.report} (${s.cadence.toLowerCase()}${s.due ? `, due ${lc(s.due)}` : ''}). Foreign-owned single-member LLCs must also file IRS Form 5472 with a pro forma Form 1120 every year.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '' },
          { name: 'LLC by State', path: '/llc' },
          { name: s.name, path: `/llc/${s.slug}` },
        ])}
      />
      <JsonLd data={faqPage(faqs)} />

      <section className="bg-beige-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-accent">Home</Link> /{' '}
            <Link href="/llc" className="hover:text-accent">LLC by State</Link> / <span>{s.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">How to start an LLC in {s.name}</h1>
          <p className="mt-6 text-lg text-muted leading-relaxed max-w-3xl">
            Forming a {s.name} LLC costs {s.filing} in state fees.{' '}
            {noReport(s)
              ? `${s.name} has no annual report for a standard LLC.`
              : `After that, ${s.name} requires a ${s.report.charAt(0).toLowerCase() + s.report.slice(1)} (${s.cadence.toLowerCase()}).`}{' '}
            Here is every step, fee and deadline, checked against the official state source in {FEES_CHECKED}.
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
            Source: <a href={s.source} rel="nofollow noopener" target="_blank" className="underline">official {s.name} fee information</a>. State fees only; our service fees are on the{' '}
            <Link href="/incorporation/price" className="underline">pricing page</Link>.
          </p>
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
            We file your {s.name} formation documents, get your EIN (including for owners without an SSN), and track
            every state and federal deadline after that. Founders outside the US can do all of it remotely, see{' '}
            <Link href="/incorporation/for-foreigners" className="text-accent underline">incorporation for foreigners</Link>. Once
            you are running, our <Link href="/accounting" className="text-accent underline">accounting and tax team</Link> handles
            bookkeeping and filings like Form 5472.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">{s.name} LLC FAQ</h2>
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
          <h2 className="text-2xl font-bold text-foreground mb-4">Compare other states</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/llc/${o.slug}`} className="inline-block px-4 py-2 rounded-full border border-beige-dark text-sm hover:border-accent hover:text-accent">
                  LLC in {o.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/llc" className="inline-block px-4 py-2 rounded-full bg-foreground text-white text-sm">All 50 states</Link>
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
