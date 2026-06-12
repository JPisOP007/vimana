export type Listing = {
  slug: string;
  title: string;
  partNumber: string; // Used for "Install Command"
  aircraft: string;   // Used for "Framework / Stack"
  condition: 'New' | 'Used' | 'Refurbished'; // Used for "Status"
  certification: string; // Used for "Dependencies"
  seller: string;      // Used for "Creator Name"
  location: string;    // Used for "Creator Tagline"
  price: string;       // Used for "License / Price"
  stock: string;       // Used for "Downloads"
  summary: string;     // Short summary
  featured?: boolean;
  category: '3D' | 'HUD' | 'Instrument' | 'Console';
  views: string;
  description: string;
  codeSnippet: string;
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/marketplace', label: 'Component Gallery' },
  { href: '/dashboard', label: 'ATC Radar Hub' },
  { href: '/about', label: 'Registry Info' },
  { href: '/contact', label: 'Upload' }
];

export const heroStats = [
  { value: '6 Blocks', label: 'aerospace widgets' },
  { value: '4,200+', label: 'code copies' },
  { value: 'MIT', label: 'open-source license' }
];

export const trustSignals = [
  'Zero external assets — procedurally generated',
  'Copy-paste React & Tailwind templates',
  'Three.js & Canvas hardware-accelerated animations',
  'Fully typed TypeScript interfaces'
];

export const audiences = [
  {
    title: 'Sim Developers',
    text: 'Acquire precise vector layouts and 3D web rendering modules for cockpit dashboards.'
  },
  {
    title: 'Frontend Engineers',
    text: 'Wow users with HUD overlays, sweeping radar canvas elements, and animated dashboard components.'
  },
  {
    title: 'Game Creators',
    text: 'Deploy ready-made ATC communications terminals, altitude controls, and transponder alerts.'
  },
  {
    title: 'Aviation Enthusiasts',
    text: 'Experiment with high-fidelity telemetry, responsive SVG instruments, and interactive code sandboxes.'
  }
];

export const categories = [
  {
    title: '3D WebGL',
    count: '1 item',
    text: 'Procedural meshes, light models, afterburners, and Three.js orbit viewports.'
  },
  {
    title: 'HUD & Overlays',
    count: '1 item',
    text: 'Mouse-tracking visors, target aquisition reticles, and system statuses.'
  },
  {
    title: 'Cockpit Gauges',
    count: '3 items',
    text: 'Vector Primary Flight Displays, airspeed tapes, and mechanical altimeters.'
  },
  {
    title: 'System Consoles',
    count: '1 item',
    text: 'Terminal logs, scrolling transmissions, and emergency squawk alerts.'
  }
];

export const featureHighlights = [
  'Hardware accelerated Three.js 3D renderings',
  'Interactive SVG vectors mapping real-time mouse pitch & roll',
  'Monospace retro ATC logs simulating flight sector clearances'
];

export const processSteps = [
  {
    title: 'Select Component',
    text: 'Find altimeters, radars, or 3D jets with category filters and interactive cards.'
  },
  {
    title: 'Test Live Preview',
    text: 'Rotate models, trigger emergency squawks, and hover over dials in our preview sandbox.'
  },
  {
    title: 'Inspect React Code',
    text: 'Toggle to the Code view tab to review TypeScript declarations, Tailwinds, or CSS tokens.'
  },
  {
    title: 'Copy & Paste',
    text: 'Click copy and drop it right into your Next.js project. Installs in seconds.'
  }
];

export const dashboardMetrics = [
  { title: 'Radar Targets', value: '6 tracked' },
  { title: 'ATC Signal Strength', value: '99.8%' },
  { title: 'Sector Capacity', value: '42%' },
  { title: 'Emergency Squawks', value: '0 active' }
];

