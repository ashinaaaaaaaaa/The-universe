import React, { useRef, useEffect, useState } from 'react';
import { PlanetData } from '../types';
import { RotateCw, Move, ShieldAlert, Sun, Orbit } from 'lucide-react';

interface Planet3DViewerProps {
  planet: PlanetData;
}

export default function Planet3DViewer({ planet }: Planet3DViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [rotationSpeed, setRotationSpeed] = useState<number>(1);
  const [lightingAngle, setLightingAngle] = useState<number>(-0.5); // Radians for shadow direction
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);

  // 3D rotation angles kept in refs to bypass React state re-render loops during 60FPS animation
  const angleXRef = useRef<number>(0);
  const angleYRef = useRef<number>(planet.id === 'uranus' ? 1.5 : 0.2);

  const latRef = useRef<HTMLSpanElement | null>(null);
  const lonRef = useRef<HTMLSpanElement | null>(null);

  // Reset angles when planet selection changes
  useEffect(() => {
    angleXRef.current = 0;
    angleYRef.current = planet.id === 'uranus' ? 1.5 : 0.2;
  }, [planet]);

  const isDraggingRef = useRef<boolean>(false);
  const previousMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    previousMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMouseRef.current.x;
    const deltaY = e.clientY - previousMouseRef.current.y;

    angleXRef.current += deltaX * 0.007;
    angleYRef.current = Math.max(-Math.PI / 2.1, Math.min(Math.PI / 2.1, angleYRef.current + deltaY * 0.007));

    previousMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length !== 1) return;
    isDraggingRef.current = true;
    previousMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - previousMouseRef.current.x;
    const deltaY = e.touches[0].clientY - previousMouseRef.current.y;

    angleXRef.current += deltaX * 0.007;
    angleYRef.current = Math.max(-Math.PI / 2.1, Math.min(Math.PI / 2.1, angleYRef.current + deltaY * 0.007));

    previousMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const baseRadius = 85;
      const r = baseRadius * zoom;

      // Update rotation if playing
      if (isRotating && !isDraggingRef.current) {
        angleXRef.current += 0.005 * rotationSpeed;
      }

      const localAngleX = angleXRef.current;
      const localAngleY = angleYRef.current;

      // Update Lat/Lon HUD directly in DOM to avoid high-frequency React re-renders
      if (latRef.current) {
        latRef.current.textContent = `LAT: ${(localAngleY * 180 / Math.PI).toFixed(1)}°`;
      }
      if (lonRef.current) {
        const lonDeg = ((localAngleX * 180 / Math.PI) % 360 + 360) % 360;
        lonRef.current.textContent = `LON: ${lonDeg.toFixed(1)}°`;
      }

      // Draw Atmospheric Outward Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.35);
      glowGrad.addColorStop(0, planet.color);
      glowGrad.addColorStop(0.3, planet.borderColor + '44');
      glowGrad.addColorStop(0.7, planet.borderColor + '11');
      glowGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // --- DRAW BACK SEGMENT OF RINGS (drawn behind planet) ---
      const pid = planet.id;
      if (pid === 'saturn' || pid === 'uranus') {
        const ringColor = pid === 'saturn' ? 'rgba(234, 179, 8, 0.5)' : 'rgba(186, 230, 253, 0.3)';
        ctx.save();
        ctx.lineWidth = pid === 'saturn' ? 12 * zoom : 2 * zoom;
        ctx.strokeStyle = ringColor;
        const tilt = pid === 'uranus' ? localAngleY - 1.2 : localAngleY;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 2.1, Math.abs(r * 0.38 * Math.sin(localAngleY + Math.PI/2)), tilt, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Enable clipping to the planet sphere so we only draw features inside
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      // Draw Planet Base Surface Color
      const surfaceGrad = ctx.createRadialGradient(
        cx - r * 0.3 * Math.cos(lightingAngle),
        cy - r * 0.3 * Math.sin(lightingAngle),
        r * 0.1,
        cx,
        cy,
        r
      );
      surfaceGrad.addColorStop(0, planet.color);
      surfaceGrad.addColorStop(0.8, planet.borderColor || '#000');
      surfaceGrad.addColorStop(1, '#020205');
      ctx.fillStyle = surfaceGrad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // --- RENDER SURFACE DETAILS DYNAMICALLY ---
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;

      if (pid === 'earth' || pid === 'moon' || pid === 'mercury' || pid === 'mars') {
        // Draw terrestrial continent-like contours or craters
        ctx.fillStyle = pid === 'earth' ? '#15803d' : pid === 'mars' ? '#854d0e' : 'rgba(255, 255, 255, 0.12)';
        
        // Render 5 landmass blobs that rotate
        for (let i = 0; i < 6; i++) {
          const shift = (localAngleX + (i * Math.PI / 3)) % (Math.PI * 2);
          const mapX = cx + r * Math.sin(shift) * Math.cos(localAngleY);
          const mapY = cy + r * Math.sin(localAngleY) * 0.3 + Math.sin(i * 2.3) * (r * 0.4);
          
          // Only draw if on the front face (sin(shift) determines front/back depth)
          if (Math.cos(shift) > -0.2) {
            ctx.beginPath();
            const blobSize = r * (0.35 + Math.sin(i) * 0.1) * Math.cos(shift);
            if (blobSize > 0) {
              ctx.arc(mapX, mapY, blobSize, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Draw polar ice caps for Earth and Mars
        if (pid === 'earth' || pid === 'mars') {
          ctx.fillStyle = '#ffffff';
          // North cap
          ctx.beginPath();
          ctx.ellipse(cx, cy - r * 0.95, Math.abs(r * 0.4 * Math.cos(localAngleY)), Math.abs(r * 0.15 * Math.sin(localAngleY + Math.PI/2)), 0, 0, Math.PI * 2);
          ctx.fill();
          // South cap
          ctx.beginPath();
          ctx.ellipse(cx, cy + r * 0.95, Math.abs(r * 0.4 * Math.cos(localAngleY)), Math.abs(r * 0.15 * Math.sin(-localAngleY + Math.PI/2)), 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Earth swirling clouds on top
        if (pid === 'earth') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          for (let i = 0; i < 4; i++) {
            const shift = (localAngleX * 1.3 + (i * Math.PI / 2)) % (Math.PI * 2);
            const mapX = cx + r * Math.sin(shift) * Math.cos(localAngleY);
            const mapY = cy + r * Math.sin(localAngleY) * 0.2 + Math.cos(i * 3.4) * (r * 0.5);
            
            if (Math.cos(shift) > -0.1) {
              ctx.beginPath();
              ctx.ellipse(mapX, mapY, Math.abs(r * 0.4 * Math.cos(shift)), r * 0.08, 0.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Draw Craters for Moon & Mercury
        if (pid === 'moon' || pid === 'mercury') {
          ctx.strokeStyle = 'rgba(0,0,0,0.15)';
          ctx.fillStyle = 'rgba(0,0,0,0.06)';
          for (let i = 0; i < 12; i++) {
            const shift = (localAngleX + (i * 1.1)) % (Math.PI * 2);
            const mapX = cx + r * Math.sin(shift) * Math.cos(localAngleY);
            const mapY = cy + Math.sin(i * 17) * (r * 0.7);

            if (Math.cos(shift) > 0) {
              const craterR = (6 + (i % 3) * 4) * Math.cos(shift) * zoom;
              ctx.beginPath();
              ctx.arc(mapX, mapY, craterR, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }
        }
      } 
      else if (pid === 'jupiter' || pid === 'saturn' || pid === 'uranus' || pid === 'neptune' || pid === 'venus') {
        // Draw Gas Giant Atmospheric Bands
        const bands = pid === 'jupiter' ? 12 : pid === 'saturn' ? 8 : 5;
        
        for (let i = 0; i < bands; i++) {
          const yOffset = -r + (i * (r * 2) / bands) + (r / bands / 2);
          
          // Calculate band visual height curving based on 3D rotation tilt angleY
          const cyVal = cy + yOffset * Math.cos(localAngleY);
          const rBand = Math.sqrt(Math.max(0, r*r - yOffset*yOffset));
          
          if (rBand > 0) {
            ctx.fillStyle = pid === 'jupiter' 
              ? (i % 3 === 0 ? 'rgba(214, 151, 108, 0.45)' : i % 3 === 1 ? 'rgba(239, 218, 199, 0.35)' : 'rgba(163, 114, 85, 0.55)')
              : pid === 'saturn'
              ? (i % 2 === 0 ? 'rgba(224, 203, 164, 0.4)' : 'rgba(202, 175, 126, 0.25)')
              : pid === 'uranus'
              ? (i % 2 === 0 ? 'rgba(186, 230, 253, 0.15)' : 'rgba(224, 242, 254, 0.05)')
              : pid === 'neptune'
              ? (i % 2 === 0 ? 'rgba(30, 58, 138, 0.5)' : 'rgba(29, 78, 216, 0.25)')
              : 'rgba(234, 179, 8, 0.15)'; // Venus thick clouds
              
            ctx.beginPath();
            // Draw band ellipse representing 3D projection
            ctx.ellipse(cx, cyVal, rBand, Math.abs(rBand * 0.18 * Math.sin(localAngleY + Math.PI/2)), 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Jupiter Great Red Spot!
        if (pid === 'jupiter') {
          const grsShift = (localAngleX + Math.PI / 4) % (Math.PI * 2);
          const grsX = cx + r * Math.sin(grsShift) * Math.cos(localAngleY);
          const grsY = cy + r * 0.3 * Math.cos(localAngleY) + Math.sin(localAngleY) * 0.1;

          if (Math.cos(grsShift) > 0) {
            const grsW = 16 * Math.cos(grsShift) * zoom;
            const grsH = 10 * zoom;
            ctx.fillStyle = '#b91c1c';
            ctx.beginPath();
            ctx.ellipse(grsX, grsY, grsW, grsH, 0.05, 0, Math.PI * 2);
            ctx.fill();
            // inner swirl
            ctx.fillStyle = '#fca5a5';
            ctx.beginPath();
            ctx.ellipse(grsX, grsY, grsW * 0.5, grsH * 0.5, 0.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Neptune Dark Storm spot
        if (pid === 'neptune') {
          const stormShift = (localAngleX * 1.2 + Math.PI) % (Math.PI * 2);
          const stormX = cx + r * Math.sin(stormShift) * Math.cos(localAngleY);
          const stormY = cy - r * 0.25 * Math.cos(localAngleY);

          if (Math.cos(stormShift) > 0) {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
            ctx.beginPath();
            ctx.ellipse(stormX, stormY, 14 * Math.cos(stormShift) * zoom, 8 * zoom, -0.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } 
      else if (pid === 'sun') {
        // Draw Sun flares/spots
        ctx.fillStyle = 'rgba(251, 146, 60, 0.4)';
        for (let i = 0; i < 8; i++) {
          const shift = (localAngleX * 0.5 + (i * Math.PI / 4)) % (Math.PI * 2);
          const flareX = cx + r * Math.sin(shift) * Math.cos(localAngleY);
          const flareY = cy + Math.sin(i * 123) * (r * 0.5);

          if (Math.cos(shift) > -0.2) {
            ctx.beginPath();
            ctx.arc(flareX, flareY, r * 0.2 * Math.cos(shift), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw Grid / Latitude-Longitude Coordinate lines if checked
      if (showGrid) {
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
        ctx.lineWidth = 0.5;
        // Longitudinal lines
        for (let i = 0; i < 6; i++) {
          const shift = (localAngleX + (i * Math.PI / 6)) % Math.PI;
          const ellipseWidth = r * Math.cos(shift);
          if (Math.abs(ellipseWidth) > 1) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, Math.abs(ellipseWidth), r, localAngleY, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        // Latitudinal lines
        for (let i = -4; i <= 4; i++) {
          const y = (i * r) / 5;
          const rLat = Math.sqrt(Math.max(0, r*r - y*y));
          const cyVal = cy + y * Math.cos(localAngleY);
          ctx.beginPath();
          ctx.ellipse(cx, cyVal, rLat, Math.abs(rLat * 0.18 * Math.sin(localAngleY + Math.PI/2)), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Restructure Spherical Ambient shadows (Night side shading)
      const shaderGrad = ctx.createRadialGradient(
        cx - r * 0.3 * Math.cos(lightingAngle),
        cy - r * 0.3 * Math.sin(lightingAngle),
        r * 0.4,
        cx,
        cy,
        r
      );
      shaderGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      shaderGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.15)');
      shaderGrad.addColorStop(0.85, 'rgba(0, 0, 0, 0.75)');
      shaderGrad.addColorStop(1, 'rgba(0, 0, 0, 0.96)');
      ctx.fillStyle = shaderGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // restore clipping context

      // --- DRAW EXTERNAL RINGS SYSTEM - FRONT SEGMENT ONLY (drawn on top of planet) ---
      if (pid === 'saturn' || pid === 'uranus') {
        const ringColor = pid === 'saturn' ? 'rgba(234, 179, 8, 0.5)' : 'rgba(186, 230, 253, 0.3)';
        
        ctx.save();
        ctx.beginPath();
        // Clip to the bottom/front half of the canvas so only the front segment of the rings is drawn on top
        ctx.rect(0, cy - 2, canvas.width, canvas.height / 2 + 12);
        ctx.clip();
        
        const tilt = pid === 'uranus' ? localAngleY - 1.2 : localAngleY;
        ctx.lineWidth = pid === 'saturn' ? 12 * zoom : 2 * zoom;
        ctx.strokeStyle = ringColor;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 2.1, Math.abs(r * 0.38 * Math.sin(localAngleY + Math.PI/2)), tilt, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw standard glowing HUD compass ring
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.5, 0, Math.PI * 2);
      ctx.stroke();

      // Tick indicator lines
      for (let i = 0; i < 360; i += 30) {
        const rad = (i * Math.PI) / 180;
        const x1 = cx + r * 1.48 * Math.cos(rad);
        const y1 = cy + r * 1.48 * Math.sin(rad);
        const x2 = cx + r * 1.52 * Math.cos(rad);
        const y2 = cy + r * 1.52 * Math.sin(rad);
        ctx.strokeStyle = i % 90 === 0 ? 'rgba(6, 182, 212, 0.3)' : 'rgba(255,255,255,0.06)';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [zoom, isRotating, rotationSpeed, lightingAngle, showGrid, planet]);

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* 3D Canvas screen */}
      <div className="relative bg-slate-950 rounded-xl border border-slate-900/80 p-1 flex items-center justify-center overflow-hidden w-full group">
        
        {/* Coordinate details overlay */}
        <div className="absolute top-3 left-3 font-mono text-[9px] text-slate-500 flex flex-col space-y-0.5">
          <span className="text-cyan-400 font-bold uppercase tracking-wider">3D HIGH-FIDELITY LAB</span>
          <span ref={latRef}>LAT: {(angleYRef.current * 180 / Math.PI).toFixed(1)}°</span>
          <span ref={lonRef}>LON: {(angleXRef.current * 180 / Math.PI % 360).toFixed(1)}°</span>
        </div>

        {/* Drag notification */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-slate-900/80 border border-slate-800/40 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400 group-hover:opacity-100 opacity-60 transition-opacity">
          <Move className="h-3 w-3 text-cyan-400" />
          <span>DRAG TO ROTATE 3D</span>
        </div>

        <canvas
          ref={canvasRef}
          width={280}
          height={280}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUpOrLeave}
          className="cursor-grab active:cursor-grabbing block mx-auto"
          id={`planet-3d-canvas-${planet.id}`}
        />
      </div>

      {/* Control panel buttons */}
      <div className="w-full bg-slate-950/80 border border-slate-900/60 p-3.5 rounded-xl space-y-3 font-mono text-xs text-slate-300">
        
        {/* Toggle rotation and show coordinates */}
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-slate-500 uppercase font-semibold">ROTATION SPEED</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsRotating(!isRotating)}
              className={`p-1.5 rounded border text-[10px] uppercase font-bold transition flex items-center gap-1 ${
                isRotating 
                  ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' 
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
            >
              <RotateCw className={`h-3 w-3 ${isRotating ? 'animate-spin-slow' : ''}`} />
              <span>{isRotating ? 'ACTIVE' : 'PAUSED'}</span>
            </button>
            <span className="text-slate-600">|</span>
            <select
              value={rotationSpeed}
              onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
              disabled={!isRotating}
              className="bg-slate-900 border border-slate-800 rounded p-1 text-[10px] text-slate-300 focus:outline-none disabled:opacity-40"
            >
              <option value="0.2">0.2x</option>
              <option value="0.5">0.5x</option>
              <option value="1">1.0x</option>
              <option value="2">2.0x</option>
              <option value="4">4.0x</option>
            </select>
          </div>
        </div>

        {/* Lighting shader orientation slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-slate-500">
            <span className="uppercase font-semibold">SOLAR LIGHTING ANGLE</span>
            <span className="text-cyan-400 font-bold">{(lightingAngle * 180 / Math.PI).toFixed(0)}°</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="h-3.5 w-3.5 text-yellow-500" />
            <input
              type="range"
              min="-3.14"
              max="3.14"
              step="0.05"
              value={lightingAngle}
              onChange={(e) => setLightingAngle(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 h-1 bg-slate-900 rounded"
            />
          </div>
        </div>

        {/* Extras Toggles */}
        <div className="flex items-center justify-between border-t border-slate-900/80 pt-2.5">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`w-[48%] py-1 rounded border text-[10px] uppercase font-semibold transition ${
              showGrid 
                ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' 
                : 'bg-slate-900/40 border-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            GRID OVERLAY
          </button>
          
          <div className="flex items-center justify-end w-[48%] gap-1 text-[10px]">
            <span className="text-slate-500">ZOOM:</span>
            <button
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.1))}
              className="w-6 h-6 border border-slate-800 bg-slate-900 rounded hover:text-white flex items-center justify-center font-bold"
            >
              -
            </button>
            <span className="w-8 text-center text-cyan-400 font-bold">{(zoom * 100).toFixed(0)}%</span>
            <button
              onClick={() => setZoom((z) => Math.min(1.4, z + 0.1))}
              className="w-6 h-6 border border-slate-800 bg-slate-900 rounded hover:text-white flex items-center justify-center font-bold"
            >
              +
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
