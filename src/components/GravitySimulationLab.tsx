import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  RotateCcw, 
  Activity, 
  TrendingUp, 
  Gauge, 
  Info, 
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import { sound } from '../utils/sound';

interface Preset {
  name: string;
  gravity: number; // m/s^2
  color: string;
  glow: string;
}

const PLANET_PRESETS: Preset[] = [
  { name: "Moon", gravity: 1.62, color: "#cbd5e1", glow: "rgba(203, 213, 225, 0.4)" },
  { name: "Mars", gravity: 3.71, color: "#f87171", glow: "rgba(248, 113, 113, 0.4)" },
  { name: "Venus", gravity: 8.87, color: "#fef08a", glow: "rgba(254, 240, 138, 0.4)" },
  { name: "Earth", gravity: 9.81, color: "#60a5fa", glow: "rgba(96, 165, 250, 0.4)" },
  { name: "Saturn", gravity: 10.44, color: "#fbbf24", glow: "rgba(251, 191, 36, 0.4)" },
  { name: "Jupiter", gravity: 24.79, color: "#fb923c", glow: "rgba(251, 146, 60, 0.4)" },
  { name: "Sun", gravity: 274.0, color: "#f59e0b", glow: "rgba(245, 158, 11, 0.6)" }
];

const OBJECTS = [
  { id: 'apple', name: '🍎 Newton\'s Apple', size: 'small' },
  { id: 'capsule', name: '🚀 Orion Space Capsule', size: 'large' },
  { id: 'hammer', name: '🔨 Apollo 15 Hammer', size: 'medium' }
];

