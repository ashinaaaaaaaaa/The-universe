import React, { useState } from 'react';
import { planetsData } from '../data';
import { PlanetData } from '../types';
import Planet3DViewer from './Planet3DViewer';
import { 
  Globe, 
  Layers, 
  Wind, 
  History, 
  Milestone, 
  Compass, 
  Scale, 
  ChevronRight,
  Sparkles,
  Bookmark,
  Printer
} from 'lucide-react';

export default function CelestialBodies() {
  const [selectedId, setSelectedId] = useState<string>('earth');
  const [activeProfileTab, setActiveProfileTab] = useState<'overview' | 'geology' | 'exploration' | 'moons'>('overview');

  const p = planetsData.find(x => x.id === selectedId) || planetsData[3];

  // Earth comparison parameters helper
  const getComparisonMetric = (planet: PlanetData, metric: string) => {
    if (planet.id === 'earth') return '100% (Baseline)';
    if (metric === 'size') {
      if (planet.id === 'sun') return '109 times larger than Earth';
      if (planet.id === 'moon') return '27% of Earth’s size';
      if (planet.id === 'mercury') return '38% of Earth’s size';
      if (planet.id === 'venus') return '95% of Earth’s size';
      if (planet.id === 'mars') return '53% of Earth’s size';
      if (planet.id === 'jupiter') return '11 times larger than Earth';
      if (planet.id === 'saturn') return '9.5 times larger than Earth';
      if (planet.id === 'uranus') return '4 times larger than Earth';
      if (planet.id === 'neptune') return '3.8 times larger than Earth';
    }
    if (metric === 'gravity') {
      if (planet.id === 'sun') return '28x more intense than Earth';
      if (planet.id === 'moon') return '16.6% of Earth’s gravity';
      if (planet.id === 'mercury') return '38% of Earth’s gravity';
      if (planet.id === 'venus') return '90% of Earth’s gravity';
      if (planet.id === 'mars') return '38% of Earth’s gravity';
      if (planet.id === 'jupiter') return '2.5 times more intense than Earth';
      if (planet.id === 'saturn') return '1.06 times Earth’s gravity';
      if (planet.id === 'uranus') return '89% of Earth’s gravity';
      if (planet.id === 'neptune') return '1.14 times Earth’s gravity';
    }
    return 'Calibrated';
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <Globe className="text-cyan-400" />
            CELESTIAL PROFILE DECK
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Browse comprehensive scientific briefs on individual planets, stars, and natural satellites.
          </p>
        </div>
        
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-3.5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold rounded-lg transition shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          title="Print official study sheet or export as PDF"
        >
          <Printer className="h-4 w-4" />
          PRINT ASTRONOMY FACT SHEET
        </button>
      </div>

      {/* Selector Row */}
      <div className="flex flex-wrap gap-2.5 bg-slate-950/40 p-3 rounded-xl border border-slate-900/60 justify-center">
        {planetsData.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              onClick={() => {
                setSelectedId(item.id);
                setActiveProfileTab('overview'); // reset
              }}
              className={`
                px-3 py-1.5 rounded-lg font-mono text-[10px] tracking-wider transition border uppercase flex items-center gap-1.5
                ${isSelected 
                  ? 'bg-cyan-500/15 border-cyan-500/20 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.12)]' 
                  : 'bg-slate-900/10 border-transparent text-slate-400 hover:text-slate-100'
                }
              `}
            >
              <span 
                className="w-2.5 h-2.5 rounded-full inline-block border border-slate-950" 
                style={{ backgroundColor: item.color }} 
              />
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Layout Split: Left planet preview card, right tabs card */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Planet visual overview card */}
        <div className="lg:col-span-2 bg-slate-950/40 border border-slate-900 p-5 rounded-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Interactive 3D Planet rotating sphere with drag & lighting controls */}
            <Planet3DViewer planet={p} />

            <div className="text-center font-mono">
              <h3 className="text-base font-bold text-slate-100 uppercase tracking-widest">{p.name}</h3>
              <span className="text-[10px] text-cyan-400 uppercase tracking-wider">{p.type}</span>
            </div>

            <p className="text-[11px] text-slate-400 font-sans leading-relaxed text-center">
              "{p.overview}"
            </p>
          </div>

          {/* Quick earth contrast box */}
          <div className="bg-slate-900/60 p-3.5 rounded-lg border border-slate-900/50 space-y-2.5 font-mono text-[10px]">
            <span className="text-slate-500 block uppercase tracking-widest">EARTH SIMILARITY INDICATORS</span>
            <div className="flex justify-between border-b border-slate-950 pb-1">
              <span className="text-slate-500">RADIUS RATIO:</span>
              <span className="text-slate-300 font-bold">{getComparisonMetric(p, 'size')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">GRAVITY FORCE:</span>
              <span className="text-cyan-400 font-bold">{getComparisonMetric(p, 'gravity')}</span>
            </div>
          </div>
        </div>

        {/* Detailed profiles block */}
        <div className="lg:col-span-3 bg-slate-950/40 border border-slate-900 p-6 rounded-xl flex flex-col justify-between min-h-[460px]">
          
          <div className="space-y-6">
            {/* Profile Tab header */}
            <div className="flex gap-2.5 border-b border-slate-900/60 pb-3">
              {[
                { id: 'overview', label: 'Brief & Origin', icon: History },
                { id: 'geology', label: 'Atmosphere & Core', icon: Layers },
                { id: 'moons', label: 'Satellites', icon: Bookmark },
                { id: 'exploration', label: 'Space Missions', icon: Compass },
              ].map(subTab => {
                const Icon = subTab.icon;
                const isActive = activeProfileTab === subTab.id;
                return (
                  <button
                    key={subTab.id}
                    onClick={() => setActiveProfileTab(subTab.id as any)}
                    className={`
                      flex items-center gap-1.5 pb-1 font-mono text-xs border-b-2 transition
                      ${isActive 
                        ? 'text-cyan-400 border-cyan-400 font-bold' 
                        : 'text-slate-500 border-transparent hover:text-slate-300'
                      }
                    `}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {subTab.label}
                  </button>
                );
              })}
            </div>

            {/* Profile tab 1: overview & origins */}
            {activeProfileTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                <div className="space-y-3.5">
                  <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <History className="h-4 w-4" />
                    Historical Discoveries
                  </h4>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {p.history}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Milestone className="h-4 w-4" />
                    Accretion & Formation
                  </h4>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {p.formation}
                  </p>
                </div>
              </div>
            )}

            {/* Profile tab 2: geology */}
            {activeProfileTab === 'geology' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                
                {/* Core description */}
                <div className="bg-slate-900/30 p-4 border border-slate-900 rounded-xl space-y-2">
                  <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase tracking-wider">CORE COMPOSITION</span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {p.core}
                  </p>
                </div>

                {/* Surface description */}
                <div className="bg-slate-900/30 p-4 border border-slate-900 rounded-xl space-y-2">
                  <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase tracking-wider">GEOLOGICAL SURFACE</span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {p.surface}
                  </p>
                </div>

                {/* Atmosphere description */}
                <div className="bg-slate-900/30 p-4 border border-slate-900 rounded-xl space-y-2">
                  <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase tracking-wider">ATMOSPHERE & WEATHER</span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {p.atmosphere} {p.weather}
                  </p>
                </div>

              </div>
            )}

            {/* Profile tab 3: moons */}
            {activeProfileTab === 'moons' && (
              <div className="space-y-4 animate-fade-in">
                {p.moons.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {p.moons.map(moon => (
                      <div key={moon.name} className="bg-slate-900/30 p-4 border border-slate-900 rounded-xl space-y-1">
                        <span className="font-mono text-xs font-bold text-slate-100 flex items-center gap-1">
                          <Bookmark className="h-3 w-3 text-cyan-400" />
                          {moon.name}
                        </span>
                        <p className="text-xs text-slate-300 font-sans leading-relaxed">
                          {moon.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 font-mono text-xs text-slate-500">
                    This celestial body has no permanent natural satellites.
                  </div>
                )}
              </div>
            )}

            {/* Profile tab 4: exploration */}
            {activeProfileTab === 'exploration' && (
              <div className="space-y-4 animate-fade-in">
                <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">NOTABLE EXPLORATION MISSIONS</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {p.missions.map((mission, idx) => (
                    <div key={mission} className="bg-slate-900/30 p-3.5 border border-slate-900 rounded-lg flex items-start gap-3">
                      <div className="font-mono text-cyan-400 font-extrabold text-sm">0{idx+1}</div>
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-bold text-slate-200">{mission}</span>
                        <p className="text-[11px] text-slate-500 font-mono">Durable telemetry spacecraft records complete.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick facts loop footer */}
          <div className="mt-8 border-t border-slate-900 pt-5 space-y-3 font-mono text-[11px] text-slate-500">
            <span className="uppercase tracking-widest block font-bold">ASTRONOMICAL RECORD MEMORANDUM</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {p.facts.map((fact, idx) => (
                <div key={idx} className="bg-slate-900/40 p-2.5 border border-slate-900 rounded flex gap-2">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span className="text-[10px] text-slate-400 leading-normal font-sans italic">"{fact}"</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* PRINT-ONLY CSS OVERRIDES & CONTAINER */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* Hide all screen elements */
          body * {
            visibility: hidden !important;
          }
          /* Show only the print container and its descendants */
          .print-only-container, .print-only-container * {
            visibility: visible !important;
          }
          .print-only-container {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 2rem !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: 3px double #0f172a !important;
          }
          /* Page break controls */
          .break-inside-avoid {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }
      ` }} />

      {/* GORGEOUS PRINT-ONLY EDUCATIONAL FACT SHEET */}
      <div className="hidden print:block print-only-container text-slate-950 bg-white p-10 font-serif max-w-[800px] mx-auto leading-relaxed">
        {/* Header banner */}
        <div className="border-b-4 border-slate-900 pb-4 mb-6 text-center font-mono">
          <div className="text-xs font-black tracking-[0.25em] text-slate-700 uppercase">
            ★ COSMIC STUDY FACT SHEET SERIES ★
          </div>
          <div className="text-[10px] text-slate-500 tracking-wider uppercase mt-1">
            National Off-World Kinematics Agency (NOKA) • Educational Services Division
          </div>
        </div>

        {/* Main Title & Classification */}
        <div className="flex justify-between items-end border-b-2 border-slate-900 pb-3 mb-6">
          <div>
            <h1 className="text-3xl font-black uppercase font-serif tracking-wide text-slate-900">
              {p.name}
            </h1>
            <p className="text-xs font-mono text-cyan-800 uppercase font-bold tracking-wider mt-0.5">
              Classification: {p.type}
            </p>
          </div>
          <div className="text-right font-mono text-[9px] text-slate-500">
            <div>BULLETIN ID: NOKA-FS-{p.id.toUpperCase()}-2026</div>
            <div>COMPILED: July 2026 • Verified Study</div>
          </div>
        </div>

        {/* Section I: Celestial Metrics Specification */}
        <div className="mb-6 break-inside-avoid">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2.5 border-b border-slate-300 pb-1">
            I. CELESTIAL METRICS SPECIFICATION
          </h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 font-mono text-[11px] bg-slate-50 p-3.5 rounded border border-slate-200">
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">MEAN DIAMETER:</span>
              <span className="font-bold text-slate-900">{p.size.diameter || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">MEAN RADIUS:</span>
              <span className="font-bold text-slate-900">{p.size.radius || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">TOTAL MASS:</span>
              <span className="font-bold text-slate-900">{p.size.mass || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">SURFACE GRAVITY:</span>
              <span className="font-bold text-slate-900">{p.size.gravity || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">MEAN TEMPERATURE:</span>
              <span className="font-bold text-slate-900">{p.size.temperature || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1">
              <span className="text-slate-500">ORBITAL PERIOD:</span>
              <span className="font-bold text-slate-900">{p.orbitRotation.orbitPeriod || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 pb-1 col-span-2">
              <span className="text-slate-500">ROTATIONAL PERIOD:</span>
              <span className="font-bold text-slate-900">{p.orbitRotation.rotationPeriod || "N/A"}</span>
            </div>
            <div className="flex justify-between col-span-2 pt-1 font-mono text-[10px]">
              <span className="text-slate-500">MAGNETOSPHERE PROFILE:</span>
              <span className="font-bold text-slate-900 text-right ml-4">{p.orbitRotation.magneticField || "N/A"}</span>
            </div>
          </div>
        </div>

        {/* Section II: Primary Synopsis */}
        <div className="mb-6">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 border-b border-slate-300 pb-1">
            II. PRIMARY SCIENTIFIC SYNOPSIS
          </h3>
          <p className="text-xs text-slate-800 leading-relaxed italic mb-3 bg-slate-50/50 p-2.5 border-l-2 border-slate-400">
            "{p.overview}"
          </p>
          <div className="space-y-3">
            <div>
              <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">FORMATION & EVOLUTIONARY ORIGINS</span>
              <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.formation}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">HISTORICAL OBSERVATION & DIARIES</span>
              <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.history}</p>
            </div>
          </div>
        </div>

        {/* Section III: Geological & Atmospheric Composition */}
        <div className="mb-6">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 border-b border-slate-300 pb-1">
            III. GEOLOGICAL & ATMOSPHERIC COMPOSITION
          </h3>
          <div className="space-y-3">
            <div>
              <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">INTERNAL STRUCTURE & CORE COMPOSITION</span>
              <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.core}</p>
            </div>
            {p.structure && (
              <div>
                <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">STRUCTURAL LAYERS</span>
                <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.structure}</p>
              </div>
            )}
            <div>
              <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">SURFACE FEATURES & LANDFORMS</span>
              <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.surface}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold text-slate-900 uppercase block tracking-wider">ATMOSPHERIC PROFILE & METEOROLOGICAL ACTIVITY</span>
              <p className="text-xs text-slate-700 leading-relaxed mt-0.5">{p.atmosphere} {p.weather}</p>
            </div>
          </div>
        </div>

        {/* Section IV: Satellites & Moons */}
        <div className="mb-6 break-inside-avoid">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 border-b border-slate-300 pb-1">
            IV. NATURAL SATELLITE SYSTEM
          </h3>
          {p.moons && p.moons.length > 0 ? (
            <table className="w-full text-left border-collapse text-xs mt-1.5">
              <thead>
                <tr className="border-b border-slate-400 font-mono text-[9px] text-slate-500 uppercase">
                  <th className="py-1 w-1/4">SATELLITE</th>
                  <th className="py-1">ORBITAL CHARACTERISTICS & SCIENTIFIC BRIEF</th>
                </tr>
              </thead>
              <tbody>
                {p.moons.map((moon) => (
                  <tr key={moon.name} className="border-b border-slate-100">
                    <td className="py-1.5 font-bold font-mono text-slate-900">{moon.name}</td>
                    <td className="py-1.5 text-slate-700 leading-relaxed">{moon.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-slate-500 italic">
              No permanent natural satellites have been identified in orbit around this celestial body.
            </p>
          )}
        </div>

        {/* Section V: Space Missions */}
        <div className="mb-6 break-inside-avoid">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 border-b border-slate-300 pb-1">
            V. HISTORICAL SPACE MISSION LOGS
          </h3>
          {p.missions && p.missions.length > 0 ? (
            <div className="grid grid-cols-2 gap-3.5 mt-1.5">
              {p.missions.map((mission, idx) => (
                <div key={mission} className="bg-slate-50 p-2 rounded border border-slate-150 font-mono text-[10px]">
                  <span className="text-slate-500 font-extrabold mr-1">[0{idx + 1}]</span>
                  <span className="text-slate-900 font-bold uppercase">{mission}</span>
                  <div className="text-[8px] text-slate-400 mt-0.5">TELEMETRY ARCHIVES CONFIRMED</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">
              No space exploration vessels have conducted dedicated telemetry flights to this celestial body.
            </p>
          )}
        </div>

        {/* Section VI: Empirical Observations */}
        <div className="mb-8 break-inside-avoid">
          <h3 className="font-mono text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2 border-b border-slate-300 pb-1">
            VI. TECHNICAL STUDY MEMORANDA
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
            {p.facts.map((fact, idx) => (
              <li key={idx} className="leading-relaxed">
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer sign off */}
        <div className="border-t-2 border-slate-900 pt-3 flex justify-between items-center text-[8px] font-mono text-slate-400 uppercase tracking-wider">
          <span>Official Academic Report • Public Knowledge Release</span>
          <span>NOKA ARCHIVAL DIVISION DIVISIONAL LOGS</span>
        </div>
      </div>
    </div>
  );
}
