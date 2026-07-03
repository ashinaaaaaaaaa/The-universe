import React, { useState, useEffect, useRef } from 'react';
import { Network, ZoomIn, ZoomOut, Move, Info, Compass, HelpCircle } from 'lucide-react';
import { sound } from '../utils/sound';

interface Supercluster {
  id: string;
  name: string;
  x: number;
  y: number;
  size: number;
  color: string;
  galaxiesCount: string;
  spanLightYears: string;
  description: string;
  funFact: string;
}

interface Filament {
  id: string;
  from: string;
  to: string;
  name: string;
  density: string;
  temperature: string;
  description: string;
}

const superclusters: Supercluster[] = [
  {
    id: 'laniakea',
    name: 'Laniakea Supercluster',
    x: 0,
    y: 0,
    size: 26,
    color: '#22d3ee', // Cyan
    galaxiesCount: '100,000+',
    spanLightYears: '520 Million',
    description: 'The immense galaxy cluster holding our own Milky Way, Local Group, and Virgos clusters. Named "Laniakea" meaning "immeasurable heaven" in Hawaiian.',
    funFact: 'All galaxies inside Laniakea, including the Milky Way, are being pulled towards a gravitational anomaly called the Great Attractor.'
  },
  {
    id: 'perseus_pisces',
    name: 'Perseus-Pisces Supercluster',
    x: -280,
    y: -180,
    size: 20,
    color: '#a78bfa', // Purple
    galaxiesCount: '45,000+',
    spanLightYears: '300 Million',
    description: 'One of the largest known structures in the observable universe, stretching over 40 degrees across the winter sky.',
    funFact: 'This massive wall of superclusters bounds one of the largest voids in our local cosmic web.'
  },
  {
    id: 'coma',
    name: 'Coma Supercluster',
    x: 310,
    y: 220,
    size: 22,
    color: '#fbbf24', // Amber
    galaxiesCount: '60,000+',
    spanLightYears: '350 Million',
    description: 'Located in the Coma constellation, this structure forms the major focal intersection of the cosmic "Great Wall".',
    funFact: 'It was by studying the Coma cluster that astronomer Fritz Zwicky first deduced the existence of Dark Matter in 1933.'
  },
  {
    id: 'shapley',
    name: 'Shapley Supercluster',
    x: -190,
    y: 260,
    size: 28,
    color: '#f472b6', // Pink
    galaxiesCount: '150,000+',
    spanLightYears: '650 Million',
    description: 'The densest concentration of matter in the local universe. Its gravity acts as a massive attractor pulling all nearby superclusters.',
    funFact: 'It exhibits such high density that it causes a notable dipole velocity shift in the cosmic microwave background.'
  },
  {
    id: 'sloan',
    name: 'Sloan Great Wall',
    x: 340,
    y: -240,
    size: 24,
    color: '#34d399', // Emerald
    galaxiesCount: '80,000+',
    spanLightYears: '1.37 Billion',
    description: 'A colossal cosmic wall consisting of a rich network of galaxy filaments, once cataloged as the largest known coherent structure in the universe.',
    funFact: 'It is so huge that cosmological models suggest structures of this size should take longer than the age of the universe to form.'
  }
];

const filaments: Filament[] = [
  {
    id: 'fil_laniakea_perseus',
    from: 'laniakea',
    to: 'perseus_pisces',
    name: 'Virgo-Perseus Bridge',
    density: 'Medium-High',
    temperature: '10^5 - 10^7 Kelvin',
    description: 'An expansive cosmic filament of warm-hot intergalactic gas and dark matter bridging the Virgo and Perseus clusters.'
  },
  {
    id: 'fil_laniakea_coma',
    from: 'laniakea',
    to: 'coma',
    name: 'Great Wall Spine',
    density: 'High',
    temperature: '10^6 Kelvin',
    description: 'A primary dense strand of the cosmic web that channels gas into the Coma Supercluster nodes.'
  },
  {
    id: 'fil_laniakea_shapley',
    from: 'laniakea',
    to: 'shapley',
    name: 'Attractor Flow Conduit',
    density: 'Very High',
    temperature: '10^7 Kelvin',
    description: 'A hyper-dense dark matter filament acting as the primary gravitational highway towards the Shapley center.'
  },
  {
    id: 'fil_perseus_sloan',
    from: 'perseus_pisces',
    to: 'sloan',
    name: 'Sloan Border Ridge',
    density: 'Medium',
    temperature: '10^5 Kelvin',
    description: 'A tenuous gaseous filament connecting the outer boundary of the Perseus wall into the Sloan Great Wall.'
  },
  {
    id: 'fil_coma_sloan',
    from: 'coma',
    to: 'sloan',
    name: 'Northern Great Wall Filament',
    density: 'High',
    temperature: '10^6 Kelvin',
    description: 'The giant structural spine that forms the northern boundary of the Great Wall filamentary system.'
  }
];

