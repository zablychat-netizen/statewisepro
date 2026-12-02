import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-beige-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">Page not found</h1>
        <p className="mt-6 text-lg text-muted">This page does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="inline-flex px-8 py-3.5 font-semibold text-white bg-accent hover:bg-accent-hover rounded-full">Go to home</Link>
          <Link href="/llc" className="inline-flex px-8 py-3.5 font-semibold text-foreground bg-white rounded-full border border-beige-dark">LLC guides by state</Link>
        </div>
      </div>
    </section>
  );
}
