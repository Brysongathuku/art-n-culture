import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingBlock: 'var(--section)' }}>
      <h1 style={{ margin: 0, font: '800 clamp(2.6rem, 6vw, 5rem)/1 var(--display)', letterSpacing: '-0.04em' }}>
        We can&apos;t find that page
      </h1>
      <p style={{ marginBlock: '20px 28px', fontSize: '1.25rem' }}>It may have moved. Start again from the home page.</p>
      <a className="button" href="/">Go to the home page</a>
    </section>
  );
}
