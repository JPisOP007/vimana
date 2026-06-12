import { legalPoints } from '@/lib/site-data';

export default function TermsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="legal-top">
          <span className="section-eyebrow">Legal</span>
          <h1 className="page-title">Terms &amp; Conditions</h1>
          <p className="hero-copy">
            These terms are a placeholder framework for the Vimana marketplace and should
            be reviewed by counsel before launch.
          </p>
        </div>

        <div className="legal-grid">
          <article className="legal-card">
            <span className="section-eyebrow">Platform rules</span>
            <h2>Usage requirements</h2>
            <ul>
              {legalPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <h2>Marketplace expectations</h2>
            <ul>
              <li>Users must provide accurate company, identity, and listing information.</li>
              <li>Admins may suspend sellers or listings that fail verification checks.</li>
              <li>Quotes and negotiations are part of the platform audit trail.</li>
            </ul>
          </article>

          <article className="legal-card">
            <span className="section-eyebrow">Security</span>
            <h2>Security baseline</h2>
            <p>
              SSL, secure authentication, document protection, and fraud review are considered
              product requirements rather than optional enhancements.
            </p>

            <div className="chips" style={{ marginTop: 'var(--space-5)' }}>
              <span className="chip chip-success">SSL encrypted</span>
              <span className="chip chip-success">Document protection</span>
              <span className="chip chip-success">Fraud review</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}