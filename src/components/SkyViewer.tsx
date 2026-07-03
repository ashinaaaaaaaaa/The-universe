import React, { useRef, useEffect, useState } from 'react';
import { constellationsData } from '../data';
import { ConstellationData } from '../types';
import { 
  Eye, 
  MapPin, 
  Calendar, 
  Orbit, 
  Compass, 
  ChevronRight,
  Info
} from 'lucide-react';

export default function SkyViewer() {
  const skyCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Night Sky States
  const [selectedConstellation, setSelectedConstellation] = useState<ConstellationData>(constellationsData[0]);
  
  // Moon Phase state (days offset: 0 to 29.5)
  const [moonOffset, setMoonOffset] = useState<number>(14.5); // 14.5 = Full Moon approx

  // ISS Tracker simulated state
  const [issCoords, setIssCoords] = useState({ lat: 0, lng: 0, alt: 418, speed: 27584 });

  // Update ISS coordinates on a simulated orbital path
  useEffect(() => {
    const interval = setInterval(() => {
      setIssCoords((prev) => {
        let nextLng = prev.lng + 1.2;
        if (nextLng > 180) nextLng = -180;
        
        // Sine wave latitude calculation representing standard 51.6 degree inclination
        const rad = (nextLng * Math.PI) / 180;
        const nextLat = 51.6 * Math.sin(rad);

        // Fluctuate altitude and speed slightly for telemetry realism
        const nextAlt = prev.alt + (Math.random() - 0.5) * 0.2;
        const nextSpeed = prev.speed + (Math.random() - 0.5) * 2;

        return {
          lat: parseFloat(nextLat.toFixed(4)),
          lng: parseFloat(nextLng.toFixed(4)),
          alt: parseFloat(nextAlt.toFixed(1)),
          speed: Math.round(nextSpeed)
        };
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Render Night Sky Map Canvas
  useEffect(() => {
    const canvas = skyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    canvas.width = size;
    canvas.height = size;

    // Draw background night disk
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, size, size);

    // Coordinate grid rings
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.45, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.25, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(size / 2, 5);
    ctx.lineTo(size / 2, size - 5);
    ctx.moveTo(5, size / 2);
    ctx.lineTo(size - 5, size / 2);
    ctx.stroke();

    // Draw random faint background stars
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < 35; i++) {
      const sx = (i * 123 + 47) % size;
      const sy = (i * 87 + 91) % size;
      ctx.fillRect(sx, sy, 1, 1);
    }

    // Render selected constellation connections
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 1.5;

    selectedConstellation.connections.forEach(([iA, iB]) => {
      const sA = selectedConstellation.stars[iA];
      const sB = selectedConstellation.stars[iB];
      if (!sA || !sB) return;

      // Map percentage coordinate to canvas scale
      const xA = (sA.x / 100) * size;
      const yA = (sA.y / 100) * size;
      const xB = (sB.x / 100) * size;
      const yB = (sB.y / 100) * size;

      ctx.beginPath();
      ctx.moveTo(xA, yA);
      ctx.lineTo(xB, yB);
      ctx.stroke();
    });

    ctx.shadowBlur = 0; // reset

    // Render Constellation Stars
    selectedConstellation.stars.forEach((star) => {
      const x = (star.x / 100) * size;
      const y = (star.y / 100) * size;

      // Draw star bloom
      ctx.fillStyle = star.size > 6 ? 'rgba(34, 211, 238, 0.25)' : 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.arc(x, y, star.size * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Main star body
      ctx.fillStyle = star.size > 6 ? '#22d3ee' : '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, star.size * 0.5, 0, Math.PI * 2);
      ctx.fill();

      // Label Star names
      if (star.name) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '8px monospace';
        ctx.fillText(star.name, x + 6, y + 3);
      }
    });

  }, [selectedConstellation]);

  // Moon Phase descriptor calculations based on offset (synodic month 29.53 days)
  const getMoonPhaseDetails = () => {
    const days = moonOffset;
    let name = "New Moon";
    let illum = 0;
    let description = "The Moon lies directly between the Sun and Earth; the illuminated side faces away.";

    if (days < 1.5) {
      name = "New Moon";
      illum = 0;
    } else if (days < 6.5) {
      name = "Waxing Crescent";
      illum = Math.round((days / 7.38) * 50);
      description = "The Moon moves east from the Sun, exhibiting a silver crescent in the evening sky.";
    } else if (days < 8.5) {
      name = "First Quarter";
      illum = 50;
      description = "Exactly half of the lunar disk is illuminated, rising at noon and setting at midnight.";
    } else if (days < 13.5) {
      name = "Waxing Gibbous";
      illum = 50 + Math.round(((days - 7.38) / 7.38) * 50);
      description = "Nearly full, rising in afternoon and staying visible through most of the night.";
    } else if (days < 16.0) {
      name = "Full Moon";
      illum = 100;
      description = "The entire earth-facing side is illuminated. Earth stands between Sun and Moon.";
    } else if (days < 21.0) {
      name = "Waning Gibbous";
      illum = 100 - Math.round(((days - 14.77) / 7.38) * 50);
      description = "Illumination begins shrinking, rising late in the evening and setting after sunrise.";
    } else if (days < 23.0) {
      name = "Third Quarter";
      illum = 50;
      description = "Exactly half illuminated on the opposite side, visible primarily in morning twilight.";
    } else {
      name = "Waning Crescent";
      illum = 50 - Math.round(((days - 22.15) / 7.38) * 50);
      description = "A thin sickle shape visible right before dawn, heading back to the new moon slot.";
    }

    return { name, illum, description };
  };

  const moonDetails = getMoonPhaseDetails();

  const meteorCalendar = [
    { name: 'Lyrids', peaks: 'April 22', rhr: '18 met/hr', speed: '49 km/s', quality: 'Good' },
    { name: 'Perseids', peaks: 'August 12', rhr: '100 met/hr', speed: '59 km/s', quality: 'Excellent' },
    { name: 'Orionids', peaks: 'October 21', rhr: '20 met/hr', speed: '66 km/s', quality: 'Moderate' },
    { name: 'Geminids', peaks: 'December 14', rhr: '120 met/hr', speed: '35 km/s', quality: 'Spectacular' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Eye className="text-cyan-400" />
          NIGHT SKY VIEWER & SPACE TOOLS
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Observe celestial constellations, track orbits, model moon phases, and track orbit telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Constellation Star Finder */}
        <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">CONSTELLATION STAR MAP</h3>
            <select 
              value={selectedConstellation.name}
              onChange={(e) => {
                const found = constellationsData.find(c => c.name === e.target.value);
                if (found) setSelectedConstellation(found);
              }}
              className="bg-slate-900 border border-slate-800 rounded p-1 text-[10px] font-mono text-slate-300 focus:outline-none"
            >
              {constellationsData.map(c => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Centered canvas wrapper */}
          <div className="flex justify-center bg-black rounded-lg border border-slate-900 overflow-hidden py-4">
            <canvas ref={skyCanvasRef} className="block rounded-full border border-slate-900" />
          </div>

          <div className="font-mono text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">ABBREVIATION:</span>
              <span className="text-slate-300 font-bold">{selectedConstellation.abbreviation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">PEAK SEASON:</span>
              <span className="text-slate-300 font-bold">{selectedConstellation.season}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">BRIGHTEST LUMENS:</span>
              <span className="text-cyan-400 font-bold">{selectedConstellation.brightestStar}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1.5 border-t border-slate-900">
              {selectedConstellation.description}
            </p>
          </div>
        </div>

        {/* Dynamic Moon Phase Simulator */}
        <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
          <h3 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">MOON PHASE SIMULATOR</h3>
          
          {/* Visual Moon render */}
          <div className="flex justify-center bg-black rounded-lg border border-slate-900 py-6 relative overflow-hidden">
            <div className="relative w-28 h-28 rounded-full bg-[#111827] border border-slate-800 shadow-[inset_0_0_15px_rgba(255,255,255,0.02)] overflow-hidden">
              
              {/* Illuminated part (simulated using custom gradient overlap depending on offset) */}
              <div 
                className="absolute inset-y-0 left-0 transition-all duration-300 rounded-full"
                style={{
                  width: `${moonOffset < 15 ? (moonOffset / 14.7) * 100 : 100 - ((moonOffset - 14.7) / 14.7) * 100}%`,
                  left: moonOffset < 15 ? 'auto' : '0',
                  right: moonOffset < 15 ? '0' : 'auto',
                  background: 'radial-gradient(circle, #f1f5f9 0%, #cbd5e1 70%, #94a3b8 100%)',
                  boxShadow: '0 0 15px rgba(255,255,255,0.15)'
                }}
              />

              {/* Eclipse shadow mask overlay */}
              {moonOffset < 14.7 ? (
                // Waxing Shadow crescent shape
                <div 
                  className="absolute inset-0 bg-[#020617]/90 rounded-full"
                  style={{
                    transform: `translateX(-${(moonOffset / 14.7) * 100}%)`,
                  }}
                />
              ) : (
                // Waning shadow crescent shape
                <div 
                  className="absolute inset-0 bg-[#020617]/90 rounded-full"
                  style={{
                    transform: `translateX(${((moonOffset - 14.7) / 14.7) * 100}%)`,
                  }}
                />
              )}
            </div>
          </div>

          {/* Date offset slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>SYNODIC CYCLE:</span>
              <span className="text-cyan-400 font-bold">{moonOffset.toFixed(1)} / 29.5 DAYS</span>
            </div>
            <input 
              type="range" min="0" max="29.5" step="0.5" value={moonOffset} 
              onChange={(e) => setMoonOffset(parseFloat(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
            />
          </div>

          <div className="font-mono text-xs space-y-1 bg-slate-900/40 p-3 rounded-lg border border-slate-900">
            <span className="text-slate-200 font-bold">{moonDetails.name}</span>
            <div className="text-[10px] text-slate-500">ILLUMINATION: <span className="text-cyan-400 font-bold">{moonDetails.illum}%</span></div>
            <p className="text-[11px] text-slate-400 font-sans leading-normal pt-1">{moonDetails.description}</p>
          </div>
        </div>

        {/* ISS Telemetry Tracker */}
        <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
          <h3 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">ISS ORBITAL TELEMETRY</h3>

          {/* Flat Map layout */}
          <div className="relative bg-black h-28 rounded-lg border border-slate-900 overflow-hidden flex items-center justify-center">
            {/* Grid Coordinates drawing */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-15">
              {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="border border-slate-700"></div>
              ))}
            </div>

            {/* Earth outlines simulated block */}
            <span className="text-[10px] text-slate-800 font-mono tracking-widest uppercase font-black opacity-30 select-none">PACIFIC / ATLANTIC COORDINATE MATRIX</span>

            {/* Simulated sine-wave trajectory dot */}
            <div 
              className="absolute w-2.5 h-2.5 bg-red-500 rounded-full animate-ping border border-white"
              style={{
                left: `${((issCoords.lng + 180) / 360) * 100}%`,
                top: `${(1 - (issCoords.lat + 51.6) / 103.2) * 100}%`
              }}
            />
            <div 
              className="absolute w-1.5 h-1.5 bg-red-500 rounded-full border border-white"
              style={{
                left: `${((issCoords.lng + 180) / 360) * 100}%`,
                top: `${(1 - (issCoords.lat + 51.6) / 103.2) * 100}%`
              }}
            />
          </div>

          {/* Active telemetry readouts */}
          <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
            <div className="bg-slate-900/60 p-2 rounded border border-slate-900">
              <span className="text-slate-500 block">LATITUDE</span>
              <span className="text-slate-200 font-bold">{issCoords.lat}° N/S</span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded border border-slate-900">
              <span className="text-slate-500 block">LONGITUDE</span>
              <span className="text-slate-200 font-bold">{issCoords.lng}° E/W</span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded border border-slate-900">
              <span className="text-slate-500 block">ALTITUDE</span>
              <span className="text-cyan-400 font-bold">{issCoords.alt} KM</span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded border border-slate-900">
              <span className="text-slate-500 block">VELOCITY</span>
              <span className="text-cyan-400 font-bold">{issCoords.speed} KM/H</span>
            </div>
          </div>
        </div>

      </div>

      {/* Meteor shower list */}
      <div className="border-t border-slate-900 pt-8 space-y-4">
        <h3 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">METEOR SHOWER CALENDAR</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border border-slate-900 bg-slate-950/20 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-900 text-slate-400 text-[10px]">
                <th className="p-3">SHOWER NAME</th>
                <th className="p-3">PEAK DATE</th>
                <th className="p-3">ZENITH HOURLY RATE</th>
                <th className="p-3">ENTRY VELOCITY</th>
                <th className="p-3">OBSERVATION METRIC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {meteorCalendar.map((row) => (
                <tr key={row.name} className="hover:bg-slate-900/20 transition-colors">
                  <td className="p-3 font-bold text-slate-200">{row.name}</td>
                  <td className="p-3">{row.peaks}</td>
                  <td className="p-3 text-cyan-400">{row.rhr}</td>
                  <td className="p-3">{row.speed}</td>
                  <td className="p-3">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${row.quality === 'Spectacular' || row.quality === 'Excellent' ? 'bg-green-500/10 text-green-400' : 'bg-slate-900 text-slate-500'}`}>
                      {row.quality}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
