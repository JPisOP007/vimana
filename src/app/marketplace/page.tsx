"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { listings, Listing } from '@/lib/site-data';
import { Search, Compass, Terminal, ShieldAlert, Cpu, Eye, Copy, ArrowRight, Check } from 'lucide-react';

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter components list
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === '3D' && item.category === '3D') ||
        (selectedCategory === 'HUD' && item.category === 'HUD') ||
        (selectedCategory === 'Instrument' && item.category === 'Instrument') ||
        (selectedCategory === 'Console' && item.category === 'Console');

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopyCommand = (e: React.MouseEvent, cmd: string, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="section">
      <div className="container">

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="market-hero">
          <div className="market-hero-copy">
            <span className="section-eyebrow">UI Registry</span>
            <h1 className="page-title">
              Aerospace UI blocks for modern flight developers.
            </h1>
            <p className="hero-copy">
              Explore open-source React cockpit instruments, 3D WebGL interceptors, and tactical
              Air Traffic Control radar layouts. Fully copy-paste ready and pre-styled.
            </p>
            <div className="hero-actions" style={{ marginTop: 'var(--space-8)' }}>
              <Link href="/dashboard" className="button button-primary">
                Open live ATC radar hub
              </Link>
              <Link href="/" className="button button-ghost">
                Back to documentation
              </Link>
            </div>
          </div>

          <div className="market-hero-panel">
            <div>
              <strong>Verified avionics standards</strong>
              <p>Hardware-accelerated rendering modules, customizable transponders, and zero asset loading bottlenecks.</p>
            </div>
            <div className="market-hero-stats">
              <div>
                <strong>6</strong>
                <span>premium components</span>
              </div>
              <div>
                <strong>4.2K</strong>
                <span>copies built</span>
              </div>
              <div>
                <strong>60 FPS</strong>
                <span>target render speed</span>
              </div>
            </div>
            <div className="market-trust">
              <span>TypeScript ready</span>
              <span>MIT License</span>
              <span>Tailwind supported</span>
            </div>
          </div>
        </div>

        {/* ── Search Input ───────────────────────────────────────────── */}
        <div className="search-panel">
          <div className="flex items-center gap-3">
            <Search className="text-emerald-500" size={20} />
            <div>
              <strong>Smart component search</strong>
              <p>Filter by title, stack dependencies, tags, or creator handles...</p>
            </div>
          </div>
          <input
            className="search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search radar, altimeter, 3D jet, HUD, ATC console..."
            aria-label="Search UI Registry"
          />
        </div>

        {/* ── Layout split (Filters Sidebar + Cards Grid) ──────────── */}
        <div className="market-layout">
          <aside className="filter-panel" aria-label="Registry categories">
            <h3>Component Categories</h3>
            <p>Narrow by telemetry layer or layout type.</p>

            <div className="filter-group">
              {[
                { label: 'All Categories', val: 'All' },
                { label: '3D / WebGL Scenes', val: '3D' },
                { label: 'HUD & Overlays', val: 'HUD' },
                { label: 'Cockpit Instruments', val: 'Instrument' },
                { label: 'System Consoles', val: 'Console' }
              ].map((cat) => (
                <div
                  key={cat.val}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedCategory(cat.val)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedCategory(cat.val)}
                  className={`filter-option ${selectedCategory === cat.val ? 'filter-option-active bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold' : ''}`}
                  aria-label={`Filter by ${cat.label}`}
                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <span>{cat.label}</span>
                  <span className="text-[11px] font-mono opacity-60">
                    {cat.val === 'All'
                      ? listings.length
                      : listings.filter(l => l.category === cat.val).length}
                  </span>
                </div>
              ))}
            </div>

            <h3>Registry statistics</h3>
            <div className="chips">
              <span className="chip chip-success">HTML5 Canvas</span>
              <span className="chip chip-success">Three.js</span>
              <span className="chip chip-success">Vector SVG</span>
            </div>

            <div className="filter-summary">
              <strong>Copy and drop</strong>
              <p>
                Each component is self-contained. Copy-paste the source block, install optional peer packages, and build.
              </p>
            </div>
          </aside>

          {/* Cards Grid */}
          <div className="product-grid">
            {filteredListings.length > 0 ? (
              filteredListings.map((item) => {
                // Determine icon type
                let CategoryIcon = Compass;
                if (item.category === '3D') CategoryIcon = Cpu;
                if (item.category === 'HUD') CategoryIcon = ShieldAlert;
                if (item.category === 'Console') CategoryIcon = Terminal;

                return (
                  <article
                    key={item.slug}
                    className={`product-card ${item.featured ? 'product-card-featured' : ''}`}
                    style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                  >
                    {item.featured && (
                      <span className="listing-badge" aria-label="Featured component">Featured Block</span>
                    )}

                    {/* Cockpit schematic visual simulation header */}
                    <div className="preview flex flex-col justify-center items-center gap-2 p-6" style={{ minHeight: '120px' }}>
                      <CategoryIcon size={36} className="text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.4)] animate-pulse" />
                      <span className="font-mono text-[10px] text-slate-500 tracking-widest uppercase">
                        {item.category} MODULE
                      </span>
                    </div>

                    <div className="product-heading" style={{ flexGrow: 1 }}>
                      <div>
                        <h3>{item.title}</h3>
                        <p>By {item.seller} · {item.location}</p>
                      </div>
                      <strong className="price-pill">{item.price}</strong>
                    </div>

                    {/* Metadata tags */}
                    <div className="meta-row" aria-label="Component specifications">
                      <span>{item.aircraft}</span>
                      <span>{item.condition} Block</span>
                      <span>{item.stock}</span>
                      <span>{item.views}</span>
                    </div>

                    {/* Registry details */}
                    <p className="text-xs text-slate-400 px-5 mt-2 line-clamp-2">
                      {item.summary}
                    </p>

                    {/* Install command shortcut */}
                    <div className="px-5 mt-4">
                      <div className="flex items-center justify-between bg-black/60 border border-slate-800 rounded px-2.5 py-1.5 font-mono text-[11px] text-slate-400">
                        <span className="truncate select-all">{item.partNumber}</span>
                        <button
                          type="button"
                          onClick={(e) => handleCopyCommand(e, item.partNumber, item.slug)}
                          className="text-slate-500 hover:text-emerald-400 transition-colors ml-2"
                          title="Copy install command"
                        >
                          {copiedId === item.slug ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        </button>
                      </div>
                    </div>

                    <div className="product-footer" style={{ marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
                      <div>
                        <span className="footer-label">Dependencies</span>
                        <strong style={{ color: 'var(--success)', fontSize: '11px', fontFamily: 'monospace' }}>
                          {item.certification || 'React Standard'}
                        </strong>
                      </div>
                      <div className="product-actions">
                        <Link
                          href={`/marketplace/${item.slug}`}
                          className="button button-primary button-sm"
                        >
                          <span>Preview & Code</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="col-span-full py-16 text-center text-slate-500 font-mono border border-slate-900 rounded-xl bg-slate-950/20">
                <Search size={32} className="mx-auto text-slate-600 mb-2" />
                <span>NO FLIGHT COMPONENTS MATCH SEARCH CRITERIA</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}