export const roadmap = [
  { title: 'Phase 1', text: 'Baseline vector altimeter gauges, canvas sweeper loops, and basic layouts.' },
  { title: 'Phase 2', text: 'Integrating Three.js, adding fighter jet procedural delta-wing geometries.' },
  { title: 'Phase 3', text: 'Framer motion styles, HUD cursor tracking, and ATC terminal logger streams.' },
  { title: 'Phase 4', text: 'Expand registry with custom nav dials, wind compass cards, and flight path charts.' }
];

export const productFacts = [
  'Fully client-side rendering with standard React hooks',
  'CSS design token compliant supporting dark theme configurations',
  'Modular codebase allowing separate customization of dial markings, vector colors, or sweep rates'
];

export const legalPoints = [
  'All components are distributed under the MIT license, free for commercial and personal flight projects.',
  'Users are encouraged to verify certifications and compliance metrics before embedding code in active cockpits.',
  'Ensure appropriate dependencies like Three.js and Lucide Icons are added to package.json before deployment.'
];

export const listings: Listing[] = [
  {
    slug: 'flight-radar',
    title: 'Tactical Flight Radar Screen',
    partNumber: 'npx vimana add flight-radar',
    aircraft: 'Next.js / HTML5 Canvas',
    condition: 'New',
    certification: 'None',
    seller: 'Capt. Raj',
    location: 'Lead Avionics Dev',
    price: 'Free (MIT)',
    stock: '1,840 copies',
    summary: 'A responsive radar sweep canvas that animates moving aircraft targets, target trails, and click-to-view telemetry logs.',
    category: 'Instrument',
    views: '3,450 views',
    description: 'A tactical primary flight tracking radar. Using HTML5 Canvas, it runs a sweep line at custom speeds that illuminates aircraft coordinates, rendering fading trails, velocity heading vectors, and overlayed altitude tags. Clicking any sector detects the closest target and returns a details object.',
    codeSnippet: `"use client";

import React, { useEffect, useRef, useState } from 'react';

// Full RadarView Component Source
// Copy this directly into components/RadarView.tsx
export default function RadarView() {
  // Uses HTML5 Canvas context loops to paint circular rings,
  // compass headings, sweeping vectors, and decay trails.
  // Click on canvas to query distance vectors and target telemetry.
  // See repository for complete source file!
}`
  },
  {
    slug: '3d-jet-viewer',
    title: '3D Interceptor Jet Viewer',
    partNumber: 'npx vimana add 3d-jet',
    aircraft: 'React / Three.js WebGL',
    condition: 'New',
    certification: 'three, @types/three',
    seller: 'AeroDev',
    location: '3D Modeler',
    price: 'Free (MIT)',
    stock: '2,920 copies',
    summary: 'An interactive WebGL aircraft rendering showing an interceptor jet with drag rotation, material shaders, and thrust controls.',
    category: '3D',
    views: '5,100 views',
    description: 'An interactive WebGL flight simulation viewport. Utilizing Three.js, it creates a fully procedural military fighter jet including cockpit glass, delta wings, tail fins, and an engine exhaust cone. Includes click-and-drag orbit controls, material mode triggers (Stealth Grid, Wireframe, Metal), and a slider linking thrust percentage to dynamic engine flame flickering.',
    codeSnippet: `"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Full 3D Jet Viewer Source
// Installs with Three.js engine.
// See src/components/ThreeDAircraftViewer.tsx for mesh constructions!`
  },
  {
    slug: 'primary-flight-display',
    title: 'Avionics Primary Flight Display',
    partNumber: 'npx vimana add pfd',
    aircraft: 'React / SVG Vector',
    condition: 'Refurbished',
    certification: 'None',
    seller: 'EchoControl',
    location: 'Sim Engineer',
    price: 'Free (MIT)',
    stock: '980 copies',
    summary: 'Cockpit Primary Flight Display (PFD) with interactive cursor-driven artificial horizon, altitude, and speed tapes.',
    category: 'Instrument',
    views: '1,920 views',
    description: 'An advanced digital cockpit PFD display. Implemented entirely in React and vector SVG, it reacts to cursor coordinates to steer pitch ladder lines and roll angle horizons in real-time. Features scrolling numeric tapes tracking speed, altitude, autopilot hold signals, and heading bearings.',
    codeSnippet: `"use client";

import React, { useState, useRef } from 'react';

// Full PFDWidget Source
// Vector SVG gauges, artificial horizon rotation transforms,
// and slider controls simulating autopilot altitude holdings.
// See src/components/PFDWidget.tsx`
  },
  {
    slug: 'hud-overlay',
    title: 'Fighter Cockpit HUD Overlay',
    partNumber: 'npx vimana add hud',
    aircraft: 'Tailwind / SVG Visor',
    condition: 'New',
    certification: 'None',
    seller: 'GForceDesign',
    location: 'UX Designer',
    price: 'Free (MIT)',
    stock: '1,450 copies',
    summary: 'An interactive Heads-Up Display overlay showing locking boxes, G-force limits, Mach meters, and weapon indicators.',
    category: 'HUD',
    views: '2,900 views',
    description: 'A glass cockpit Heads-Up Display (HUD) overlay. Using CSS transitions and hover sensors, it glides a target acquisition box across the screen, locking onto moving targets to display distance metrics and warnings. Renders digital indicators tracking G-Force levels, Mach speeds, fuel flows, and weapon readiness status.',
    codeSnippet: `"use client";

import React, { useState, useRef, useEffect } from 'react';

// Full HUDOverlay Source
// Drifting velocity vector reticles, lock warnings, Mach meters,
// and weapons status logs responding to hover coordinates.
// See src/components/HUDOverlay.tsx`
  },
  {
    slug: 'altimeter-dial',
    title: 'Mechanical Altimeter Dial',
    partNumber: 'npx vimana add altimeter',
    aircraft: 'React / SVG Vector',
    condition: 'New',
    certification: 'None',
    seller: 'BaroTech',
    location: 'Gauge Maker',
    price: 'Free (MIT)',
    stock: '720 copies',
    summary: 'A mechanical cockpit altimeter gauge with rotating needles, Kohlsman pressure adjustments, and altitude controls.',
    category: 'Instrument',
    views: '1,200 views',
    description: 'A vector simulation of a classic mechanical altimeter gauge. Renders hundred, thousand, and ten-thousand-foot hands. Dragging the altitude slider rotates the hands at accurate ratios, while clicking the Kohlsman adjustment knob updates the barometric transponder calibration values.',
    codeSnippet: `"use client";

import React, { useState } from 'react';

// Full AltimeterWidget Source
// Vector gauge dial, pressure settings, and multi-hand rotation ratios.
// See src/components/AltimeterWidget.tsx`
  },
  {
    slug: 'atc-console',
    title: 'ATC Communications Terminal',
    partNumber: 'npx vimana add atc-console',
    aircraft: 'TypeScript / Lucide Icons',
    condition: 'New',
    certification: 'lucide-react',
    seller: 'RadioHQ',
    location: 'Communications Lead',
    price: 'Free (MIT)',
    stock: '1,100 copies',
    summary: 'A terminal screen showing scrolling ATC clearances, transponder codes, and pilot-to-ground radio logs.',
    category: 'Console',
    views: '2,200 views',
    description: 'A retro-style air traffic control radio console simulator. Feeds real-time communications logs into a scrolling CLI console with styling for ATC and pilot roles. Features interactive warning buttons allowing users to issue emergency transponder squawk codes (7700, 7600) to flag hazard states.',
    codeSnippet: `"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, Radio, VolumeX } from 'lucide-react';

// Full AtcConsole Source
// Monospace logger panels, emergency transponder codes, and auto-scrolling log queues.
// See src/components/AtcConsole.tsx`
  }
];