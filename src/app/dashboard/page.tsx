"use client";

import React, { useState, useEffect } from 'react';
import {
  Activity,
  Battery,
  Compass,
  Info,
  Radio,
  Satellite,
  ShieldAlert,
  Signal,
  RotateCcw,
} from 'lucide-react';
import AtcConsole from '../../components/AtcConsole';
import RadarView, { RadarTarget } from '@/components/RadarView';

const filterOptions = [
  { label: 'All traffic', value: 'All' },
  { label: 'Commercial', value: 'Commercial' },
  { label: 'Military', value: 'Military' },
  { label: 'Cargo', value: 'Cargo' },
];

export default function DashboardPage() {
  const [selectedTarget, setSelectedTarget] = useState<RadarTarget | null>(null);
  const [sweepSpeed, setSweepSpeed] = useState<number>(1);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [emergencyActive, setEmergencyActive] = useState<boolean>(false);
  const [batteryPercent, setBatteryPercent] = useState<number>(100);
  const [gpsSatellites, setGpsSatellites] = useState<number>(0);
  const [gpsQuality, setGpsQuality] = useState<string>('Searching...');
  const [signalStrength, setSignalStrength] = useState<string>('Connecting...');

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch('/api/health');
        if (response.ok) {
          const data = await response.json();
          setBatteryPercent(data.batteryPercent);
          setGpsSatellites(data.gpsSatellites);
          setGpsQuality(data.gpsQuality);
          setSignalStrength(data.signalStrength);
        }
      } catch (err) {
        console.error('Failed to load vehicle telemetry health data from backend API:', err);
      }
    };

    fetchHealth();
  }, []);

  const handleSelectTarget = (target: RadarTarget) => {
    setSelectedTarget(target);
  };

  const handleEmergencyTrigger = async (active: boolean) => {
    setEmergencyActive(active);

    if (active && selectedTarget?.id === 'T1') {
      setSelectedTarget((previousTarget) =>
        previousTarget ? { ...previousTarget, squawk: '7700', status: 'Alert' } : previousTarget
      );

      try {
        await fetch('/api/targets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: 'T1', squawk: '7700', status: 'Alert' }),
        });
      } catch (err) {
        console.error('Failed to update target status on backend API:', err);
      }
    }
  };

  const activeTarget = selectedTarget;

  return (
    <section className="section">
      <div className="container">
        <header className="dashboard-top">
          <span className="section-eyebrow success">Fleet operations</span>
          <div className="dashboard-title-bar">
            <div>
              <h1 className="page-title">Drone command center</h1>
              <p className="hero-copy">
                Monitor live targets, inspect telemetry, and keep a single RTH action visible at all times.
              </p>
            </div>

            <div className="flight-mode-card" aria-label="Current flight mode">
              <span className="status-badge">Flight mode</span>
              <strong className="status-value text-emerald-400 font-mono" style={{ color: 'var(--success)' }}>AUTO</strong>
              <div className="status-row" style={{ marginTop: 'var(--space-2)' }}>
                <span className="status-label">Link</span>
                <span className="status-value">{signalStrength}</span>
              </div>
            </div>
          </div>
        </header>

        {emergencyActive && (
          <div className="alert-banner" role="alert">
            <ShieldAlert size={18} />
            <div>
              <strong>Emergency return to home engaged.</strong>
              <p>
                Target T1 is flagged for priority handling and the sector banner is pinned to the operator view.
              </p>
            </div>
          </div>
        )}

        <div className="dashboard-layout">
          <main className={`radar-stage ${emergencyActive ? 'radar-stage--alert' : ''}`}>
            <section className="panel">
              <div className="panel-head">
                <div className="panel-head-copy">
                  <span className="section-eyebrow">Live radar</span>
                  <h2>Airspace sweep</h2>
                </div>
                <div className="panel-head-meta">
                  <span className="info-pill">
                    <Activity size={14} />
                    Sweep {sweepSpeed}x
                  </span>
                  <span className="info-pill">
                    <Radio size={14} />
                    Sector IN-WEST-4
                  </span>
                </div>
              </div>

              <div className="radar-frame">
                <RadarView
                  selectedTargetId={activeTarget?.id}
                  onSelectTarget={handleSelectTarget}
                  sweepSpeed={sweepSpeed}
                  filterCategory={filterCategory}
                  emergencyTrigger={emergencyActive}
                />
              </div>
            </section>
          </main>

          <aside className="dashboard-sidebar">
            <section className="panel telemetry-panel">
              <div className="panel-head">
                <div className="panel-head-copy">
                  <span className="section-eyebrow">Telemetry</span>
                  <h2>Selected target</h2>
                </div>
                {activeTarget && (
                  <span className={`status-badge ${activeTarget.squawk === '7700' ? 'status-badge--danger' : ''}`}>
                    {activeTarget.status}
                  </span>
                )}
              </div>

              {activeTarget ? (
                <div className="telemetry-stack">
                  <div className="telemetry-card telemetry-card--split">
                    <div>
                      <span className="telemetry-label">Callsign</span>
                      <strong className="telemetry-value telemetry-value--large">{activeTarget.callsign}</strong>
                    </div>
                    <div>
                      <span className="telemetry-label">Aircraft</span>
                      <strong className="telemetry-value telemetry-value--large">{activeTarget.aircraftType}</strong>
                    </div>
                  </div>

                  <div className="telemetry-grid">
                    <div className="telemetry-card">
                      <span className="telemetry-label">Altitude</span>
                      <strong className="telemetry-value">{(activeTarget.altitude * 100).toLocaleString()} ft</strong>
                      <span className="telemetry-note">FL{activeTarget.altitude}</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">Airspeed</span>
                      <strong className="telemetry-value">{activeTarget.speed} kt</strong>
                      <span className="telemetry-note">Mach {(activeTarget.speed * 0.0015).toFixed(2)}</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">Heading</span>
                      <strong className="telemetry-value">{activeTarget.heading.toString().padStart(3, '0')}°</strong>
                      <span className="telemetry-note">Vector track</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">Squawk</span>
                      <strong className={`telemetry-value ${activeTarget.squawk === '7700' ? 'telemetry-value--danger' : ''}`}>
                        {activeTarget.squawk}
                      </strong>
                      <span className="telemetry-note">{activeTarget.status}</span>
                    </div>
                  </div>

                  <div className="telemetry-card telemetry-card--route">
                    <div>
                      <span className="telemetry-label">Origin</span>
                      <strong className="telemetry-value">{activeTarget.origin}</strong>
                    </div>
                    <RotateCcw size={14} />
                    <div>
                      <span className="telemetry-label">Destination</span>
                      <strong className="telemetry-value">{activeTarget.destination}</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="empty-panel">
                  <Info size={16} />
                  <p>Select a target on the radar to load telemetry.</p>
                </div>
              )}
            </section>

            <section className="panel control-panel">
              <div className="panel-head">
                <div className="panel-head-copy">
                  <span className="section-eyebrow">Control</span>
                  <h2>Radar settings</h2>
                </div>
              </div>

              <div className="control-section">
                <span className="control-label">Sweep speed</span>
                <div className="control-grid" role="group" aria-label="Sweep speed">
                  {[1, 2, 4].map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setSweepSpeed(speed)}
                      className={`control-button control-button--small ${sweepSpeed === speed ? 'is-active' : ''}`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-section">
                <span className="control-label">Target filter</span>
                <div className="control-grid" role="group" aria-label="Target filter">
                  {filterOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFilterCategory(option.value)}
                      className={`control-button control-button--small ${filterCategory === option.value ? 'is-active' : ''}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-section">
                <span className="control-label">Vehicle health</span>
                <div className="status-card">
                  <div className="status-row">
                    <span className="status-label">
                      <Battery size={14} /> Battery
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="battery-bar" aria-hidden="true" style={{ marginBottom: 0 }}>
                        {Array.from({ length: 5 }, (_, index) => (
                          <span
                            key={`battery-${index}`}
                            className={`battery-segment ${index < Math.ceil(batteryPercent / 20) ? 'is-active' : ''}`}
                          />
                        ))}
                      </div>
                      <span className="status-value">{batteryPercent}%</span>
                    </div>
                  </div>

                  <div className="status-row">
                    <span className="status-label">
                      <Satellite size={14} /> GPS lock
                    </span>
                    <span className="status-value">{gpsSatellites} sats / {gpsQuality}</span>
                  </div>

                  <div className="status-row">
                    <span className="status-label">
                      <Signal size={14} /> Signal
                    </span>
                    <span className="status-value">{signalStrength}</span>
                  </div>

                  <button
                    type="button"
                    className="control-button control-button--danger"
                    onClick={() => handleEmergencyTrigger(true)}
                  >
                    Emergency RTH
                  </button>
                </div>
              </div>
            </section>

            <AtcConsole onTriggerEmergency={handleEmergencyTrigger} />
          </aside>
        </div>
      </div>
    </section>
  );
}