"use client";

import React, { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { listings, productFacts } from '@/lib/site-data';
import { Copy, Check, Monitor, Tablet, Smartphone, Code, Play, ArrowLeft } from 'lucide-react';

// Import our interactive aviation components
import RadarView from '@/components/RadarView';
import ThreeDAircraftViewer from '@/components/ThreeDAircraftViewer';
import PFDWidget from '@/components/PFDWidget';
import HUDOverlay from '@/components/HUDOverlay';
import AltimeterWidget from '@/components/AltimeterWidget';
import AtcConsole from '../../../components/AtcConsole';

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = use(params);
  const listing = listings.find((item) => item.slug === resolvedParams.slug);

  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [viewportWidth, setViewportWidth] = useState<'100%' | '768px' | '375px'>('100%');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);

  if (!listing) {
    notFound();
  }

  // Map slug to the actual interactive component instance
  const renderActiveComponent = () => {
    switch (listing.slug) {
      case 'flight-radar':
        return <RadarView sweepSpeed={1} filterCategory="All" />;
      case '3d-jet-viewer':
        return <ThreeDAircraftViewer initialThrust={60} />;
      case 'primary-flight-display':
        return <PFDWidget />;
      case 'hud-overlay':
        return <HUDOverlay />;
      case 'altimeter-dial':
        return <AltimeterWidget />;
      case 'atc-console':
        return <AtcConsole />;
      default:
        return (
          <div className="text-center font-mono text-slate-500 py-12">
            PREVIEW MODULE NOT ASSIGNED
          </div>
        );
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(listing.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(listing.partNumber);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section className="section">
      <div className="container">

        {/* ── Breadcrumb & Back button ─────────────────────────── */}
        <div className="mb-6 flex items-center">
          <Link href="/marketplace" className="link-arrow font-mono text-xs flex items-center gap-1">
            <ArrowLeft size={14} />
            <span>Back to component gallery</span>
          </Link>
        </div>

        {/* ── Page header ──────────────────────────────────────── */}
        <div className="product-top">
          <span className="section-eyebrow">{listing.category} Widget</span>
          <h1 className="page-title">{listing.title}</h1>
          <p className="hero-copy">
            {listing.description}
          </p>

          {/* Quick install block */}
          <div className="max-w-md mt-6 flex items-center gap-2 bg-[#0D1117] border border-slate-800 rounded-lg p-3">
            <div className="flex-1 font-mono text-xs text-slate-400 select-all">
              {listing.partNumber}
            </div>
            <button
              onClick={handleCopyCmd}
              type="button"
              className="button button-ghost button-sm flex items-center gap-1.5"
              style={{ minHeight: '30px' }}
            >
              {copiedCmd ? (
                <>
                  <Check size={12} className="text-emerald-500" />
                  <span className="text-emerald-500 font-mono text-xs">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span className="font-mono text-xs">Copy Command</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ── Interactive 21st.dev Workspace Registry ────────── */}
        <div className="registry-workspace">
          
          {/* Header menu with Tabs and responsive size togglers */}
          <div className="workspace-header">
            {/* Tabs (Preview / Code) */}
            <div className="workspace-tabs">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`workspace-tab-btn flex items-center gap-1.5 ${activeTab === 'preview' ? 'workspace-tab-btn-active' : ''}`}
              >
                <Play size={13} />
                <span>Interactive Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`workspace-tab-btn flex items-center gap-1.5 ${activeTab === 'code' ? 'workspace-tab-btn-active' : ''}`}
              >
                <Code size={13} />
                <span>Code Inspector</span>
              </button>
            </div>

            {/* Sizing Toggles (Visible in Preview Tab) */}
            {activeTab === 'preview' && (
              <div className="workspace-sizing">
                <button
                  type="button"
                  onClick={() => setViewportWidth('100%')}
                  className={`workspace-size-btn flex items-center gap-1 ${viewportWidth === '100%' ? 'workspace-size-btn-active' : ''}`}
                  title="Full width (Desktop)"
                >
                  <Monitor size={11} />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportWidth('768px')}
                  className={`workspace-size-btn flex items-center gap-1 ${viewportWidth === '768px' ? 'workspace-size-btn-active' : ''}`}
                  title="768px width (Tablet)"
                >
                  <Tablet size={11} />
                  <span>Tablet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewportWidth('375px')}
                  className={`workspace-size-btn flex items-center gap-1 ${viewportWidth === '375px' ? 'workspace-size-btn-active' : ''}`}
                  title="375px width (Mobile)"
                >
                  <Smartphone size={11} />
                  <span>Mobile</span>
                </button>
              </div>
            )}
          </div>

          {/* Sandbox content area */}
          <div className="bg-[#06080F]">
            {activeTab === 'preview' ? (
              <div className="flex justify-center w-full">
                <div
                  className="preview-pane-container"
                  style={{
                    width: viewportWidth,
                    maxWidth: '100%',
                    margin: '0 auto',
                  }}
                >
                  {renderActiveComponent()}
                </div>
              </div>
            ) : (
              <div className="code-panel">
                <button
                  onClick={handleCopyCode}
                  type="button"
                  className={`copy-snippet-btn button button-sm ${copiedCode ? 'button-success' : 'button-ghost'}`}
                >
                  {copiedCode ? (
                    <>
                      <Check size={12} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy React Code</span>
                    </>
                  )}
                </button>
                <pre className="code-pre">
                  <code>{listing.codeSnippet}</code>
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* ── Details panel grid split ─────────────────────────── */}
        <div className="market-layout" style={{ marginTop: 'var(--space-8)' }}>
          {/* Main info */}
          <div className="details-card" style={{ background: 'var(--bg-surface)' }}>
            <h3>Component Specifications</h3>
            <p>
              Review transponder requirements and stack layout settings:
            </p>
            <div className="chips" style={{ margin: 'var(--space-4) 0' }}>
              <span className="chip chip-success">✓ React 19 Compatible</span>
              <span className="chip chip-success">✓ Tailwind styling tokens</span>
              <span className="chip">Fully customizable</span>
            </div>
            
            <h3 style={{ marginTop: 'var(--space-6)' }}>Installation Prerequisites</h3>
            <ul style={{ paddingLeft: 'var(--space-5)', margin: 'var(--space-3) 0', color: 'var(--text-muted)' }}>
              <li>Ensure your project uses tailwindcss and imports Lucide icons.</li>
              {listing.certification !== 'None' && (
                <li>Peer dependencies required: <code className="text-emerald-400 bg-slate-900/80 px-1 py-0.5 rounded text-xs font-mono">{listing.certification}</code></li>
              )}
              <li>Drop the copied code into a file inside your <code className="text-blue-400 font-mono text-xs">/components</code> path.</li>
            </ul>
          </div>

          {/* Aside guidelines */}
          <aside className="details-card">
            <h3>Component Facts</h3>
            <ul>
              {productFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>

            <h3 style={{ marginTop: 'var(--space-6)' }}>Author Summary</h3>
            <p>
              Created by <strong>{listing.seller}</strong> ({listing.location}). This block has been copies {listing.stock} and viewed {listing.views}. Licensed under the open-source MIT guidelines.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}