export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="legal-top">
          <span className="section-eyebrow">About Vimana UI</span>
          <h1 className="page-title">
            Open-source avionics blocks for flight simulation developers.
          </h1>
          <p className="hero-copy">
            Vimana is a curated collection of beautiful, interactive cockpit instruments, WebGL 3D jet viewers,
            and air traffic control radar sweeps. Fully copy-paste ready and optimized for Next.js.
          </p>
        </div>

        <div className="legal-grid">
          <article className="legal-card">
            <span className="section-eyebrow">Our mission</span>
            <h2>Premium aesthetic engineering.</h2>
            <p>
              The goal of Vimana is to provide flight developers with ready-made cockpit dials, vector displays,
              and tracking sweeps without starting from scratch. Each block runs client-side with standard React
              hooks and clean CSS rules.
            </p>
            <p>
              We prioritize hardware-accelerated loops, custom pointer dragging, and realistic telemetry layouts
              themed with tactical dark-mode aerospace grids.
            </p>

            <div className="chips" style={{ marginTop: 'var(--space-6)' }}>
              <span className="chip chip-success">Copy-paste blocks</span>
              <span className="chip chip-success">No asset baggage</span>
              <span className="chip chip-success">Three.js / WebGL</span>
              <span className="chip chip-success">Vector SVG</span>
            </div>
          </article>

          <article className="legal-card">
            <span className="section-eyebrow">Core guidelines</span>
            <h2>Component details</h2>
            <ul>
              <li>HTML5 Canvas sweeps: Sweeping radars with decaying target blip highlights.</li>
              <li>WebGL Web viewports: Interactive 3D interceptor models with thrust adjusters.</li>
              <li>Vector SVG dials: Primary Flight Displays and mechanical barometric altimeters.</li>
            </ul>

            <h2 style={{ marginTop: 'var(--space-8)' }}>MIT License guidelines</h2>
            <ul>
              <li>Free for personal flight portfolios or simulation game creations.</li>
              <li>Ensure peer dependencies like Three.js and Lucide Icons are added to packages.</li>
              <li>Fully customizable color palettes, heading vectors, and dial scales.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}