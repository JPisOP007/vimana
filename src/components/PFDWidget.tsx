"use client";

import React, { useState, useRef } from 'react';

export default function PFDWidget() {
  const [pitch, setPitch] = useState<number>(0);  // degrees (-30 to +30)
  const [roll, setRoll] = useState<number>(0);    // degrees (-90 to +90)
  const [speed, setSpeed] = useState<number>(240); // knots
  const [altitude, setAltitude] = useState<number>(12000); // feet
  const [heading, setHeading] = useState<number>(180); // degrees
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mouse hover shifts pitch/roll to simulate stick feedback
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    setRoll(Math.round(normX * 55));
    setPitch(Math.round(-normY * 18));

    setSpeed((prev) => Math.min(Math.max(120, Math.round(prev - normY * 0.5)), 480));
    setAltitude((prev) => Math.min(Math.max(200, Math.round(prev + normY * -10)), 35000));
    setHeading((prev) => Math.round((prev + normX * 0.4 + 360) % 360));
  };

  const handleMouseLeave = () => {
    setRoll(0);
    setPitch(0);
  };

  // Speed tape render
  const renderSpeedTicks = () => {
    const ticks = [];
    const minSpeed = Math.floor((speed - 50) / 10) * 10;
    const maxSpeed = Math.floor((speed + 50) / 10) * 10;

    for (let s = minSpeed; s <= maxSpeed; s += 10) {
      if (s < 0) continue;
      const offset = (speed - s) * 2.2; // vertical displacement in px
      const isMajor = s % 20 === 0;

      ticks.push(
        <div
          key={`pfd-spd-${s}`}
          className="absolute right-1 flex items-center transition-all duration-75 text-[9px] font-mono text-cyan-400"
          style={{ transform: `translateY(${offset}px)`, top: 'calc(50% - 6px)' }}
        >
          {isMajor && <span className="text-slate-300 font-bold mr-1.5">{s}</span>}
          <span className="opacity-75">—</span>
        </div>
      );
    }
    return ticks;
  };

  // Altitude tape render
  const renderAltitudeTicks = () => {
    const ticks = [];
    const minAlt = Math.floor((altitude - 500) / 100) * 100;
    const maxAlt = Math.floor((altitude + 500) / 100) * 100;

    for (let a = minAlt; a <= maxAlt; a += 100) {
      if (a < 0) continue;
      const offset = ((altitude - a) / 10) * 2.2;
      const isMajor = a % 500 === 0;

      ticks.push(
        <div
          key={`pfd-alt-${a}`}
          className="absolute left-1 flex items-center transition-all duration-75 text-[9px] font-mono text-cyan-400"
          style={{ transform: `translateY(${offset}px)`, top: 'calc(50% - 6px)' }}
        >
          <span className="opacity-75">—</span>
          {isMajor ? (
            <span className="text-slate-300 font-bold ml-1.5">{(a / 1000).toFixed(1)}k</span>
          ) : (
            <span className="text-slate-500 ml-1.5">{a}</span>
          )}
        </div>
      );
    }
    return ticks;
  };

  return (
    <div className="instrument-shell" style={{ width: '100%' }}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-[320px] overflow-hidden relative select-none cursor-crosshair border border-slate-900 bg-black"
        style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}
      >
        {/* ARTIFICIAL HORIZON SCREEN BLOCK */}
        <div
          className="absolute inset-0 transition-transform duration-75 ease-out origin-center"
          style={{
            transform: `rotate(${-roll}deg) translateY(${pitch * 4.4}px) scale(1.75)`,
          }}
        >
          {/* Sky (Cyber blue-teal gradient) */}
          <div className="absolute top-0 left-0 right-0 h-[320px] bg-gradient-to-b from-[#083344] to-[#0891b2]" />
          {/* Ground (Dark metal grey) */}
          <div className="absolute bottom-0 left-0 right-0 h-[320px] bg-gradient-to-t from-[#0f172a] to-[#1e293b] border-t-2 border-cyan-400/50" />

          {/* Pitch Ladder Marks */}
          <div className="absolute inset-x-0 top-[260px] flex flex-col items-center gap-[44px] pointer-events-none text-slate-200/80 font-mono text-[9px]">
            {/* +20 Pitch */}
            <div className="flex items-center gap-4 w-28 justify-center">
              <span>20</span>
              <div className="h-[1.5px] w-14 bg-white/60 flex justify-between">
                <div className="w-[1.5px] h-2 bg-white/60 -mt-2" />
                <div className="w-[1.5px] h-2 bg-white/60 -mt-2" />
              </div>
              <span>20</span>
            </div>

            {/* +10 Pitch */}
            <div className="flex items-center gap-4 w-28 justify-center">
              <span>10</span>
              <div className="h-[1.5px] w-10 bg-white/60 flex justify-between">
                <div className="w-[1.5px] h-1.5 bg-white/60 -mt-1.5" />
                <div className="w-[1.5px] h-1.5 bg-white/60 -mt-1.5" />
              </div>
              <span>10</span>
            </div>

            {/* Level Horizon line */}
            <div className="h-[2px] w-24 bg-cyan-400/90 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />

            {/* -10 Pitch */}
            <div className="flex items-center gap-4 w-28 justify-center">
              <span>10</span>
              <div className="h-[1.5px] w-10 border-t border-dashed border-white/60 flex justify-between">
                <div className="w-[1.5px] h-1.5 bg-white/60" />
                <div className="w-[1.5px] h-1.5 bg-white/60" />
              </div>
              <span>10</span>
            </div>

            {/* -20 Pitch */}
            <div className="flex items-center gap-4 w-28 justify-center">
              <span>20</span>
              <div className="h-[1.5px] w-14 border-t border-dashed border-white/60 flex justify-between">
                <div className="w-[1.5px] h-2 bg-white/60" />
                <div className="w-[1.5px] h-2 bg-white/60" />
              </div>
              <span>20</span>
            </div>
          </div>
        </div>

        {/* Bank Roll Pointer Index (Arc and triangle at the top) */}
        <div className="absolute top-2 inset-x-0 pointer-events-none flex justify-center text-cyan-400">
          <svg width="120" height="40" viewBox="0 0 120 40" className="opacity-90">
            {/* Bank arc */}
            <path d="M 20,35 A 40,40 0 0,1 100,35" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
            {/* Center pointer */}
            <polygon points="60,10 56,18 64,18" fill="currentColor" />
            <polygon points="60,24 57,20 63,20" fill="none" stroke="currentColor" strokeWidth="1.5"
                     transform={`rotate(${roll} 60 40)`} className="transition-transform duration-75 origin-center" />
          </svg>
        </div>

        {/* HUD STATIC STICK CENTER (Miniature Aircraft Symbol) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <svg width="64" height="24" viewBox="0 0 64 24" fill="none" className="text-orange-500 drop-shadow-[0_0_4px_rgba(249,115,22,0.8)]">
            <path d="M 4,12 H 24 L 28,16 H 36 L 40,12 H 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="12" r="3" fill="currentColor" />
          </svg>
        </div>

        {/* LEFT SPEED TAPE BOX */}
        <div className="absolute left-0 inset-y-6 w-14 bg-black/85 border-r border-slate-900 overflow-hidden">
          <div className="absolute inset-0">{renderSpeedTicks()}</div>
          <div className="absolute left-1 right-1 top-[50%] -translate-y-[50%] h-6 bg-slate-900 border border-cyan-500 rounded flex items-center justify-center font-mono font-bold text-[10px] text-cyan-400">
            {speed} KT
          </div>
          <div className="absolute top-1 inset-x-0 text-center text-[7px] font-mono text-slate-500 uppercase tracking-widest">
            SPD
          </div>
        </div>

        {/* RIGHT ALTITUDE TAPE BOX */}
        <div className="absolute right-0 inset-y-6 w-16 bg-black/85 border-l border-slate-900 overflow-hidden">
          <div className="absolute inset-0">{renderAltitudeTicks()}</div>
          <div className="absolute right-1 left-1 top-[50%] -translate-y-[50%] h-6 bg-slate-900 border border-cyan-500 rounded flex items-center justify-center font-mono font-bold text-[10px] text-cyan-400">
            {altitude} FT
          </div>
          <div className="absolute top-1 inset-x-0 text-center text-[7px] font-mono text-slate-500 uppercase tracking-widest">
            ALT
          </div>
        </div>

        {/* BOTTOM BEARING DIAL */}
        <div className="absolute bottom-0 inset-x-0 h-6 bg-black/95 border-t border-slate-900 flex items-center justify-center font-mono text-[10px] text-cyan-400">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">HDG:</span>
            <span className="font-bold text-white bg-slate-900 px-1 py-0.5 rounded border border-slate-800">
              {heading.toString().padStart(3, '0')}°
            </span>
            <span className="font-bold text-orange-500">
              {heading >= 338 || heading < 23 ? 'N' : ''}
              {heading >= 23 && heading < 68 ? 'NE' : ''}
              {heading >= 68 && heading < 113 ? 'E' : ''}
              {heading >= 113 && heading < 158 ? 'SE' : ''}
              {heading >= 158 && heading < 203 ? 'S' : ''}
              {heading >= 203 && heading < 248 ? 'SW' : ''}
              {heading >= 248 && heading < 293 ? 'W' : ''}
              {heading >= 293 && heading < 338 ? 'NW' : ''}
            </span>
          </div>
        </div>

        {/* TOP SYSTEM STATUS BAR */}
        <div className="absolute top-0 inset-x-0 h-6 bg-black/70 flex items-center justify-between px-3 font-mono text-[9px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">AP HOLD</span>
            <span className="text-cyan-500">AP: ON</span>
          </div>
          <div className="flex items-center gap-2">
            <span>R: {roll}°</span>
            <span>P: {pitch}°</span>
          </div>
        </div>
      </div>

      {/* Guide label */}
      <div className="bg-[#11141d] p-3 rounded-lg text-xs font-mono text-slate-400 flex items-center gap-2"
           style={{ marginTop: 'var(--space-3)', borderRadius: 'var(--radius-lg)' }}>
        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent)' }} />
        <span>Hover cursor across horizon canvas to dynamically pitch, roll, and vary airspeed.</span>
      </div>
    </div>
  );
}
