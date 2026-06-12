"use client";

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('demo');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const sanitizeInput = (text: string) => {
    return text.replace(/<[^>]*>?/gm, '').trim();
  };

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanMessage = sanitizeInput(message);

    if (!cleanName) {
      setStatus('error');
      setErrorMessage('Name is required.');
      return;
    }

    if (!cleanEmail || !validateEmail(cleanEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 10) {
      setStatus('error');
      setErrorMessage('Message must be at least 10 characters long.');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject,
          message: cleanMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message. Please try again.');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage('Network transmission failure. Please check link connection.');
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="contact-top">
          <span className="section-eyebrow">Communications</span>
          <h1 className="page-title">Request demo &amp; upload proposals</h1>
          <p className="hero-copy">
            Get in touch with the Vimana team to request an enterprise-grade drone cockpit simulation demo or submit a new UI widget block.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-card">
            <h2>Operations Inquiry Form</h2>
            <p>
              Please fill out all operational fields. Our team reviews proposals and schedule requests within 24 hours.
            </p>

            {status === 'success' ? (
              <div className="alert-banner" style={{ background: 'var(--success-soft)', borderColor: 'var(--success)', color: 'var(--success)' }}>
                <CheckCircle2 size={18} />
                <div>
                  <strong>Transmission sent successfully.</strong>
                  <p style={{ color: 'var(--success)', marginTop: '4px' }}>
                    Thank you. We have recorded your parameters and will establish a comm link shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {status === 'error' && (
                  <div className="alert-banner" role="alert" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--destructive)', color: 'var(--destructive)' }}>
                    <AlertCircle size={18} />
                    <div>
                      <strong>Validation Alert</strong>
                      <p style={{ color: 'var(--destructive)', marginTop: '4px' }}>{errorMessage}</p>
                    </div>
                  </div>
                )}

                <div className="field-group">
                  <label htmlFor="input-name">Full Name / Callsign</label>
                  <input
                    id="input-name"
                    type="text"
                    placeholder="e.g. Capt. Raj"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="input-email">Operator Email Address</label>
                  <input
                    id="input-email"
                    type="email"
                    placeholder="e.g. operator@vimana.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="input-subject">Inquiry Parameter</label>
                  <select
                    id="input-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={status === 'loading'}
                    style={{
                      height: '36px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: 'var(--bg-raised)',
                      color: 'var(--text-primary)',
                      padding: '0 var(--space-4)',
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    <option value="demo">Request Operations Demo</option>
                    <option value="upload">Upload UI Block Proposal</option>
                    <option value="integration">Custom Simulation Integration</option>
                    <option value="general">General Support Link</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="input-message">Inquiry Details</label>
                  <textarea
                    id="input-message"
                    placeholder="Specify transponder configs, telemetry requirements, or target integration details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="button button-primary"
                  disabled={status === 'loading'}
                  style={{ alignSelf: 'start', minWidth: '150px' }}
                >
                  {status === 'loading' ? (
                    <span>Establishing link...</span>
                  ) : (
                    <>
                      <span>Transmit Parameters</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="contact-card">
            <h2>Command Guidelines</h2>
            <p>
              Vimana maintains strict DGCA, FAA, and EASA guidelines for telemetry display components.
            </p>
            <ul>
              <li><strong>Zero assets:</strong> All dials are computed using client SVG paths.</li>
              <li><strong>Verification:</strong> Simulated blocks are sandbox-validated.</li>
              <li><strong>MIT Licensing:</strong> Open-source blocks require standard copyright notices.</li>
            </ul>

            <h2 style={{ marginTop: 'var(--space-8)' }}>Direct Comm Link</h2>
            <p>
              Operator support details:<br />
              <strong>radio-watch@vimana.in</strong>
            </p>
            <p style={{ marginTop: 'var(--space-4)' }}>
              HQ Sector:<br />
              <strong>Mumbai West Aviation Sector, MH, India</strong>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