export default function CosmicWeb() {
  const [selectedCluster, setSelectedCluster] = useState<Supercluster | null>(superclusters[0]);
  const [selectedFilament, setSelectedFilament] = useState<Filament | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Pan and zoom states
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 275, y: 200 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Render the Web
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Deep void space background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    // Apply pan and zoom
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);

    // Draw ambient cosmic microwave background lines / grid
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.02)';
    ctx.lineWidth = 1;
    const gridSize = 100;
    for (let x = -800; x <= 800; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, -800);
      ctx.lineTo(x, 800);
      ctx.stroke();
    }
    for (let y = -800; y <= 800; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(-800, y);
      ctx.lineTo(800, y);
      ctx.stroke();
    }

    // DRAW FILAMENTS (DARK MATTER NETWORKS)
    filaments.forEach((fil) => {
      const fromNode = superclusters.find((sc) => sc.id === fil.from);
      const toNode = superclusters.find((sc) => sc.id === fil.to);
      if (!fromNode || !toNode) return;

      const isHighlighted = selectedFilament?.id === fil.id;

      // Draw filament as organic curve
      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      // Control point for curve (procedural offset for organic feel)
      const ctrlX = (fromNode.x + toNode.x) / 2 + (fromNode.y - toNode.y) * 0.15;
      const ctrlY = (fromNode.y + toNode.y) / 2 + (toNode.x - fromNode.x) * 0.15;

      ctx.quadraticCurveTo(ctrlX, ctrlY, toNode.x, toNode.y);

      // Shadow glow for filaments
      ctx.shadowBlur = isHighlighted ? 15 : 6;
      ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
      ctx.strokeStyle = isHighlighted ? 'rgba(34, 211, 238, 0.8)' : 'rgba(6, 182, 212, 0.16)';
      ctx.lineWidth = isHighlighted ? 4 : 2;
      ctx.stroke();

      // Reset shadows
      ctx.shadowBlur = 0;

      // Draw flowing gaseous nodes along filament
      const flows = 5;
      ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
      for (let i = 1; i < flows; i++) {
        const t = i / flows;
        // quadratic bezier position formula
        const fx = (1 - t) * (1 - t) * fromNode.x + 2 * (1 - t) * t * ctrlX + t * t * toNode.x;
        const fy = (1 - t) * (1 - t) * fromNode.y + 2 * (1 - t) * t * ctrlY + t * t * toNode.y;
        
        ctx.beginPath();
        ctx.arc(fx, fy, Math.random() * 1.5 + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // DRAW SUPERCLUSTER CORES
    superclusters.forEach((sc) => {
      const isSelected = selectedCluster?.id === sc.id;

      // Radial gas glow around the galaxy cluster core
      const gradient = ctx.createRadialGradient(sc.x, sc.y, sc.size * 0.2, sc.x, sc.y, sc.size * (isSelected ? 2.5 : 1.6));
      gradient.addColorStop(0, sc.color);
      gradient.addColorStop(0.3, `${sc.color}33`); // translucent
      gradient.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(sc.x, sc.y, sc.size * (isSelected ? 2.5 : 1.6), 0, Math.PI * 2);
      ctx.fill();

      // Center Core Circle
      ctx.fillStyle = isSelected ? '#ffffff' : sc.color;
      ctx.beginPath();
      ctx.arc(sc.x, sc.y, sc.size * 0.45, 0, Math.PI * 2);
      ctx.fill();

      // Outer active ring
      ctx.strokeStyle = sc.color;
      ctx.lineWidth = isSelected ? 2.2 : 1;
      ctx.beginPath();
      ctx.arc(sc.x, sc.y, sc.size * 0.8, 0, Math.PI * 2);
      ctx.stroke();

      // Text labels for Superclusters
      ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(255,255,255,0.7)';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(sc.name.toUpperCase(), sc.x, sc.y - sc.size * 1.2);
    });

    // Draw background galaxy noise (individual stars of the web)
    superclusters.forEach((sc) => {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (let i = 0; i < 40; i++) {
        // Star clustering around supercluster using normal box-muller transform
        const u = Math.random() || 0.001;
        const v = Math.random() || 0.001;
        const radius = Math.sqrt(-2.0 * Math.log(u)) * sc.size * 1.8;
        const theta = 2.0 * Math.PI * v;
        const sx = sc.x + radius * Math.cos(theta);
        const sy = sc.y + radius * Math.sin(theta);

        ctx.beginPath();
        ctx.arc(sx, sy, Math.random() * 0.9 + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.restore();
  }, [pan, zoom, selectedCluster, selectedFilament]);

  // Handle Drag / Pan Events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Handle Canvas Click to select superclusters/filaments
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      // Check if they actually dragged or just clicked
      const dx = Math.abs(e.clientX - (dragStart.current.x + pan.x));
      const dy = Math.abs(e.clientY - (dragStart.current.y + pan.y));
      if (dx > 3 || dy > 3) return; // it was a drag
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Map mouse position back to World Coordinates
    const worldX = (mouseX - pan.x) / zoom;
    const worldY = (mouseY - pan.y) / zoom;

    // 1. Check if clicked a supercluster
    let foundSc = superclusters.find((sc) => {
      const dist = Math.sqrt((sc.x - worldX) * (sc.x - worldX) + (sc.y - worldY) * (sc.y - worldY));
      return dist <= sc.size * 1.5;
    });

    if (foundSc) {
      sound.playClick();
      setSelectedCluster(foundSc);
      setSelectedFilament(null);
      return;
    }

    // 2. Check if clicked a filament bridge
    let foundFil = filaments.find((fil) => {
      const fromNode = superclusters.find((sc) => sc.id === fil.from);
      const toNode = superclusters.find((sc) => sc.id === fil.to);
      if (!fromNode || !toNode) return false;

      // Approximate curve distance (check midpoint distance)
      const ctrlX = (fromNode.x + toNode.x) / 2 + (fromNode.y - toNode.y) * 0.15;
      const ctrlY = (fromNode.y + toNode.y) / 2 + (toNode.x - fromNode.x) * 0.15;

      const dMid = Math.sqrt((ctrlX - worldX) * (ctrlX - worldX) + (ctrlY - worldY) * (ctrlY - worldY));
      return dMid < 30; // close enough to organic center of curve
    });

    if (foundFil) {
      sound.playClick();
      setSelectedFilament(foundFil);
      setSelectedCluster(null);
    }
  };

  const handleZoom = (direction: 'in' | 'out') => {
    sound.playClick();
    setZoom((prev) => {
      const delta = direction === 'in' ? 0.15 : -0.15;
      return Math.max(0.5, Math.min(2.5, prev + delta));
    });
  };

  const handleResetView = () => {
    sound.playClick();
    setZoom(1);
    setPan({ x: 275, y: 200 });
  };

  return (
    <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-base font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Network className="text-cyan-400" />
          COSMIC WEB SIMULATION PORTAL
        </h2>
        <p className="text-xs text-slate-400 font-mono mt-0.5">
          Map the largest coherent skeleton of the universe, linking galaxy superclusters via vast dark matter strands.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Workspace */}
        <div className="lg:col-span-8 flex flex-col items-center space-y-3">
          <div className="relative border border-slate-900 rounded-xl overflow-hidden bg-[#020617] cursor-grab active:cursor-grabbing select-none w-full">
            <canvas
              ref={canvasRef}
              width={550}
              height={400}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              onClick={handleCanvasClick}
              className="block w-full"
            />

            {/* Floating Navigation / Zoom Panel */}
            <div className="absolute top-3 left-3 bg-slate-950/90 border border-slate-900 p-1.5 rounded-lg flex items-center gap-1.5 font-mono text-[10px]">
              <button
                onClick={() => handleZoom('in')}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded transition text-slate-300"
                title="Zoom In"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => handleZoom('out')}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded transition text-slate-300"
                title="Zoom Out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={handleResetView}
                className="px-2 py-1 bg-slate-900 hover:bg-slate-800 rounded transition text-slate-300 font-bold"
                title="Reset View"
              >
                RESET VIEW
              </button>
              <span className="text-[9px] text-slate-500 px-1 border-l border-slate-900">
                ZOOM: {(zoom * 100).toFixed(0)}%
              </span>
            </div>

            <div className="absolute bottom-3 right-3 bg-slate-950/90 border border-slate-900/60 px-2.5 py-1 rounded font-mono text-[9px] text-slate-400 flex items-center gap-1">
              <Move className="h-3 w-3 text-cyan-400" />
              DRAG TO PAN • CLICK TO HIGHLIGHT FILAMENTS
            </div>
          </div>
        </div>

        {/* Telemetry Readout Side Card */}
        <div className="lg:col-span-4 bg-slate-900/20 border border-slate-900 p-5 rounded-xl flex flex-col justify-between font-mono text-xs">
          
          <div>
            <div className="flex justify-between items-center border-b border-slate-900 pb-2.5 mb-4">
              <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-cyan-400" />
                WEB TELEMETRY
              </span>
              <span className="text-[9px] text-cyan-400 font-bold bg-cyan-500/10 px-1.5 py-0.5 rounded uppercase">
                ACTIVE DECK
              </span>
            </div>

            {selectedCluster ? (
              <div className="space-y-4">
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Supercluster Name</span>
                  <span className="text-sm font-bold uppercase tracking-wide text-cyan-300">
                    {selectedCluster.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-3 rounded-lg border border-slate-900/60">
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase">Galaxy Count</span>
                    <span className="text-xs font-bold text-slate-200">{selectedCluster.galaxiesCount}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase">Spatial Span</span>
                    <span className="text-xs font-bold text-slate-200">{selectedCluster.spanLightYears} LY</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-500 block uppercase">Astrophysical Profile</span>
                  <p className="text-slate-300 text-[11px] font-sans leading-relaxed">
                    {selectedCluster.description}
                  </p>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/10 p-3 rounded-lg space-y-1">
                  <span className="text-[9px] text-cyan-400 font-bold uppercase block flex items-center gap-1">
                    <Info className="h-3 w-3" /> Astronomical Fact
                  </span>
                  <p className="text-slate-400 text-[10px] leading-relaxed font-sans">
                    {selectedCluster.funFact}
                  </p>
                </div>
              </div>
            ) : selectedFilament ? (
              <div className="space-y-4">
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Filament Structure</span>
                  <span className="text-sm font-bold uppercase tracking-wide text-cyan-300">
                    {selectedFilament.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-3 rounded-lg border border-slate-900/60">
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase">Gas Density</span>
                    <span className="text-xs font-bold text-slate-200">{selectedFilament.density}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase">Temperature Range</span>
                    <span className="text-xs font-bold text-slate-200">{selectedFilament.temperature}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-500 block uppercase">Filament Composition</span>
                  <p className="text-slate-300 text-[11px] font-sans leading-relaxed">
                    {selectedFilament.description}
                  </p>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/10 p-3 rounded-lg">
                  <span className="text-[9px] text-cyan-400 font-bold block">WHIM Medium</span>
                  <p className="text-slate-400 text-[10px] leading-relaxed font-sans mt-1">
                    This structure is part of the Warm-Hot Intergalactic Medium (WHIM), consisting of highly ionized cosmic hydrogen holding cosmic plasma.
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-slate-500">
                <HelpCircle className="h-8 w-8 mx-auto mb-2 text-slate-700" />
                Select any supercluster node or filament strand to load telemetric data.
              </div>
            )}
          </div>

          <div className="bg-slate-950/40 p-3 border border-slate-900 rounded-lg text-[9px] text-slate-500 text-center uppercase tracking-wide mt-4">
            LARGE-SCALE STRUCTURE OBSERVED VIA SDSS DESI
          </div>

        </div>
      </div>
    </div>
  );
}
