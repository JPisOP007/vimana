"use client";

import React, { useState, useRef, useEffect } from 'react';

export default function HUDOverlay() {
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hasPointer, setHasPointer] = useState<boolean>(false);
  const [targetLock, setTargetLock] = useState<boolean>(false);
  const [targetCoords, setTargetCoords] = useState<{ x: number; y: number }>({ x: 140, y: 90 });
  const [mach, setMach] = useState<number>(0.84);
  const [gForce, setGForce] = useState<number>(1.0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Track pointer for boresight target lock
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    setCoords({ x: relativeX, y: relativeY });
    setHasPointer(true);

    const dx = relativeX - targetCoords.x;
    const dy = relativeY - targetCoords.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 24) {
      setTargetLock(true);
      setGForce(parseFloat((1.0 + Math.random() * 6.2).toFixed(1)));
      setMach(parseFloat((0.84 + Math.random() * 0.45).toFixed(2)));
    } else {
      setTargetLock(false);
      setGForce(1.0);
      setMach(0.84);
    }
  };

  const handleMouseLeave = () => {
    setHasPointer(false);
    setTargetLock(false);
    setGForce(1.0);
    setMach(0.84);
  };

  // Slowly drift target box when not locked to simulate real tracking dynamics
  useEffect(() => {
    const interval = setInterval(() => {
      if (!targetLock) {
        setTargetCoords({
          x: 60 + Math.random() * 220,
          y: 50 + Math.random() * 140,
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [targetLock]);

  return (
    <div className="hud-shell" style={{ width: '100%' }}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-[320px] overflow-hidden relative select-none cursor-crosshair bg-[#06080f]"
        style={{
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          boxShadow: 'inset 0 0 24px rgba(6, 182, 212, 0.08)',
        }}
      >
        {/* Radar concentric visor circles */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[140px] h-[140px] rounded-full border border-cyan-500/10 border-dashed" />
          <div className="w-[240px] h-[240px] rounded-full border border-cyan-500/5" />
        </div>

        {/* Central HUD boresight aiming reticle */}
        <div
          className="absolute pointer-events-none transition-transform duration-75 ease-out"
          style={{
            left: hasPointer ? coords.x : '50%',
            top: hasPointer ? coords.y : '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-cyan-400 drop-shadow-[0_0_3px_rgba(6,182,212,0.6)]">
            <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="1.2" />
            <line x1="24" y1="2" x2="24" y2="10" stroke="currentColor" strokeWidth="1.2" />
            <line x1="24" y1="38" x2="24" y2="46" stroke="currentColor" strokeWidth="1.2" />
            <line x1="2" y1="24" x2="10" y2="24" stroke="currentColor" strokeWidth="1.2" />
            <line x1="38" y1="24" x2="46" y2="24" stroke="currentColor" strokeWidth="1.2" />
            {/* Corner ticks */}
            <path d="M 8,8 L 12,12 M 40,8 L 36,12 M 8,40 L 12,36 M 40,40 L 36,36" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        {/* Dynamic target tracking window */}
        <div
          className={`absolute transition-all duration-200 border -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
            targetLock
              ? 'border-red-500 bg-red-500/5 w-10 h-10 shadow-[0_0_10px_rgba(239,68,68,0.7)]'
              : 'border-cyan-400/40 w-8 h-8 shadow-[0_0_4px_rgba(6,182,212,0.2)]'
          }`}
          style={{
            left: targetCoords.x,
            top: targetCoords.y,
            borderRadius: '2px',
          }}
        >
          {/* Target lock box crosshairs */}
          {targetLock && <div className="absolute w-1 h-1 bg-red-500 rounded-full" />}

          {/* Target status tag */}
          <div
            className={`absolute top-full left-0 mt-1 font-mono text-[8px] leading-tight ${
              targetLock ? 'text-red-500 font-bold' : 'text-cyan-400/60'
            }`}
          >
            {targetLock ? (
              <>
                <div>STT LOCK</div>
                <div>RNG: {(3.8 + Math.random() * 0.2).toFixed(1)} NM</div>
                <div>CLS: +340KT</div>
              </>
            ) : (
              <>
                <div>TRK #1094</div>
                <div>AZ: 184°</div>
              </>
            )}
          </div>
        </div>

        {/* Telemetry data side tags */}
        {/* Left column */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-cyan-400/80 flex flex-col gap-0.5">
          <div>ARM: SIDEWINDER-9X</div>
          <div>FLAPS: AUTO (2°)</div>
          <div className={targetLock ? 'text-red-500 font-bold' : ''}>
            RADAR: {targetLock ? 'STT LOCK' : 'TWS SEARCH'}
          </div>
        </div>

        {/* Right column */}
        <div className="absolute top-4 right-4 font-mono text-[9px] text-cyan-400/80 flex flex-col items-end gap-0.5">
          <div>MACH: {mach.toFixed(2)}</div>
          <div className={gForce > 4.5 ? 'text-red-500 font-bold' : ''}>
            G-FORCE: {gForce.toFixed(1)} G
          </div>
          <div>FUEL: 8,400 PPH</div>
        </div>

        {/* Bottom column left */}
        <div className="absolute bottom-4 left-4 font-mono text-[9px] text-cyan-400/80 flex flex-col gap-0.5">
          <div>AOA: 4.8°</div>
          <div>ELEV: 12%</div>
          <div>APPR PROFILE</div>
        </div>

        {/* Bottom column right */}
        <div className="absolute bottom-4 right-4 font-mono text-[9px] text-cyan-400/80 flex flex-col items-end gap-0.5">
          <div>COMP: MIL-STD</div>
          <div>SENSORS: FLIR/AG</div>
          <div className="text-orange-500 font-bold">FLARE/CHAFF: 30</div>
        </div>

        {/* Pitch guide ticks */}
        <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 flex justify-between pointer-events-none text-cyan-500/30">
          <div className="flex flex-col items-start gap-1">
            <span className="text-[7px] font-mono">FPM-L</span>
            <div className="h-[1.5px] w-6 bg-cyan-500/20 relative">
              <div className="absolute top-0 right-0 h-3 w-[1.5px] bg-cyan-500/20" />
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[7px] font-mono">FPM-R</span>
            <div className="h-[1.5px] w-6 bg-cyan-500/20 relative">
              <div className="absolute top-0 left-0 h-3 w-[1.5px] bg-cyan-500/20" />
            </div>
          </div>
        </div>

        {/* SHOOT WARNING DISPLAY */}
        {targetLock && (
          <div className="absolute top-[28%] inset-x-0 text-center pointer-events-none">
            <span className="px-3 py-1 bg-red-950/70 border border-red-500 text-red-500 font-mono text-[9px] font-bold tracking-widest rounded animate-pulse">
              SHOOT SHOOT SHOOT
            </span>
          </div>
        )}
      </div>

      {/* Instruction guidelines */}
      <div className="bg-[#11141d] p-3 rounded-lg text-xs font-mono text-slate-400 flex items-center gap-2"
           style={{ marginTop: 'var(--space-3)', borderRadius: 'var(--radius-lg)' }}>
        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" style={{ backgroundColor: 'var(--accent)' }} />
        <span>Position cursor overlay directly onto the target blip inside the screen visor to acquire lock.</span>
      </div>
    </div>
  );
}
