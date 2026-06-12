"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeDAircraftViewerProps {
  initialThrust?: number;
  initialWireframe?: boolean;
}

export default function ThreeDAircraftViewer({
  initialThrust = 60,
  initialWireframe = false,
}: ThreeDAircraftViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [thrust, setThrust] = useState<number>(initialThrust);
  const [materialType, setMaterialType] = useState<'metal' | 'wireframe' | 'stealth'>(
    initialWireframe ? 'wireframe' : 'metal'
  );
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const aircraftGroupRef = useRef<THREE.Group | null>(null);
  const leftAfterburnerRef = useRef<THREE.Mesh | null>(null);
  const rightAfterburnerRef = useRef<THREE.Mesh | null>(null);
  const nozzleLightRef = useRef<THREE.PointLight | null>(null);

  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update afterburners dynamic scale and light intensity based on thrust level
  useEffect(() => {
    const scaleVal = 0.15 + (thrust / 100) * 1.6;
    if (leftAfterburnerRef.current) {
      leftAfterburnerRef.current.scale.set(scaleVal * 0.7, scaleVal * 2.0, scaleVal * 0.7);
    }
    if (rightAfterburnerRef.current) {
      rightAfterburnerRef.current.scale.set(scaleVal * 0.7, scaleVal * 2.0, scaleVal * 0.7);
    }
    if (nozzleLightRef.current) {
      nozzleLightRef.current.intensity = (thrust / 100) * 20;
    }
  }, [thrust]);

  useEffect(() => {
    if (initialWireframe) {
      setMaterialType('wireframe');
    }
  }, [initialWireframe]);

  // Three.js scene setup
  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 500;
    const height = currentMount.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080a0f); // obsidian background
    scene.fog = new THREE.FogExp2(0x080a0f, 0.05);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3.5, 12.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    currentMount.appendChild(renderer.domElement);

    // Dynamic cyber lights
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x06b6d4, 3.5); // cyber cyan key
    keyLight.position.set(10, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf97316, 1.2); // warm orange fill
    fillLight.position.set(-10, -5, -5);
    scene.add(fillLight);

    // Radar compass grid floor
    const gridHelper = new THREE.GridHelper(30, 24, 0x1f2937, 0x11141d);
    gridHelper.position.y = -3.5;
    scene.add(gridHelper);

    const aircraftGroup = new THREE.Group();
    aircraftGroupRef.current = aircraftGroup;

    // Materials definitions
    const materials = {
      metal: new THREE.MeshStandardMaterial({
        color: 0x334155, // titanium steel
        roughness: 0.25,
        metalness: 0.85,
        flatShading: true,
      }),
      wireframe: new THREE.MeshBasicMaterial({
        color: 0x06b6d4, // glowing cyan grid
        wireframe: true,
      }),
      stealth: new THREE.MeshStandardMaterial({
        color: 0x0f172a, // radar absorbing matte black
        roughness: 0.6,
        metalness: 0.9,
        flatShading: true,
      }),
    };

    const getActiveMaterial = () => {
      if (materialType === 'wireframe') return materials.wireframe;
      if (materialType === 'stealth') return materials.stealth;
      return materials.metal;
    };

    const activeMaterial = getActiveMaterial();

    // Procedural F-22 Stealth Fighter Geometry
    
    // 1. Fuselage Core (Flat diamond cross-section cylindrical shell)
    const bodyGeom = new THREE.CylinderGeometry(0.7, 0.45, 6.5, 6);
    bodyGeom.rotateX(Math.PI / 2);
    bodyGeom.scale(1.4, 0.6, 1); // squashed vertically for stealth profiles
    const bodyMesh = new THREE.Mesh(bodyGeom, activeMaterial);
    aircraftGroup.add(bodyMesh);

    // 2. Twin Jet Engine Intake Boxes (Left/Right)
    const intakeGeom = new THREE.BoxGeometry(0.4, 0.4, 3.0);
    const intakeLeft = new THREE.Mesh(intakeGeom, activeMaterial);
    intakeLeft.position.set(-0.7, -0.1, 0.6);
    intakeLeft.rotation.y = -0.05;
    aircraftGroup.add(intakeLeft);

    const intakeRight = intakeLeft.clone();
    intakeRight.position.x = 0.7;
    intakeRight.rotation.y = 0.05;
    aircraftGroup.add(intakeRight);

    // 3. Canopy Cockpit Shield (Tinted glass dome)
    const canopyGeom = new THREE.SphereGeometry(0.4, 16, 16);
    canopyGeom.scale(1.0, 0.7, 2.0);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.55,
      roughness: 0.05,
      metalness: 0.95,
    });
    const canopyMesh = new THREE.Mesh(canopyGeom, materialType === 'wireframe' ? materials.wireframe : glassMat);
    canopyMesh.position.set(0, 0.35, 1.1);
    aircraftGroup.add(canopyMesh);

    // 4. Radar Radome Nose Cone
    const noseGeom = new THREE.ConeGeometry(0.65, 2.0, 6);
    noseGeom.rotateX(Math.PI / 2);
    noseGeom.scale(1.3, 0.5, 1);
    const noseMesh = new THREE.Mesh(noseGeom, activeMaterial);
    noseMesh.position.set(0, -0.05, 4.25);
    aircraftGroup.add(noseMesh);

    // 5. Main Stealth Delta Wings (Extruded flat sweep shapes)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(4.4, -2.4);  // wing tip
    wingShape.lineTo(4.3, -3.0);  // minor angle
    wingShape.lineTo(0.6, -1.8);  // trail sweep
    wingShape.lineTo(0, 0);

    const extrudeConfig = { depth: 0.06, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.04, bevelThickness: 0.04 };
    const wingGeom = new THREE.ExtrudeGeometry(wingShape, extrudeConfig);
    wingGeom.rotateX(Math.PI / 2);
    wingGeom.center();

    const wingLeft = new THREE.Mesh(wingGeom, activeMaterial);
    wingLeft.position.set(-2.5, -0.05, -0.5);
    aircraftGroup.add(wingLeft);

    const wingRight = new THREE.Mesh(wingGeom, activeMaterial);
    wingRight.scale.x = -1;
    wingRight.position.set(2.5, -0.05, -0.5);
    aircraftGroup.add(wingRight);

    // 6. Horizontal Stealth Stabilizers (Rear tail stabilizers)
    const tailStabShape = new THREE.Shape();
    tailStabShape.moveTo(0, 0);
    tailStabShape.lineTo(1.8, -0.8);
    tailStabShape.lineTo(1.7, -1.2);
    tailStabShape.lineTo(0.3, -0.9);
    tailStabShape.lineTo(0, 0);

    const tailStabGeom = new THREE.ExtrudeGeometry(tailStabShape, extrudeConfig);
    tailStabGeom.rotateX(Math.PI / 2);
    tailStabGeom.center();

    const tailStabLeft = new THREE.Mesh(tailStabGeom, activeMaterial);
    tailStabLeft.position.set(-1.2, -0.05, -2.8);
    aircraftGroup.add(tailStabLeft);

    const tailStabRight = new THREE.Mesh(tailStabGeom, activeMaterial);
    tailStabRight.scale.x = -1;
    tailStabRight.position.set(1.2, -0.05, -2.8);
    aircraftGroup.add(tailStabRight);

    // 7. Double Outward-Swept Vertical Tails (Twin Stabilizers)
    const verticalFinShape = new THREE.Shape();
    verticalFinShape.moveTo(0, 0);
    verticalFinShape.lineTo(0, 1.6);
    verticalFinShape.lineTo(-1.1, 1.3);
    verticalFinShape.lineTo(-1.0, 0);
    verticalFinShape.lineTo(0, 0);

    const finGeom = new THREE.ExtrudeGeometry(verticalFinShape, extConfigToTail(extrudeConfig));
    finGeom.center();

    function extConfigToTail(c: typeof extrudeConfig) {
      return { ...c, depth: 0.05 };
    }

    const finLeft = new THREE.Mesh(finGeom, activeMaterial);
    finLeft.position.set(-0.75, 0.95, -2.5);
    finLeft.rotation.z = -0.22; // Outward angle (Stealth deflection)
    aircraftGroup.add(finLeft);

    const finRight = new THREE.Mesh(finGeom, activeMaterial);
    finRight.scale.x = -1;
    finRight.position.set(0.75, 0.95, -2.5);
    finRight.rotation.z = 0.22;
    aircraftGroup.add(finRight);

    // 8. Dual Thrust Engine Exits & Flickering Flames
    const flameGeom = new THREE.ConeGeometry(0.18, 1.8, 8);
    flameGeom.rotateX(-Math.PI / 2);
    flameGeom.translate(0, 0, -0.9);

    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const leftFlame = new THREE.Mesh(flameGeom, flameMat);
    leftFlame.position.set(-0.25, -0.05, -3.3);
    leftAfterburnerRef.current = leftFlame;
    aircraftGroup.add(leftFlame);

    const rightFlame = leftFlame.clone() as THREE.Mesh;
    rightFlame.position.x = 0.25;
    rightAfterburnerRef.current = rightFlame;
    aircraftGroup.add(rightFlame);

    // Point Light inside engine nozzle
    const pointLight = new THREE.PointLight(0xff5500, 12, 10);
    pointLight.position.set(0, -0.05, -3.6);
    nozzleLightRef.current = pointLight;
    aircraftGroup.add(pointLight);

    scene.add(aircraftGroup);
    aircraftGroup.scale.set(1.1, 1.1, 1.1);

    const handleResize = () => {
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Drag interactions (orbit controls)
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !aircraftGroupRef.current) return;
      const deltaMove = {
        x: e.clientX - previousMousePositionRef.current.x,
        y: e.clientY - previousMousePositionRef.current.y,
      };

      aircraftGroupRef.current.rotation.y += deltaMove.x * 0.006;
      aircraftGroupRef.current.rotation.x += deltaMove.y * 0.006;

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const canvasElement = renderer.domElement;
    canvasElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Loop
    const clock = new THREE.Clock();
    let animId: number;

    const tick = () => {
      const elapsed = clock.getElapsedTime();

      if (aircraftGroupRef.current) {
        // Floating motion
        aircraftGroupRef.current.position.y = Math.sin(elapsed * 1.3) * 0.18;

        if (autoRotate && !isDraggingRef.current) {
          aircraftGroupRef.current.rotation.y += 0.005;
          aircraftGroupRef.current.rotation.x = THREE.MathUtils.lerp(aircraftGroupRef.current.rotation.x, 0.15, 0.04);
          aircraftGroupRef.current.rotation.z = THREE.MathUtils.lerp(aircraftGroupRef.current.rotation.z, Math.sin(elapsed * 0.6) * 0.06, 0.04);
        }
      }

      // Exhaust cone flame flickering
      const flicker = Math.sin(elapsed * 40) * 0.06 + 1.0;
      const scaleVal = 0.15 + (thrust / 100) * 1.6;
      if (leftAfterburnerRef.current) {
        leftAfterburnerRef.current.scale.set(
          scaleVal * 0.7 * flicker,
          scaleVal * 2.0 * flicker,
          scaleVal * 0.7 * (0.9 + Math.random() * 0.2)
        );
      }
      if (rightAfterburnerRef.current) {
        rightAfterburnerRef.current.scale.set(
          scaleVal * 0.7 * flicker,
          scaleVal * 2.0 * flicker,
          scaleVal * 0.7 * (0.9 + Math.random() * 0.2)
        );
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvasElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animId);

      if (currentMount.contains(canvasElement)) {
        currentMount.removeChild(canvasElement);
      }

      bodyGeom.dispose();
      intakeGeom.dispose();
      canopyGeom.dispose();
      noseGeom.dispose();
      wingGeom.dispose();
      tailStabGeom.dispose();
      finGeom.dispose();
      flameGeom.dispose();
      gridHelper.geometry.dispose();

      materials.metal.dispose();
      materials.wireframe.dispose();
      materials.stealth.dispose();
      glassMat.dispose();
      flameMat.dispose();
    };
  }, [materialType, autoRotate]);

  return (
    <div className="three-d-shell" style={{ width: '100%' }}>
      {/* 3D viewport canvas */}
      <div
        ref={mountRef}
        className="w-full h-[320px] rounded-lg overflow-hidden bg-[#080a0f] cursor-grab active:cursor-grabbing border border-slate-900/60 relative"
        style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}
      >
        <div className="absolute top-3 left-3 text-[10px] font-mono text-cyan-400 bg-[#11141d]/90 px-2.5 py-1 rounded border border-slate-800 pointer-events-none">
          SYSTEM: WIREFRAME HUD-3D-DIAG V2.2
        </div>
        <div className="absolute bottom-3 right-3 text-[10px] font-mono text-cyan-500 bg-[#080a0f]/90 px-2.5 py-1 rounded border border-cyan-500/20 pointer-events-none flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" style={{ backgroundColor: 'var(--accent)' }} />
          GRID VECTOR LOCKED
        </div>
      </div>

      {/* Slide & Control Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300" style={{ marginTop: 'var(--space-4)', gap: 'var(--space-4)' }}>
        {/* Thrust */}
        <div className="flex flex-col gap-2 bg-[#11141d] p-4 rounded-lg" style={{ borderRadius: 'var(--radius-lg)' }}>
          <div className="flex justify-between font-mono text-[11px] text-slate-400">
            <span>ENGINE INTENSITY CLEARANCE</span>
            <span className={thrust > 85 ? 'text-red-500 font-bold' : 'text-cyan-400 font-bold'}>
              {thrust}% {thrust > 85 ? 'MIL-POWER' : 'DRY'}
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={thrust}
            onChange={(e) => setThrust(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            style={{ accentColor: 'var(--accent)', height: '6px' }}
          />
          <div className="flex justify-between text-[9px] text-slate-500 font-mono">
            <span>MIN IDLE</span>
            <span>MAX AFTERBURNER</span>
          </div>
        </div>

        {/* Shaders */}
        <div className="flex flex-col gap-2 bg-[#11141d] p-4 rounded-lg" style={{ borderRadius: 'var(--radius-lg)' }}>
          <span className="font-mono text-[11px] text-slate-400">DIAGNOSTICS VECTOR SHADING</span>
          <div className="grid grid-cols-3 gap-1">
            {(['metal', 'wireframe', 'stealth'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setMaterialType(type)}
                className={`control-button control-button--small capitalize ${
                  materialType === type ? 'is-active' : ''
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="autorotate-check-viewer"
              checked={autoRotate}
              onChange={(e) => setAutoRotate(e.target.checked)}
              className="rounded bg-slate-900 border-slate-800 text-cyan-500 focus:ring-cyan-500/40"
              style={{ width: '14px', height: '14px', accentColor: 'var(--accent)' }}
            />
            <label htmlFor="autorotate-check-viewer" className="text-[11px] font-mono text-slate-400 cursor-pointer select-none">
              Auto-Orbit Camera
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