export default function GravitySimulationLab() {
  const [gravity, setGravity] = useState<number>(9.81);
  const [selectedPlanet, setSelectedPlanet] = useState<string>("Earth");
  const [selectedObject, setSelectedObject] = useState<string>("apple");
  const [isFalling, setIsFalling] = useState<boolean>(false);
  const [fallTime, setFallTime] = useState<number>(0);
  const [impactTime, setImpactTime] = useState<number | null>(null);
  const [impactVelocity, setImpactVelocity] = useState<number | null>(null);
  const [shake, setShake] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState(sound.isSoundEnabled());

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const motionHistoryRef = useRef<{ t: number; y: number; v: number }[]>([]);

  // Simulation parameters
  const heightMeters = 100.0; // Simulated height
  const stagePixels = 240; // Pixel height of falling stage

  const handleToggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    sound.toggleSound(newState);
    sound.playClick();
  };

  // Reset the lab
  const handleReset = () => {
    sound.playClick();
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setIsFalling(false);
    setFallTime(0);
    setImpactTime(null);
    setImpactVelocity(null);
    setShake(false);
    motionHistoryRef.current = [];
    lastTimeRef.current = null;
    drawGraph();
  };

  // Start the falling simulation
  const handleDrop = () => {
    sound.playClick();
    handleReset();
    setIsFalling(true);
    lastTimeRef.current = performance.now();
    runSimulation();
  };

  const runSimulation = () => {
    const loop = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000.0;
      lastTimeRef.current = timestamp;

      setFallTime((prevTime) => {
        const nextTime = prevTime + dt;
        
        // Physics equations: y = 0.5 * g * t^2
        const currentY = 0.5 * gravity * nextTime * nextTime;
        const currentV = gravity * nextTime;

        if (currentY >= heightMeters) {
          // Impact occurred!
          setIsFalling(false);
          setShake(true);
          sound.playClick(); // Trigger sharp impact sound click
          setTimeout(() => setShake(false), 300);

          const exactImpactTime = Math.sqrt((2 * heightMeters) / gravity);
          const exactImpactV = gravity * exactImpactTime;
          
          setImpactTime(exactImpactTime);
          setImpactVelocity(exactImpactV);

          // Pad final entry
          motionHistoryRef.current.push({ t: exactImpactTime, y: heightMeters, v: exactImpactV });
          drawGraph();
          return exactImpactTime;
        }

        // Add telemetry point
        motionHistoryRef.current.push({ t: nextTime, y: currentY, v: currentV });
        drawGraph();
        return nextTime;
      });

      if (isFalling) {
        animationFrameRef.current = requestAnimationFrame(loop);
      }
    };

    animationFrameRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    if (!isFalling && animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isFalling]);

  // Handle Preset selection
  const selectPreset = (p: Preset) => {
    sound.playClick();
    setGravity(p.gravity);
    setSelectedPlanet(p.name);
    handleReset();
  };

  // Handle manual gravity slider changes
  const handleGravitySlider = (val: number) => {
    setGravity(val);
    const matched = PLANET_PRESETS.find(p => Math.abs(p.gravity - val) < 0.1);
    setSelectedPlanet(matched ? matched.name : "Custom");
    handleReset();
  };

  // Calculate ball top offset
  const ballY = Math.min(0.5 * gravity * fallTime * fallTime, heightMeters);
  const ballTopPercent = (ballY / heightMeters) * 100;

  // Real-time canvas line chart plotting
  const drawGraph = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const history = motionHistoryRef.current;
    if (history.length === 0) {
      // Draw Empty Grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 30) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }
      return;
    }

    // Grid background
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }

    // Determine max values for scaling
    const maxT = Math.max(...history.map(pt => pt.t), 2.0);
    const maxY = heightMeters;
    const maxV = Math.max(...history.map(pt => pt.v), 15.0);

    const scaleX = (canvas.width - 40) / maxT;
    const scaleY = (canvas.height - 30) / maxY;
    const scaleV = (canvas.height - 30) / maxV;

    // Draw Position curve (Cyan)
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    history.forEach((pt, idx) => {
      const x = 20 + pt.t * scaleX;
      const y = canvas.height - 15 - pt.y * scaleY;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw Velocity curve (Amber)
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    history.forEach((pt, idx) => {
      const x = 20 + pt.t * scaleX;
      const y = canvas.height - 15 - pt.v * scaleV;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw axis markers
    ctx.fillStyle = "#475569";
    ctx.font = "8px monospace";
    ctx.fillText("0s", 15, canvas.height - 5);
    ctx.fillText(`${maxT.toFixed(1)}s (Time)`, canvas.width - 45, canvas.height - 5);
  };

  useEffect(() => {
    drawGraph();
  }, [gravity]);

  return (
    <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900/80 space-y-5 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-900 pb-4">
        <div className="space-y-1">
          <h4 className="font-mono text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <Gauge className="text-cyan-400 h-4 w-4" />
            GRAVITY KINEMATICS SIMULATION LAB
          </h4>
          <p className="text-[10px] text-slate-400 font-mono">
            Simulate dropping research probes inside localized constant gravity fields ($y = \frac{1}{2}gt^2$).
          </p>
        </div>

        {/* Toggle Sound Control */}
        <button 
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 border border-slate-850 hover:border-slate-800 rounded-lg text-[10px] font-mono text-slate-500 hover:text-slate-300 transition"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
              <span>SFX ACTIVE</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-slate-600" />
              <span>MUTED</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Presets and controls side (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Quick Preset Buttons */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wide block">PLANETARY PRESETS:</span>
            <div className="flex flex-wrap gap-1.5">
              {PLANET_PRESETS.map((p) => {
                const isActive = selectedPlanet === p.name;
                return (
                  <button
                    key={p.name}
                    onClick={() => selectPreset(p)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase transition cursor-pointer border ${
                      isActive 
                        ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 font-black shadow-[0_0_10px_rgba(6,182,212,0.1)]' 
                        : 'bg-slate-900 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider input */}
          <div className="space-y-1.5 bg-slate-900/40 p-4 border border-slate-900 rounded-xl">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-slate-500 font-bold uppercase">GRAVITY COEFFICIENT (g)</span>
              <span className="text-cyan-400 font-black">{gravity.toFixed(2)} m/s²</span>
            </div>
            
            <input 
              type="range"
              min="0.1"
              max="280"
              step="0.05"
              value={gravity}
              onChange={(e) => handleGravitySlider(parseFloat(e.target.value))}
              onFocus={() => sound.playHover()}
              className="w-full h-1 bg-slate-800 rounded accent-cyan-400 cursor-pointer"
            />
            
            <div className="flex justify-between font-mono text-[9px] text-slate-500 pt-1">
              <span>0.1 m/s² (Asteroid)</span>
              <span>Earth (9.81 m/s²)</span>
              <span>280 m/s² (Sun)</span>
            </div>
          </div>

          {/* Object Selector */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wide block">SELECT DROP ITEM:</span>
            <div className="grid grid-cols-3 gap-2">
              {OBJECTS.map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedObject(obj.id);
                  }}
                  className={`px-2.5 py-2 rounded-xl text-center font-mono text-[10px] transition cursor-pointer border ${
                    selectedObject === obj.id 
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 font-black shadow-[0_0_10px_rgba(245,158,11,0.1)]' 
                      : 'bg-slate-900/60 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                  }`}
                >
                  {obj.name}
                </button>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="flex gap-2">
            <button
              onClick={handleDrop}
              disabled={isFalling}
              className={`flex-1 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold py-2.5 rounded-lg transition shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer ${
                isFalling ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <Play className="h-4 w-4" />
              SOLVE DROP KINEMATICS
            </button>

            <button
              onClick={handleReset}
              className="px-4 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-lg transition flex items-center justify-center cursor-pointer"
              title="Reset Simulator"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Real-time falling viewport (Col 3) */}
        <div className="lg:col-span-3">
          <div className={`h-[240px] bg-slate-900/30 border border-slate-900 rounded-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 ${
            shake ? 'scale-[0.98] border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-bounce' : ''
          }`}>
            
            {/* Top launcher plate */}
            <div className="bg-slate-950/80 px-3 py-1.5 border-b border-slate-900 text-[9px] font-mono text-slate-500 flex justify-between z-10">
              <span>SIMULATED HEIGHT: 100M</span>
              <span className="text-cyan-400">g: {gravity.toFixed(2)} m/s²</span>
            </div>

            {/* Simulated Falling Tube Space */}
            <div className="relative flex-1 bg-gradient-to-b from-slate-950/30 via-slate-950/60 to-slate-950/90">
              
              {/* Falling Object */}
              <div 
                className="absolute left-1/2 -translate-x-1/2 transition-all duration-75"
                style={{ 
                  top: `${ballTopPercent * 0.82 + 5}%` 
                }}
              >
                <div className="relative flex flex-col items-center">
                  <span className="text-2xl drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]">
                    {selectedObject === 'apple' ? '🍎' : selectedObject === 'capsule' ? '🚀' : '🔨'}
                  </span>
                  {/* Subtle speed trail lines */}
                  {isFalling && (
                    <div className="w-1 bg-gradient-to-t from-cyan-400/50 to-transparent h-6 -mt-1 animate-pulse" />
                  )}
                </div>
              </div>

              {/* Laser measurement lines */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-dashed bg-cyan-500/10 pointer-events-none" />
              <div className="absolute right-4 top-0 bottom-0 w-px bg-dashed bg-cyan-500/10 pointer-events-none" />
            </div>

            {/* Stats readout board at bottom */}
            <div className="bg-slate-950/80 p-2.5 border-t border-slate-900 font-mono text-[10px] space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>TIME ELAPSED:</span>
                <span className="text-cyan-400 font-bold">{fallTime.toFixed(2)}s</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>FALL DISTANCE:</span>
                <span className="text-slate-200 font-bold">{ballY.toFixed(1)} m / 100 m</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>VELOCITY:</span>
                <span className="text-amber-400 font-bold">{(gravity * fallTime).toFixed(1)} m/s</span>
              </div>
            </div>

          </div>
        </div>

        {/* Real-time Motion Graph (Col 4) */}
        <div className="lg:col-span-4 bg-slate-950/40 border border-slate-900 rounded-2xl p-4 flex flex-col justify-between space-y-3">
          <div>
            <span className="font-mono text-[9px] font-bold text-cyan-400 tracking-widest uppercase flex items-center gap-1">
              <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              REAL-TIME KINEMATICS PLOTTER
            </span>
            <div className="flex gap-2.5 font-mono text-[9px] mt-1.5">
              <span className="text-[#22d3ee] font-bold">● Position (Y)</span>
              <span className="text-[#fb923c] font-bold">● Velocity (V)</span>
            </div>
          </div>

          {/* Graph viewport */}
          <div className="flex-1 bg-black/60 border border-slate-900/60 rounded-xl relative overflow-hidden min-h-[140px]">
            <canvas 
              ref={canvasRef} 
              width="260" 
              height="140" 
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Impact summary readout */}
          <div className="bg-slate-900/30 p-2.5 border border-slate-900 rounded-lg text-[9px] font-mono text-slate-500 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-cyan-400" />
              Impact Report Summary:
            </span>
            {impactTime ? (
              <div className="space-y-0.5 text-slate-300">
                <div>• Object made impact at <strong className="text-cyan-300">{impactTime.toFixed(3)} seconds</strong>.</div>
                <div>• Velocity on collision: <strong className="text-amber-400">{impactVelocity?.toFixed(2)} m/s</strong>.</div>
                <div>• Equivalent G-Force: <strong className="text-slate-100">{(gravity / 9.81).toFixed(2)} Earth Gs</strong>.</div>
              </div>
            ) : (
              <div className="italic text-slate-600">Waiting for probe drop impact...</div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
