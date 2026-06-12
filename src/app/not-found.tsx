import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      className="not-found-section"
      style={{ minHeight: 'calc(100dvh - 64px)', display: 'flex', alignItems: 'center' }}
    >
      <div className="container" style={{ textAlign: 'center', padding: 'var(--space-20) 0' }}>
        <span className="section-eyebrow" style={{ margin: '0 auto var(--space-6)' }}>
          404
        </span>
        <h1 className="page-title" style={{ maxWidth: '18ch', margin: '0 auto var(--space-5)' }}>
          That listing does not exist.
        </h1>
        <p
          className="hero-copy"
          style={{ margin: '0 auto var(--space-8)', textAlign: 'center' }}
        >
          Return to the marketplace or contact the team if you were expecting a live
          aircraft part page.
        </p>
        <div
          className="hero-actions"
          style={{ justifyContent: 'center' }}
        >
          <Link href="/marketplace" className="button button-primary">
            Back to marketplace
          </Link>
          <Link href="/" className="button button-ghost">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}