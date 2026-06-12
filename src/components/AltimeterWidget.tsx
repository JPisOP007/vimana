"use client";

import React, { useState } from 'react';

export default function AltimeterWidget() {
  const [altitude, setAltitude] = useState<number>(5500); // feet
  const [baroPressure, setBaroPressure] = useState<number>(29.92); // inHg

  // Needle angles
  const longNeedleAngle = ((altitude % 1000) / 1000) * 360;       // 100-ft needle spins 360deg per 1k ft
  const mediumNeedleAngle = ((altitude % 10000) / 10000) * 360;   // 1,000-ft needle spins 360deg per 10k ft
  const shortNeedleAngle = ((altitude % 100000) / 100000) * 360; // 10,000-ft needle spins 360deg per 100k ft

  const handleKnobClick = () => {
    setBaroPressure((prev) => {
      let next = prev + 0.05;
      if (next > 30.15) next = 29.80;
      return parseFloat(next.toFixed(2));
    });
  };

  return (
    <div className="instrument-shell" style={{ width: '100%' }}>
      <div className="flex flex-col items-center justify-center p-6 relative bg-[#11141d]"
           style={{ borderRadius: 'var(--radius-lg)' }}>
        
        {/* SVG Circular Dial Face */}
        <div className="w-[200px] h-[200px] relative select-none">
          <svg width="200" height="200" viewBox="0 0 200 200">
            {/* Background Bezel */}
            <circle cx="100" cy="100" r="95" fill="#080a0f" stroke="#1f2937" strokeWidth="3" />
            <circle cx="100" cy="100" r="90" fill="#0c0e14" />

            {/* Concentric rings */}
            <circle cx="100" cy="100" r="62" stroke="rgba(6, 182, 212, 0.08)" strokeWidth="1" strokeDasharray="2 3" fill="none" />

            {/* Dial Numbers 0 to 9 & Major Ticks */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const angle = (num * 36) * Math.PI / 180;
              const textX = 100 + Math.sin(angle) * 72;
              const textY = 100 - Math.cos(angle) * 72 + 4.5;
              
              const tickX1 = 100 + Math.sin(angle) * 88;
              const tickY1 = 100 - Math.cos(angle) * 88;
              const tickX2 = 100 + Math.sin(angle) * 81;
              const tickY2 = 100 - Math.cos(angle) * 81;

              return (
                <g key={`alt-num-${num}`}>
                  <line x1={tickX1} y1={tickY1} x2={tickX2} y2={tickY2} stroke="#cbd5e1" strokeWidth="2.0" />
                  <text
                    x={textX}
                    y={textY}
                    fill="#cbd5e1"
                    fontFamily="ui-monospace, monospace"
                    fontWeight="bold"
                    fontSize="13"
                    textAnchor="middle"
                  >
                    {num}
                  </text>
                </g>
              );
            })}

            {/* Minor Ticks (every 20 feet / 7.2 degrees) */}
            {Array.from({ length: 50 }).map((_, idx) => {
              if (idx % 5 === 0) return null; // skip major
              const angle = (idx * 7.2) * Math.PI / 180;
              const tickX1 = 100 + Math.sin(angle) * 88;
              const tickY1 = 100 - Math.cos(angle) * 88;
              const tickX2 = 100 + Math.sin(angle) * 84;
              const tickY2 = 100 - Math.cos(angle) * 84;
              return (
                <line key={`alt-tick-${idx}`} x1={tickX1} y1={tickY1} x2={tickX2} y2={tickY2} stroke="#475569" strokeWidth="1" />
              );
            })}

            {/* Kohlsman subscale pressure window */}
            <rect x="126" y="90" width="34" height="18" rx="2" fill="#080a0f" stroke="#1f2937" strokeWidth="1" />
            <text x="143" y="102" fill="#06b6d4" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="bold" textAnchor="middle">
              {baroPressure}
            </text>
            <text x="143" y="85" fill="#64748b" fontFamily="sans-serif" fontSize="6.5" fontWeight="bold" textAnchor="middle">
              BARO
            </text>

            {/* Digital altitude display ticker */}
            <rect x="66" y="124" width="68" height="20" rx="2" fill="#080a0f" stroke="#1f2937" strokeWidth="1" />
            <text x="100" y="138" fill="#22c55e" fontFamily="ui-monospace, monospace" fontSize="11" fontWeight="bold" textAnchor="middle">
              {altitude.toString().padStart(5, '0')}
            </text>

            {/* 10,000-ft needle (thin, long, outer triangle pointer) */}
            <g transform={`rotate(${shortNeedleAngle} 100 100)`}>
              <line x1="100" y1="100" x2="100" y2="28" stroke="#ef4444" strokeWidth="1" />
              <polygon points="100,20 97,28 103,28" fill="#ef4444" />
            </g>

            {/* 1,000-ft needle (short, broad) */}
            <g transform={`rotate(${mediumNeedleAngle} 100 100)`}>
              <polygon points="100,46 105,65 101.5,100 98.5,100 95,65" fill="#f8fafc" stroke="#080a0f" strokeWidth="0.5" />
              <line x1="100" y1="46" x2="100" y2="100" stroke="#1e293b" strokeWidth="1" />
            </g>

            {/* 100-ft needle (long, narrow) */}
            <g transform={`rotate(${longNeedleAngle} 100 100)`}>
              <polygon points="100,24 103.5,36 101,100 99,100 96.5,36" fill="#f8fafc" stroke="#475569" strokeWidth="0.5" />
              <circle cx="100" cy="35" r="2" fill="#06b6d4" />
            </g>

            {/* Center Cap Pin */}
            <circle cx="100" cy="100" r="6" fill="#1e293b" stroke="#f8fafc" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="2.5" fill="#080a0f" />
          </svg>

          {/* Baro adjustment knob */}
          <button
            onClick={handleKnobClick}
            type="button"
            className="absolute bottom-1 left-2 w-8 h-8 rounded-full bg-[#181d2a] hover:bg-[#202738] border border-slate-700 shadow flex items-center justify-center cursor-pointer transition-all active:scale-95"
            style={{ borderRadius: 'var(--radius-pill)', border: '1px solid var(--border)' }}
            title="Adjust Baro Pressure"
          >
            <span className="text-[10px] font-bold text-cyan-400 font-mono">B</span>
          </button>
        </div>

        {/* Altitude slider */}
        <div className="w-full mt-6 flex flex-col gap-2">
          <div className="flex justify-between font-mono text-[11px] text-slate-400">
            <span>FLIGHT ALTITUDE COMMAND</span>
            <span className="text-cyan-400 font-bold">ALT: {altitude} FT</span>
          </div>
          <input
            type="range"
            min="0"
            max="30000"
            step="100"
            value={altitude}
            onChange={(e) => setAltitude(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            style={{ accentColor: 'var(--accent)', height: '6px' }}
          />
          <div className="flex justify-between text-[9px] text-slate-500 font-mono">
            <span>0 FT (GND)</span>
            <span>30,000 FT (CRUISE)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
