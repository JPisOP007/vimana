"use client";

import React, { useEffect, useRef, useState } from 'react';

export interface RadarTarget {
  id: string;
  callsign: string;
  aircraftType: string;
  altitude: number; // in hundreds of feet
  speed: number;    // knots
  heading: number;  // degrees (0-360)
  squawk: string;   // 4-digit octal
  category: 'Commercial' | 'Military' | 'Cargo' | 'General';
  status: 'En Route' | 'Descending' | 'Ascending' | 'Alert';
  origin: string;
  destination: string;
  x: number;        // normalized position (-1 to 1)
  y: number;        // normalized position (-1 to 1)
  trail: { x: number; y: number }[];
}

interface RadarViewProps {
  selectedTargetId?: string;
  onSelectTarget?: (target: RadarTarget) => void;
  sweepSpeed?: number; // multiplier
  filterCategory?: string; // 'All' or specific categories
  emergencyTrigger?: boolean; // force emergency alert
}

const INITIAL_TARGETS: RadarTarget[] = [
  {
    id: 'T1',
    callsign: 'AIC101',
    aircraftType: 'B777-300ER',
    altitude: 350,
    speed: 485,
    heading: 75,
    squawk: '2345',
    category: 'Commercial',
    status: 'En Route',
    origin: 'DEL',
    destination: 'JFK',
    x: 0.3,
    y: -0.4,
    trail: []
  },
  {
    id: 'T2',
    callsign: 'IAF-M29',
    aircraftType: 'Mig-29 UPG',
    altitude: 420,
    speed: 620,
    heading: 210,
    squawk: '7777',
    category: 'Military',
    status: 'Alert',
    origin: 'LOHEGAON AFS',
    destination: 'SECTOR-4 CAP',
    x: -0.5,
    y: 0.2,
    trail: []
  },
  {
    id: 'T3',
    callsign: 'IND841',
    aircraftType: 'A320neo',
    altitude: 180,
    speed: 380,
    heading: 120,
    squawk: '4201',
    category: 'Commercial',
    status: 'Descending',
    origin: 'BOM',
    destination: 'BLR',
    x: 0.1,
    y: 0.5,
    trail: []
  },
  {
    id: 'T4',
    callsign: 'SPJ902',
    aircraftType: 'B737-MAX8',
    altitude: 280,
    speed: 420,
    heading: 340,
    squawk: '1022',
    category: 'Commercial',
    status: 'En Route',
    origin: 'MAA',
    destination: 'DEL',
    x: -0.2,
    y: -0.6,
    trail: []
  },
  {
    id: 'T5',
    callsign: 'AERO-CARGO',
    aircraftType: 'B747-8F',
    altitude: 310,
    speed: 460,
    heading: 90,
    squawk: '5512',
    category: 'Cargo',
    status: 'En Route',
    origin: 'HKG',
    destination: 'BOM',
    x: -0.6,
    y: -0.2,
    trail: []
  },
  {
    id: 'T6',
    callsign: 'VT-NSH',
    aircraftType: 'Cessna 172',
    altitude: 45,
    speed: 110,
    heading: 180,
    squawk: '1200',
    category: 'General',
    status: 'Ascending',
    origin: 'HYD',
    destination: 'PNQ',
    x: 0.5,
    y: 0.3,
    trail: []
  }
];

