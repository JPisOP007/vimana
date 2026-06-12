export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="legal-top">
          <span className="section-eyebrow">Legal</span>
          <h1 className="page-title">Privacy Policy</h1>
          <p className="hero-copy">
            This is a launch-ready privacy outline for the Vimana platform. It should be
            finalized with your legal and security teams before public release.
          </p>
        </div>

        <div className="legal-grid">
          <article className="legal-card">
            <span className="section-eyebrow">Data collection</span>
            <h2>What we collect</h2>
            <ul>
              <li>We collect account, listing, and inquiry details to operate the marketplace.</li>
              <li>
                Verification documents are stored and processed only for approval and trust
                workflows.
              </li>
              <li>
                Analytics should be used to improve search, conversion, and operational quality.
              </li>
            </ul>

            <h2>How we use it</h2>
            <p>
              All collected data is used exclusively to operate, secure, and improve the
              Vimana platform. We do not sell data to third parties.
            </p>
          </article>

          <article className="legal-card">
            <span className="section-eyebrow">Security</span>
            <h2>Data handling</h2>
            <ul>
              <li>Use HTTPS everywhere.</li>
              <li>Encrypt sensitive fields at rest.</li>
              <li>Limit document access to approved users and administrators.</li>
            </ul>

            <h2>Third parties</h2>
            <p>
              Future integrations such as authentication, payments, and logistics should be
              documented clearly so buyers and sellers understand how their data is processed.
            </p>

            <div className="chips" style={{ marginTop: 'var(--space-5)' }}>
              <span className="chip chip-success">HTTPS only</span>
              <span className="chip chip-success">Encrypted at rest</span>
              <span className="chip chip-success">Audit logs</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}