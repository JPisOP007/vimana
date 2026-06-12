import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { navLinks } from '@/lib/site-data';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vimana | Drone Operations Console',
  description:
    'Professional drone operations interface for monitoring fleet telemetry, live airspace targets, and mission-critical controls.',
  keywords: 'drone operations, UAV telemetry, fleet command center, aerial monitoring, mission control, live radar',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <div className="page-shell">
          <div className="site-aurora" aria-hidden="true" />

          {/* ── Header ─────────────────────────────── */}
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand" aria-label="Vimana home">
                <span className="brand-mark" aria-hidden="true">V</span>
                <span className="brand-copy">
                  <strong>Vimana</strong>
                  <small>Drone operations console</small>
                </span>
              </Link>

              <nav className="site-nav" aria-label="Primary navigation">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="header-actions">
                <span className="header-tag">Fleet ready</span>
                <Link href="/marketplace" className="button button-ghost button-sm">
                  Explore modules
                </Link>
                <Link href="/contact" className="button button-primary button-sm">
                  Request demo
                </Link>
              </div>
            </div>
          </header>

          {/* ── Main ───────────────────────────────── */}
          <main>{children}</main>

          {/* ── Footer ─────────────────────────────── */}
          <footer className="site-footer">
            <div className="container">
              <div className="footer-grid">
                <div className="footer-brand-block">
                  <Link href="/" className="footer-brand" aria-label="Vimana home">
                    <span className="brand-mark" aria-hidden="true">V</span>
                    <div>
                      <strong>Vimana</strong>
                      <small>Drone fleet command tools</small>
                    </div>
                  </Link>
                  <p>
                    A focused operations interface for drone teams that need one place for live telemetry,
                    target tracking, and mission controls.
                  </p>
                </div>

                <div>
                  <h2>Platform</h2>
                  <Link href="/marketplace">Marketplace</Link>
                  <Link href="/dashboard">Dashboard</Link>
                  <Link href="/about">About</Link>
                </div>

                <div>
                  <h2>Legal</h2>
                  <Link href="/terms">Terms</Link>
                  <Link href="/privacy">Privacy</Link>
                  <Link href="/contact">Contact</Link>
                </div>
              </div>

              <div className="footer-bottom">
                <span>© 2025 Vimana. Built for Indian aviation.</span>
                <span>DGCA · FAA · EASA traceability</span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}