export default function RadarView({
  selectedTargetId,
  onSelectTarget,
  sweepSpeed = 1,
  filterCategory = 'All',
  emergencyTrigger = false,
}: RadarViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [targets, setTargets] = useState<RadarTarget[]>(INITIAL_TARGETS);
  const targetsRef = useRef<RadarTarget[]>(INITIAL_TARGETS);
  const angleRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    targetsRef.current = targets;
  }, [targets]);

  useEffect(() => {
    const fetchTargets = async () => {
      try {
        const response = await fetch('/api/targets');
        if (response.ok) {
          const data = await response.json();
          setTargets(data);
        }
      } catch (err) {
        console.error('Failed to fetch radar targets from backend API:', err);
      }
    };
    fetchTargets();
  }, []);

  // Update positions & trails periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setTargets((prevTargets) =>
        prevTargets.map((target) => {
          let squawk = target.squawk;
          let status = target.status;
          if (emergencyTrigger && target.id === 'T1') {
            squawk = '7700';
            status = 'Alert';
          }

          const headingRad = (target.heading * Math.PI) / 180;
          const velocity = target.speed * 0.00003;
          let dx = Math.sin(headingRad) * velocity;
          let dy = -Math.cos(headingRad) * velocity;

          let newX = target.x + dx;
          let newY = target.y + dy;

          const dist = Math.sqrt(newX * newX + newY * newY);
          if (dist > 0.95) {
            newX = -newX * 0.9;
            newY = -newY * 0.9;
          }

          const newTrail = [...target.trail, { x: target.x, y: target.y }].slice(-8);

          return {
            ...target,
            x: newX,
            y: newY,
            squawk,
            status,
            trail: newTrail,
          };
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, [emergencyTrigger]);

  // Main canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.width;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const center = width / 2;
      const radius = center * 0.9;

      // Dark obsidian background trace fade
      ctx.fillStyle = 'rgba(8, 10, 15, 0.22)';
      ctx.fillRect(0, 0, width, height);

      // Increment sweep angle
      angleRef.current = (angleRef.current + 0.012 * sweepSpeed) % (Math.PI * 2);
      const sweepAngle = angleRef.current;

      // Concentric rings (thin strokes, cyber cyan)
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.12)';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;

      const rings = [0.25, 0.5, 0.75, 1.0];
      rings.forEach((scale) => {
        ctx.beginPath();
        ctx.arc(center, center, radius * scale, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
        ctx.font = '9px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(scale * 150)} NM`, center, center - radius * scale + 12);
      });

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(center - radius, center);
      ctx.lineTo(center + radius, center);
      ctx.moveTo(center, center - radius);
      ctx.lineTo(center, center + radius);
      ctx.stroke();

      // Cardinal directions
      ctx.fillStyle = 'rgba(6, 182, 212, 0.6)';
      ctx.font = '10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('000° N', center, center - radius - 12);
      ctx.fillText('180° S', center, center + radius + 12);
      ctx.fillText('090° E', center + radius + 20, center);
      ctx.fillText('270° W', center - radius - 20, center);

      // Radial ticks (every 30 degrees)
      for (let i = 0; i < 360; i += 30) {
        if (i % 90 === 0) continue;
        const rad = (i * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(center + Math.sin(rad) * (radius * 0.95), center - Math.cos(rad) * (radius * 0.95));
        ctx.lineTo(center + Math.sin(rad) * radius, center - Math.cos(rad) * radius);
        ctx.stroke();
      }

      const visibleTargets = targetsRef.current;

      visibleTargets.forEach((target) => {
        if (filterCategory !== 'All' && target.category !== filterCategory) return;

        const targetX = center + target.x * radius;
        const targetY = center + target.y * radius;

        let targetAngle = Math.atan2(targetY - center, targetX - center);
        if (targetAngle < 0) targetAngle += Math.PI * 2;

        let diff = sweepAngle - targetAngle;
        if (diff < 0) diff += Math.PI * 2;

        let intensity = 0;
        if (diff < Math.PI / 2) {
          intensity = 1.0 - diff / (Math.PI / 2);
        } else {
          intensity = 0.15;
        }

        const isSelected = target.id === selectedTargetId;
        const isEmergency = target.squawk === '7700' || target.status === 'Alert';

        // Palette colors
        let colorStr = '6, 182, 212'; // cyan
        if (isEmergency) {
          colorStr = '239, 68, 68'; // red danger
        } else if (target.category === 'Military') {
          colorStr = '249, 115, 22'; // orange warning/tactical
        }

        // Draw Trails
        target.trail.forEach((pos, idx) => {
          const trailX = center + pos.x * radius;
          const trailY = center + pos.y * radius;
          const trailAlpha = (idx / target.trail.length) * 0.18 * intensity;
          ctx.fillStyle = `rgba(${colorStr}, ${trailAlpha})`;
          ctx.beginPath();
          ctx.arc(trailX, trailY, 2, 0, Math.PI * 2);
          ctx.fill();
        });

        // Draw Target Blip (Specific shape based on category)
        ctx.shadowColor = `rgba(${colorStr}, 0.8)`;
        ctx.shadowBlur = isSelected ? 12 : 4;
        ctx.fillStyle = `rgba(${colorStr}, ${intensity * 0.8 + 0.2})`;
        ctx.strokeStyle = `rgba(${colorStr}, ${intensity * 0.9 + 0.1})`;
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        if (isEmergency) {
          // Warning pulsing triangle
          const size = isSelected ? 7 : 5;
          ctx.moveTo(targetX, targetY - size);
          ctx.lineTo(targetX + size, targetY + size);
          ctx.lineTo(targetX - size, targetY + size);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (target.category === 'Military') {
          // Tactical diamond
          const size = isSelected ? 6 : 4.5;
          ctx.moveTo(targetX, targetY - size);
          ctx.lineTo(targetX + size, targetY);
          ctx.lineTo(targetX, targetY + size);
          ctx.lineTo(targetX - size, targetY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (target.category === 'Cargo') {
          // Cargo square
          const size = isSelected ? 5 : 3.5;
          ctx.rect(targetX - size, targetY - size, size * 2, size * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          // Civilian circle
          ctx.arc(targetX, targetY, isSelected ? 4.5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Heading vector lines (representing velocity track)
        const vectorLen = (target.speed / 100) * 8;
        const headingRad = (target.heading * Math.PI) / 180;
        ctx.strokeStyle = `rgba(${colorStr}, ${intensity * 0.5 + 0.15})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(targetX, targetY);
        ctx.lineTo(targetX + Math.sin(headingRad) * vectorLen, targetY - Math.cos(headingRad) * vectorLen);
        ctx.stroke();

        // Target Text Overlays (Coordinates and identifiers)
        if (intensity > 0.25 || isSelected) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = isSelected
            ? '#FFFFFF'
            : isEmergency
            ? 'rgba(239, 68, 68, 0.9)'
            : 'rgba(6, 182, 212, 0.9)';
          ctx.font = isSelected ? 'bold 9px ui-monospace, monospace' : '9px ui-monospace, monospace';
          ctx.textAlign = 'left';

          ctx.fillText(
            `${target.callsign}${isEmergency ? ' *EMER*' : ''}`,
            targetX + 8,
            targetY - 4
          );
          ctx.fillText(
            `F${target.altitude} / ${target.speed}KT`,
            targetX + 8,
            targetY + 6
          );
        }
      });

      // Sweep Line & glow
      ctx.shadowBlur = 0;
      const sweepX = center + Math.cos(sweepAngle) * radius;
      const sweepY = center + Math.sin(sweepAngle) * radius;

      const sweepGrad = ctx.createRadialGradient(center, center, radius * 0.1, center, center, radius);
      sweepGrad.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
      sweepGrad.addColorStop(1, 'rgba(6, 182, 212, 0.01)');

      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, sweepAngle - 0.22, sweepAngle);
      ctx.lineTo(center, center);
      ctx.fill();

      // Leading beam
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(sweepX, sweepY);
      ctx.stroke();

      // Bezel
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [sweepSpeed, filterCategory, selectedTargetId, emergencyTrigger]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !onSelectTarget) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const center = canvas.width / 2;
    const radius = center * 0.9;

    let closestTarget: RadarTarget | null = null;
    let minDistance = 20;

    targetsRef.current.forEach((target) => {
      if (filterCategory !== 'All' && target.category !== filterCategory) return;

      const targetX = center + target.x * radius;
      const targetY = center + target.y * radius;

      const dx = clickX - targetX;
      const dy = clickY - targetY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < minDistance) {
        minDistance = dist;
        closestTarget = target;
      }
    });

    if (closestTarget) {
      onSelectTarget(closestTarget);
    }
  };

  return (
    <div ref={containerRef} className="radar-scope" style={{ width: '100%', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{
          display: 'block',
          width: '100%',
          cursor: 'crosshair',
          borderRadius: '50%',
          backgroundColor: '#080a0f',
          boxShadow: 'inset 0 0 32px rgba(6, 182, 212, 0.12)',
        }}
      />
      <div className="radar-status">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping inline-block" style={{ backgroundColor: 'var(--accent)' }} />
        <span className="ml-1 text-[9px] font-mono tracking-widest text-cyan-400">SYS SWEEP</span>
      </div>
    </div>
  );
}
