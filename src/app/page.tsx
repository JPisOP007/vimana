import Link from 'next/link';
import {
  audiences,
  categories,
  featureHighlights,
  heroStats,
  processSteps,
  roadmap,
  trustSignals,
} from '@/lib/site-data';

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-grid">
          {/* Copy */}
          <div>
            <span className="kicker">Cockpit & telemetry components</span>
            <h1>Aerospace UI blocks,&nbsp;copy & paste.</h1>
            <p className="hero-copy">
              Vimana is a registry of premium, interactive, aviation-themed UI blocks for React,
              Three.js, and Tailwind CSS. Build dashboards, simulators, and telemetry feeds
              without coding instruments from scratch.
            </p>
            <div className="hero-actions">
              <Link href="/marketplace" className="button button-primary button-lg">
                Explore UI gallery
              </Link>
              <Link href="/dashboard" className="button button-ghost button-lg">
                Launch radar center
              </Link>
            </div>
            <div className="hero-meta" aria-label="Platform statistics">
              {heroStats.map((stat) => (
                <span key={stat.label} className="stat-chip">
                  <strong>{stat.value}</strong>
                  {stat.label}
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual">
            <div className="visual-card">
              <div className="flight-path">
                <strong>Hardware-Accelerated</strong>
                <span>
                  Dynamic Canvas flight sweeps, 3D WebGL meshes, and vector SVG dials designed for maximum smoothness.
                </span>
                <div className="fp-indicator">
                  <span className="fp-dot" />
                  <span className="fp-label">60 FPS</span>
                </div>
              </div>

              <div className="timeline-strip" role="list">
                <div role="listitem">
                  <strong>3D WebGL</strong>
                  <p>Procedural fighter jet wireframes and afterburners.</p>
                </div>
                <div role="listitem">
                  <strong>SVG Gauges</strong>
                  <p>Primary Flight Displays and mechanical altimeters.</p>
                </div>
                <div role="listitem">
                  <strong>Radar feeds</strong>
                  <p>Sweeping canvas air sector screens with target details.</p>
                </div>
              </div>
            </div>

            <div className="summary-bar">
              <strong>Built for simulator and dashboard frontends</strong>
              <p>
                Perfect for hobbyists, flight-simulation creators, or developers who need to present
                real-time tracking telemetry with a premium dark-mode cockpit aesthetic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Audiences ────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Who it serves</span>
            <h2>Tailored for developers building premium flight frontends.</h2>
            <p className="hero-copy">
              Whether you are coding an Air Traffic Control game, setting up a fleet monitoring panel, or designing a portfolio:
            </p>
          </div>
          <div className="grid-4">
            {audiences.map((audience, i) => (
              <article key={audience.title} className="feature-card">
                <strong aria-hidden="true">{String(i + 1).padStart(2, '0')}</strong>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Core categories</span>
            <h2>Select widgets by their telemetry output.</h2>
          </div>
          <div className="grid-4">
            {categories.map((category) => (
              <article key={category.title} className="category-card">
                <strong aria-hidden="true">✦</strong>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
                <span className="mini-pill">{category.count}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it Works ─────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">How it works</span>
            <h2>Inspect, interact, copy, and go.</h2>
            <p className="hero-copy">
              No complex setup processes. Copy modular code directly into your React files and use standard tailwind styling.
            </p>
          </div>
          <div className="grid-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="timeline-card">
                <strong aria-hidden="true">0{index + 1}</strong>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Panel ──────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="panel panel-accent">
            <span className="section-eyebrow success">Design Quality</span>
            <h2>Aesthetic-first coding, ready for dark mode applications.</h2>
            <p>
              Every layout adheres to strict, dark aerospace grids with green/electric blue accent glows
              to guarantee a stunning visual profile out of the box.
            </p>
            <div className="chips">
              {trustSignals.map((signal) => (
                <span key={signal} className="chip chip-success">
                  {signal}
                </span>
              ))}
            </div>
            <div className="panel-actions">
              <Link href="/marketplace" className="button button-success">
                Browse UI Component registry
              </Link>
              <Link href="/dashboard" className="button button-ghost">
                Try the dashboard radar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Highlights ───────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">What builders get</span>
            <h2>High-performance web elements.</h2>
          </div>
          <div className="grid-3">
            {featureHighlights.map((feature, i) => (
              <article key={feature} className="feature-card">
                <strong aria-hidden="true">0{i + 1}</strong>
                <h3>{feature}</h3>
                <p>
                  Built with low memory footprint and optimized canvas refresh frames for seamless browser execution.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Release plan</span>
            <h2>A phased rollout for expanding the library catalog.</h2>
          </div>
          <div className="grid-4">
            {roadmap.map((item, i) => (
              <article key={item.title} className="timeline-card">
                <strong aria-hidden="true">0{i + 1}</strong>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}