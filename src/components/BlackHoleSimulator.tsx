import React, { useState, useEffect, useRef } from 'react';
import { Sliders, RefreshCw, Zap, ShieldAlert, Sparkles, Orbit } from 'lucide-react';
import { sound } from '../utils/sound';

interface Star {
  x: number;
  y: number;
  size: number;
  color: string;
  originalX: number;
  originalY: number;
}

export default function BlackHoleSimulator() {
  const [activeSubTab, setActiveSubTab] = useState<'2d' | '3d'>('2d');
  
  // Controls
  const [mass, setMass] = useState<number>(60); // mass in solar units
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [diskTilt, setDiskTilt] = useState<number>(18); // tilt angle for 3D view
  const [diskSize, setDiskSize] = useState<number>(140); // disk outer radius

  const canvasRef2D = useRef<HTMLCanvasElement>(null);
  const canvasRef3D = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | null>(null);

  // Black hole coordinates
  const [bhPos, setBhPos] = useState({ x: 250, y: 250 });
  const isDragging = useRef(false);

  // Generate fixed background stars
  const starsRef = useRef<Star[]>([]);
  if (starsRef.current.length === 0) {
    const arr: Star[] = [];
    for (let i = 0; i < 400; i++) {
      const rx = Math.random() * 600;
      const ry = Math.random() * 500;
      arr.push({
        x: rx,
        y: ry,
        originalX: rx,
        originalY: ry,
        size: Math.random() * 1.8 + 0.6,
        color: ['#ffffff', '#bae6fd', '#fed7aa', '#fef08a', '#f472b6'][Math.floor(Math.random() * 5)]
      });
    }
    starsRef.current = arr;
  }

  // 2D Lensing Renderer
  useEffect(() => {
    if (activeSubTab !== '2d') return;
    const canvas = canvasRef2D.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background - deep space
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Einstein radius based on Mass
      const einsteinRadius = mass * 1.8;
      const eventHorizon = einsteinRadius * 0.42;

      // Draw standard coordinate warp grid if checked
      if (showGrid) {
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
        ctx.lineWidth = 1;
        const gridSize = 25;

        for (let x = 0; x < width; x += gridSize) {
          ctx.beginPath();
          for (let y = 0; y < height; y += 4) {
            // Lensing coordinate warp calculation
            const dx = x - bhPos.x;
            const dy = y - bhPos.y;
            const rPrime = Math.sqrt(dx * dx + dy * dy);

            if (rPrime > eventHorizon) {
              // Gravitational bending shift
              const factor = 1 + (einsteinRadius * einsteinRadius) / (rPrime * rPrime + 1);
              const lx = bhPos.x + dx * factor;
              const ly = bhPos.y + dy * factor;
              
              if (y === 0) ctx.moveTo(lx, ly);
              else ctx.lineTo(lx, ly);
            }
          }
          ctx.stroke();
        }

        for (let y = 0; y < height; y += gridSize) {
          ctx.beginPath();
          for (let x = 0; x < width; x += 4) {
            const dx = x - bhPos.x;
            const dy = y - bhPos.y;
            const rPrime = Math.sqrt(dx * dx + dy * dy);

            if (rPrime > eventHorizon) {
              const factor = 1 + (einsteinRadius * einsteinRadius) / (rPrime * rPrime + 1);
              const lx = bhPos.x + dx * factor;
              const ly = bhPos.y + dy * factor;

              if (x === 0) ctx.moveTo(lx, ly);
              else ctx.lineTo(lx, ly);
            }
          }
          ctx.stroke();
        }
      }

      // Draw Lensed Stars
      starsRef.current.forEach(star => {
        const dx = star.originalX - bhPos.x;
        const dy = star.originalY - bhPos.y;
        const rPrime = Math.sqrt(dx * dx + dy * dy);

        if (rPrime > eventHorizon) {
          // Lensing magnification & distortion formula:
          // Primary lensed image: push stars away from BH center
          const factor = 1 + (einsteinRadius * einsteinRadius) / (rPrime * rPrime + 1);
          const px = bhPos.x + dx * factor;
          const py = bhPos.y + dy * factor;

          // Draw Primary Star Image (Magnified near Einstein Radius)
          const isNearEinstein = Math.abs(rPrime - einsteinRadius) < 15;
          const finalSize = isNearEinstein ? star.size * 2.2 : star.size;

          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(px, py, finalSize, 0, Math.PI * 2);
          ctx.fill();

          // Secondary lensed image: opposing side, highly demagnified (only if mass is high)
          if (mass > 40 && rPrime > einsteinRadius * 0.5) {
            const factorSec = 1 - (einsteinRadius * einsteinRadius) / (rPrime * rPrime + einsteinRadius * einsteinRadius);
            const sx = bhPos.x + dx * factorSec;
            const sy = bhPos.y + dy * factorSec;
            const distSec = Math.sqrt((sx - bhPos.x) * (sx - bhPos.x) + (sy - bhPos.y) * (sy - bhPos.y));

            if (distSec > eventHorizon) {
              ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
              ctx.beginPath();
              ctx.arc(sx, sy, star.size * 0.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      });

      // Einstein Ring boundary overlay (Faint glow)
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bhPos.x, bhPos.y, einsteinRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Accretion gravitational boundary glow
      const grad = ctx.createRadialGradient(bhPos.x, bhPos.y, eventHorizon, bhPos.x, bhPos.y, eventHorizon * 1.8);
      grad.addColorStop(0, 'rgba(249, 115, 22, 0.8)');
      grad.addColorStop(0.2, 'rgba(234, 88, 12, 0.3)');
      grad.addColorStop(0.6, 'rgba(124, 45, 18, 0.08)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bhPos.x, bhPos.y, eventHorizon * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Event Horizon (Sucking all light, pure dark hole)
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(bhPos.x, bhPos.y, eventHorizon, 0, Math.PI * 2);
      ctx.fill();

      // Sharp shadow ring
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(bhPos.x, bhPos.y, eventHorizon, 0, Math.PI * 2);
      ctx.stroke();
    };

    render();
  }, [bhPos, mass, showGrid, activeSubTab]);

  // 3D Accretion Disk Animator
  useEffect(() => {
    if (activeSubTab !== '3d') return;
    const canvas = canvasRef3D.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;
    let angle = 0;

    const render3D = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Event horizon radius based on Mass
      const r_eh = mass * 0.95;
      const radOuter = diskSize;
      const radInner = r_eh * 1.4;

      angle += 0.015; // accretion disk rotation speed

      // Pre-calculate stars warped by general relativity
      starsRef.current.forEach(star => {
        // Simple ambient starfield in 3D canvas
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.originalX, star.originalY, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3D PROCEDURAL WARPED ACCRETION DISK (Gargantua Effect)
      // Relativistic light lensing bends the back disk UPwards and DOWNwards,
      // creating an encompassing glowing ring wrapping around the event horizon.
      
      // Let's render the disk layers.
      // 1. Back ring lensed over the top and bottom
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(234, 88, 12, 0.8)';

      const drawLensedAccretion = (direction: 1 | -1) => {
        const step = 0.04;
        ctx.beginPath();
        for (let a = Math.PI; a <= Math.PI * 2; a += step) {
          // Angle around disk
          const diskAngle = a + angle;
          
          // Outer accretion disk coordinates
          const rx = Math.cos(diskAngle);
          const ry = Math.sin(diskAngle);

          // Doppler shift (Doppler Beaming): Left side is rotating towards us, making it brighter/bluer.
          // Right side rotating away is dimmer/redder.
          const xFactor = Math.cos(diskAngle);
          const intensity = 0.4 + (1 - xFactor) * 0.6; // Brighter on the left (xFactor negative)

          // 3D perspective mapping with general relativity vertical warp
          const rxScaled = rx * radOuter;
          const ryScaled = ry * (radOuter * (diskTilt / 90));

          // Warping formula: push back of disk vertically around black hole shadow
          const warpY = ryScaled + (direction * r_eh * 0.8 * (1 - Math.abs(rx)));

          const px = cx + rxScaled;
          const py = cy + warpY;

          // Draw disk points with variable glowing colors
          ctx.strokeStyle = `rgba(249, 115, 22, ${intensity * 0.4})`;
          ctx.lineWidth = (radOuter - radInner) * 0.4;
          
          if (a === Math.PI) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      };

      // Draw the top warped background crescent
      drawLensedAccretion(1);

      // Draw the bottom warped background crescent
      drawLensedAccretion(-1);

      // Reset shadows for Event Horizon rendering
      ctx.shadowBlur = 0;

      // Draw the front accretion disk (which crosses directly in front of the black hole)
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(251, 146, 60, 0.9)';
      ctx.beginPath();
      for (let a = 0; a <= Math.PI; a += 0.04) {
        const diskAngle = a + angle;
        const rx = Math.cos(diskAngle);
        const ry = Math.sin(diskAngle);

        const intensity = 0.4 + (1 - rx) * 0.6; // Doppler shift

        const px = cx + rx * radOuter;
        const py = cy + ry * (radOuter * (diskTilt / 90));

        ctx.strokeStyle = `rgba(251, 146, 60, ${intensity * 0.85})`;
        ctx.lineWidth = (radOuter - radInner) * 0.55;

        if (a === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Event Horizon shadow boundary - draws perfectly inside the lensed arcs
      const horizonGrad = ctx.createRadialGradient(cx, cy, r_eh * 0.5, cx, cy, r_eh);
      horizonGrad.addColorStop(0, '#000000');
      horizonGrad.addColorStop(0.8, '#000000');
      horizonGrad.addColorStop(1, 'rgba(0,0,0,0.9)');
      ctx.fillStyle = horizonGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r_eh, 0, Math.PI * 2);
      ctx.fill();

      // Draw active orbit telemetry overlay around black hole
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r_eh * 1.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.05)';
      ctx.beginPath();
      ctx.arc(cx, cy, radOuter, 0, Math.PI * 2);
      ctx.stroke();

      requestRef.current = requestAnimationFrame(render3D);
    };

    requestRef.current = requestAnimationFrame(render3D);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [mass, diskTilt, diskSize, activeSubTab]);

  // Handle Dragging black hole in 2D View
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDragging.current = true;
    updateBhPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging.current) return;
    updateBhPosition(e);
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const updateBhPosition = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef2D.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBhPos({ x, y });
  };

  const handleReset = () => {
    sound.playClick();
    setBhPos({ x: 250, y: 250 });
    setMass(60);
    setDiskTilt(18);
    setDiskSize(140);
  };

  return (
    <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-6">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-5">
        <div>
          <h2 className="text-base font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <Orbit className="text-orange-500 animate-spin-slow" />
            GRAVITATIONAL LENSING SIMULATOR
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Model the bending of light by hyper-massive singularities predicted by General Relativity.
          </p>
        </div>

        <div className="flex gap-2 bg-slate-950/80 p-1 border border-slate-900 rounded-lg font-mono text-[10px]">
          <button
            onClick={() => { sound.playClick(); setActiveSubTab('2d'); }}
            className={`px-3 py-1.5 rounded transition ${activeSubTab === '2d' ? 'bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20' : 'text-slate-400 hover:text-slate-100'}`}
          >
            2D LENSING GRID
          </button>
          <button
            onClick={() => { sound.playClick(); setActiveSubTab('3d'); }}
            className={`px-3 py-1.5 rounded transition ${activeSubTab === '3d' ? 'bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20' : 'text-slate-400 hover:text-slate-100'}`}
          >
            3D ACCRETION WARP
          </button>
        </div>
      </div>

      {/* Main Simulation Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Canvas Display */}
        <div className="lg:col-span-8 flex flex-col items-center">
          {activeSubTab === '2d' ? (
            <div className="relative border border-slate-900 rounded-xl overflow-hidden bg-[#020617] cursor-crosshair">
              <canvas
                ref={canvasRef2D}
                width={550}
                height={400}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
                className="block max-w-full"
              />
              <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-900/60 px-2.5 py-1 rounded font-mono text-[9px] text-orange-400">
                DRAG SINGULARITY ON CANVAS
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/80 border border-slate-900/60 px-2.5 py-1 rounded font-mono text-[9px] text-slate-400">
                Einstein Radius: {(mass * 1.8).toFixed(1)} pixels
              </div>
            </div>
          ) : (
            <div className="relative border border-slate-900 rounded-xl overflow-hidden bg-[#020617]">
              <canvas
                ref={canvasRef3D}
                width={550}
                height={400}
                className="block max-w-full"
              />
              <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-900/60 px-2.5 py-1 rounded font-mono text-[9px] text-orange-400 animate-pulse">
                RELATIVISTIC SCHWARZSCHILD LOG ACTIVE
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/80 border border-slate-900/60 px-2.5 py-1 rounded font-mono text-[9px] text-slate-500">
                Doppler Beaming: Left (Blueshifted) / Right (Redshifted)
              </div>
            </div>
          )}
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-4 bg-slate-900/20 border border-slate-900 p-5 rounded-xl space-y-5 font-mono text-xs">
          <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
            <span className="text-slate-400 font-bold uppercase tracking-wider">TELESCOPE CONTROLS</span>
            <button
              onClick={handleReset}
              className="p-1 bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 text-slate-400 rounded-lg transition"
              title="Reset parameters"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Slider 1: Singular Mass */}
          <div className="space-y-2">
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">SINGULARITY MASS (M_☉)</span>
              <span className="text-orange-400 font-bold">{mass * 100}M</span>
            </div>
            <input
              type="range"
              min={20}
              max={110}
              value={mass}
              onChange={(e) => {
                sound.playClick();
                setMass(Number(e.target.value));
              }}
              className="w-full accent-orange-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
            />
            <span className="text-[9px] text-slate-500 block leading-normal">
              Expanding mass increases the event horizon radius and proportional degree of general relativity light-bending.
            </span>
          </div>

          {activeSubTab === '2d' ? (
            /* 2D specific controls */
            <div className="space-y-4 pt-2 border-t border-slate-900/80">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">SHOW SPACETIME GRID</span>
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={() => {
                    sound.playClick();
                    setShowGrid(!showGrid);
                  }}
                  className="rounded bg-slate-950 border-slate-800 text-orange-500 focus:ring-0 cursor-pointer h-4 w-4"
                />
              </div>
              
              <div className="p-3 bg-orange-500/5 border border-orange-500/10 rounded-lg">
                <div className="flex items-center gap-1.5 text-orange-400 font-bold mb-1">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Einstein Ring</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                  When a star lies directly behind the black hole, gravity lenses its light into a perfect circle called an **Einstein Ring**. Drag a star close to the center to observe this ring!
                </p>
              </div>
            </div>
          ) : (
            /* 3D specific controls */
            <div className="space-y-4 pt-2 border-t border-slate-900/80">
              <div className="space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">ACCRETION TILT ANGLE</span>
                  <span className="text-orange-400 font-bold">{diskTilt}°</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={45}
                  value={diskTilt}
                  onChange={(e) => setDiskTilt(Number(e.target.value))}
                  className="w-full accent-orange-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">DISK OUTER RADIUS</span>
                  <span className="text-orange-400 font-bold">{diskSize}px</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={200}
                  value={diskSize}
                  onChange={(e) => setDiskSize(Number(e.target.value))}
                  className="w-full accent-orange-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
                />
              </div>

              <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
                <div className="flex items-center gap-1.5 text-red-400 font-bold mb-1">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Spaghettification</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                  The gravitational tidal force on an object increases exponentially as the distance to the center shrinks, causing extreme vertical stretching.
                </p>
              </div>
            </div>
          )}

          {/* Theoretical specifications */}
          <div className="bg-slate-950/60 p-3.5 border border-slate-900 rounded-lg space-y-2 text-[10px]">
            <span className="text-slate-500 block">THEORETICAL ANALYSIS</span>
            <div className="flex justify-between">
              <span className="text-slate-400">Schwarzschild Radius:</span>
              <span className="text-slate-300 font-bold">{(mass * 2.95).toFixed(2)} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Photon Orbit Radius:</span>
              <span className="text-slate-300 font-bold">{(mass * 4.43).toFixed(2)} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Innermost Stable Circular Orbit:</span>
              <span className="text-slate-300 font-bold">{(mass * 8.85).toFixed(2)} km</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
