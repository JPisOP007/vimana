"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Radio, ShieldAlert, Terminal, VolumeX } from 'lucide-react';

interface AtcConsoleProps {
  onTriggerEmergency?: (active: boolean) => void;
}

interface LogMessage {
  time: string;
  sender: string;
  message: string;
  type: 'atc' | 'pilot' | 'system' | 'warning';
}

const CONSOLE_LOGS = [
  { sender: 'ATC (Mumbai)', message: 'Indigo 445, turn left heading 260, descend and maintain flight level 120.', type: 'atc' },
  { sender: 'IND445', message: 'Left turn heading 260, descending FL120, Indigo 445.', type: 'pilot' },
  { sender: 'ATC (Mumbai)', message: 'AIC101, contact Mumbai radar on 127.85, good day.', type: 'atc' },
  { sender: 'AIC101', message: '127.85, switching over, Air India 101 heavy.', type: 'pilot' },
  { sender: 'SYSTEM', message: 'Secondary radar alignment complete. Weather radar reports clear sector.', type: 'system' },
  { sender: 'ATC (Delhi)', message: 'SpiceJet 902, radar contact, climb and maintain flight level 280.', type: 'atc' },
  { sender: 'SPJ902', message: 'Climbing FL280, SpiceJet 902.', type: 'pilot' },
  { sender: 'VT-NSH', message: 'Mumbai tower, Cessna VT-NSH inbound at 4,500 feet request landing clearance.', type: 'pilot' },
  { sender: 'ATC (Mumbai)', message: 'VT-NSH, squawk 1200, report field in sight.', type: 'atc' },
];

export default function AtcConsole({ onTriggerEmergency }: AtcConsoleProps) {
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [squawkCode, setSquawkCode] = useState<string>('1200');
  const [hazardState, setHazardState] = useState<'normal' | 'emergency' | 'comms'>('normal');
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const formattedLogs = CONSOLE_LOGS.map((log, index) => {
      const timestamp = new Date(Date.now() - (10 - index) * 30000);

      return {
        time: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        sender: log.sender,
        message: log.message,
        type: log.type as LogMessage['type'],
      };
    });

    setLogs(formattedLogs);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const randomCallsign = ['IND445', 'AIC101', 'SPJ902', 'AERO-CARGO', 'VT-NSH', 'VTR303'][
        Math.floor(Math.random() * 6)
      ];

      const messages = [
        `Maintaining FL${240 + Math.floor(Math.random() * 100)}, wind calm.`,
        'Requesting heading correction to avoid convective clouds.',
        `Radar contact established, passing flight level ${150 + Math.floor(Math.random() * 80)}.`,
        'Reporting light turbulence at current altitude, request FL change.',
        'Checking in, stable approach on ILS Runway 27.',
      ];

      const sender = Math.random() > 0.4 ? randomCallsign : 'ATC (Radar)';
      const type = sender === 'ATC (Radar)' ? 'atc' : 'pilot';

      setLogs((previousLogs) => [
        ...previousLogs.slice(-16),
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          sender,
          message: messages[Math.floor(Math.random() * messages.length)],
          type,
        },
      ]);
    }, 8000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleSquawkChange = (code: string, state: 'normal' | 'emergency' | 'comms') => {
    setSquawkCode(code);
    setHazardState(state);

    let systemMessage = '';
    let logType: 'system' | 'warning' = 'system';

    if (state === 'emergency') {
      systemMessage = 'ALERT: SQUAWK 7700 EMERGENCY SIGNAL DETECTED. VECTOR PRIORITY GRANTED.';
      logType = 'warning';
      onTriggerEmergency?.(true);
    } else if (state === 'comms') {
      systemMessage = 'WARNING: SQUAWK 7600 LOST COMMS SIGNAL DETECTED. MONITORING STANDBY TRANSPONDER.';
      logType = 'warning';
      onTriggerEmergency?.(false);
    } else {
      systemMessage = 'INFO: TRANSPONDER RESTORED TO GENERAL SQUAWK 1200.';
      onTriggerEmergency?.(false);
    }

    setLogs((previousLogs) => [
      ...previousLogs,
      {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        sender: 'ATC WATCH',
        message: systemMessage,
        type: logType,
      },
    ]);
  };

  return (
    <section className="console-panel" aria-label="ATC console" style={{ background: 'var(--bg-surface)' }}>
      <div className="panel-head" style={{ marginBottom: 'var(--space-3)' }}>
        <div className="panel-head-copy">
          <span className="section-eyebrow">Comm link</span>
          <h2>ATC console</h2>
        </div>
        <span className="status-badge">SQ {squawkCode}</span>
      </div>

      {/* Toggle controllers */}
      <div className="control-grid" role="group" aria-label="Squawk modes" style={{ marginBottom: 'var(--space-3)' }}>
        <button
          type="button"
          onClick={() => handleSquawkChange('7700', 'emergency')}
          className={`control-button ${hazardState === 'emergency' ? 'control-button--danger is-active' : ''}`}
          style={{ flex: 1 }}
        >
          <ShieldAlert size={14} />
          <span>7700 Emer</span>
        </button>

        <button
          type="button"
          onClick={() => handleSquawkChange('7600', 'comms')}
          className={`control-button ${hazardState === 'comms' ? 'is-active' : ''}`}
          style={{ flex: 1 }}
        >
          <VolumeX size={14} />
          <span>7600 Comms</span>
        </button>

        <button
          type="button"
          onClick={() => handleSquawkChange('1200', 'normal')}
          className={`control-button ${hazardState === 'normal' ? 'is-active' : ''}`}
          style={{ flex: 1 }}
        >
          <Radio size={14} />
          <span>1200 Norm</span>
        </button>
      </div>

      {/* Monospace Scrolling Log Container */}
      <div className="console-log scrollbar-thin" aria-live="polite" aria-atomic="false"
           style={{
             maxHeight: '180px',
             overflowY: 'auto',
             backgroundColor: 'var(--bg-base)',
             padding: 'var(--space-3)',
             borderRadius: 'var(--radius-sm)',
             border: '1px solid var(--border)',
             display: 'flex',
             flexDirection: 'column',
             gap: '6px'
           }}>
        {logs.map((log, index) => {
          let typeColor = 'text-cyan-400';
          if (log.type === 'warning') typeColor = 'text-red-500';
          else if (log.type === 'pilot') typeColor = 'text-slate-400';
          else if (log.type === 'system') typeColor = 'text-green-400';

          return (
            <div key={`${log.time}-${index}`} className="flex flex-col md:flex-row gap-1 text-[11px] font-mono leading-tight">
              <span className="text-slate-600">[{log.time}]</span>
              <span className={`${typeColor} font-bold`} style={{ minWidth: '95px' }}>{log.sender}:</span>
              <span className="text-slate-300 flex-1 text-left">{log.message}</span>
            </div>
          );
        })}
        <div ref={logEndRef} />
      </div>

      {/* Listen only tag */}
      <div className="console-status" style={{ marginTop: 'var(--space-2)' }}>
        <Terminal size={12} className="text-slate-500" />
        <span className="text-[10px] font-mono text-slate-500 tracking-wider">DUPLEX MONITOR</span>
      </div>
    </section>
  );
}