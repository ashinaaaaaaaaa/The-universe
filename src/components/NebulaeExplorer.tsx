import React, { useState } from 'react';
import { Sparkles, Eye, Navigation, Layers, Info, Filter, Thermometer, ShieldAlert } from 'lucide-react';

interface NebulaData {
  id: string;
  name: string;
  catalog: string;
  type: string;
  distance: string;
  constellation: string;
  coordinates: { ra: string; dec: string };
  magnitude: string;
  discoverer: string;
  yearDiscovered: string;
  image: string;
  description: string;
  deepSkySpecs: {
    gasComposition: { element: string; percentage: number; color: string }[];
    temperature: string;
    velocity: string;
    stellarNurseryDensity: string;
  };
}

const NEBULAE_DATA: NebulaData[] = [
  {
    id: 'pillars',
    name: 'Pillars of Creation',
    catalog: 'M16 / NGC 6611 (Part of Eagle Nebula)',
    type: 'Emission Nebula & Dark Nebula',
    distance: '6,500 Light-Years',
    constellation: 'Serpens',
    coordinates: { ra: '18h 18m 48s', dec: '-13° 49′ 0″' },
    magnitude: '6.0',
    discoverer: 'Jean-Philippe de Cheseaux',
    yearDiscovered: '1745',
    image: 'https://images.unsplash.com/photo-1610296669228-602fa827fc1f?auto=format&fit=crop&w=1200&q=80',
    description: 'A breathtaking region of active star formation. The columns are composed of cool molecular hydrogen and dust, which are being eroded by photoevaporation from the intense ultraviolet light of nearby newly hatched, hot stars. The tallest pillar is about 4 light-years long.',
    deepSkySpecs: {
      gasComposition: [
        { element: 'Ionized Hydrogen (H-α)', percentage: 74, color: '#ef4444' },
        { element: 'Singlying Ionized Sulfur (S-II)', percentage: 18, color: '#f59e0b' },
        { element: 'Doubly Ionized Oxygen (O-III)', percentage: 8, color: '#06b6d4' }
      ],
      temperature: '-185°C (15 Kelvin) Core',
      velocity: '30 km/s (Shockwave boundary)',
      stellarNurseryDensity: 'Extreme (High EGGs - Evaporating Gaseous Globules)'
    }
  },
  {
    id: 'carina',
    name: 'Carina Nebula (Cosmic Cliffs)',
    catalog: 'NGC 3372',
    type: 'Emission Nebula',
    distance: '8,500 Light-Years',
    constellation: 'Carina',
    coordinates: { ra: '10h 43m 48s', dec: '-59° 52′ 0″' },
    magnitude: '3.0',
    discoverer: 'Abbé Nicolas-Louis de Lacaille',
    yearDiscovered: '1751',
    image: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1200&q=80',
    description: 'One of the largest diffused emission nebulae in our skies, housing several of the hottest and most massive stars known in the Milky Way, including the unstable star system Eta Carinae. This nursery features towering towers of dust and columns of ionized gases.',
    deepSkySpecs: {
      gasComposition: [
        { element: 'Hydrogen-Alpha', percentage: 82, color: '#ef4444' },
        { element: 'Oxygen-III', percentage: 11, color: '#06b6d4' },
        { element: 'Nitrogen-II', percentage: 7, color: '#3b82f6' }
      ],
      temperature: '-160°C (30 Kelvin)',
      velocity: '45 km/s (Stellar wind shells)',
      stellarNurseryDensity: 'Hyperdense (Massive O-type Star Production)'
    }
  },
  {
    id: 'helix',
    name: 'Helix Nebula (Eye of God)',
    catalog: 'NGC 7293',
    type: 'Planetary Nebula',
    distance: '650 Light-Years',
    constellation: 'Aquarius',
    coordinates: { ra: '22h 29m 38s', dec: '-20° 50′ 13″' },
    magnitude: '7.6',
    discoverer: 'Karl Ludwig Harding',
    yearDiscovered: '1824',
    image: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80',
    description: 'A stellar remnant created at the end of a medium-mass star’s life cycle. The dying central star sheds its outer gaseous envelopes into space, which are excited by the remaining white dwarf’s ultraviolet radiation to glow like a celestial eye. It is one of the closest planetary nebulae to Earth.',
    deepSkySpecs: {
      gasComposition: [
        { element: 'Excited Hydrogen', percentage: 65, color: '#ef4444' },
        { element: 'High-Temperature Oxygen', percentage: 28, color: '#06b6d4' },
        { element: 'Helium Remnants', percentage: 7, color: '#f59e0b' }
      ],
      temperature: '120,000°C (Central White Dwarf surface)',
      velocity: '31 km/s (Expanding Ring Speed)',
      stellarNurseryDensity: 'Zero (Stellar graveyard remnants)'
    }
  },
  {
    id: 'orion',
    name: 'Great Orion Nebula',
    catalog: 'M42 / NGC 1976',
    type: 'Emission & Reflection Nebula',
    distance: '1,344 Light-Years',
    constellation: 'Orion',
    coordinates: { ra: '05h 35m 17s', dec: '-05° 23′ 28″' },
    magnitude: '4.0',
    discoverer: 'Nicolas-Claude Fabri de Peiresc',
    yearDiscovered: '1610',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80',
    description: 'Visible to the naked eye as the middle star in Orion’s sword, this massive stellar furnace is the closest region of massive star formation to Earth. It contains the Trapezium cluster, a group of four brilliant baby stars whose intense radiation shapes the surrounding gas dunes.',
    deepSkySpecs: {
      gasComposition: [
        { element: 'Ionized Hydrogen', percentage: 79, color: '#ef4444' },
        { element: 'Ionized Oxygen', percentage: 14, color: '#06b6d4' },
        { element: 'Carbon Monoxide Ice Dust', percentage: 7, color: '#3b82f6' }
      ],
      temperature: '10,000°C (Excited HII ionized boundaries)',
      velocity: '18 km/s (Internal expansion)',
      stellarNurseryDensity: 'Dense (Active Protoplanetary Disks - Proplyds)'
    }
  },
  {
    id: 'pleiades',
    name: 'Pleiades Cluster (Seven Sisters)',
    catalog: 'M45',
    type: 'Reflection Nebula & Open Cluster',
    distance: '444 Light-Years',
    constellation: 'Taurus',
    coordinates: { ra: '03h 47m 24s', dec: '+24° 07′ 0″' },
    magnitude: '1.6',
    discoverer: 'Known since antiquity (Homer, Hesiod)',
    yearDiscovered: 'Ancient Era',
    image: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?auto=format&fit=crop&w=1200&q=80',
    description: 'An open star cluster dominated by hot, blue, extremely luminous stars. The misty blue shroud surrounding the stars is a reflection nebula, caused by the cluster passing through a cold, dusty region of the interstellar medium, scattering the blue starlight like dust in a beam of light.',
    deepSkySpecs: {
      gasComposition: [
        { element: 'Scattering Carbonaceous Dust', percentage: 60, color: '#3b82f6' },
        { element: 'Cold Neutral Hydrogen (HI)', percentage: 35, color: '#64748b' },
        { element: 'Interstellar Silicates', percentage: 5, color: '#f59e0b' }
      ],
      temperature: '-220°C (50 Kelvin Dust bands)',
      velocity: '11 km/s (Interstellar cluster drift)',
      stellarNurseryDensity: 'Low (Star formation has ceased, mature cluster)'
    }
  }
];

export default function NebulaeExplorer() {
  const [selectedId, setSelectedId] = useState<string>('pillars');
  const [deepSkyOverlay, setDeepSkyOverlay] = useState<{ [key: string]: boolean }>({});

  const n = NEBULAE_DATA.find((x) => x.id === selectedId) || NEBULAE_DATA[0];

  const toggleDeepSky = (id: string) => {
    setDeepSkyOverlay((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Sparkles className="text-cyan-400" />
          NEBULAE & STAR CLUSTERS
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Explore interactive spectrographic data maps of majestic deep-space clouds and stellar nurseries.
        </p>
      </div>

      {/* Select buttons row */}
      <div className="flex flex-wrap gap-2.5 bg-slate-950/40 p-3 rounded-xl border border-slate-900/60 justify-center">
        {NEBULAE_DATA.map((neb) => {
          const isSelected = neb.id === selectedId;
          return (
            <button
              key={neb.id}
              onClick={() => setSelectedId(neb.id)}
              className={`
                px-3 py-1.5 rounded-lg font-mono text-[10px] tracking-wider transition border uppercase flex items-center gap-1.5
                ${isSelected
                  ? 'bg-cyan-500/15 border-cyan-500/20 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.12)]'
                  : 'bg-slate-900/10 border-transparent text-slate-400 hover:text-slate-100'
                }
              `}
            >
              <span className="w-2 h-2 rounded-full inline-block bg-cyan-400 animate-pulse" />
              {neb.name}
            </button>
          );
        })}
      </div>

      {/* Layout Grid: Left Image with Hover effect and spectral overlay, Right Details card */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Side: Cinematic Interactive Card */}
        <div className="lg:col-span-3 space-y-4">
          <div className="relative overflow-hidden rounded-xl border border-slate-900 bg-slate-950 flex flex-col group">
            
            {/* Header coordinates badge */}
            <div className="absolute top-3 left-3 bg-slate-950/90 border border-slate-800/80 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400 z-20 flex items-center gap-1">
              <Navigation className="h-3 w-3 text-cyan-400" />
              <span>RA: {n.coordinates.ra} / DEC: {n.coordinates.dec}</span>
            </div>

            {/* Toggle spectral HUD overlay badge */}
            <button
              onClick={() => toggleDeepSky(n.id)}
              className={`absolute top-3 right-3 border px-2.5 py-1 rounded text-[9px] font-mono transition-all z-20 flex items-center gap-1.5 ${
                deepSkyOverlay[n.id]
                  ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-extrabold shadow-[0_0_15px_#22d3ee]'
                  : 'bg-slate-950/90 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>{deepSkyOverlay[n.id] ? 'DEEP SKY HUD ON' : 'ENGAGE DEEP SKY'}</span>
            </button>

            {/* Image holder with scale-700 transition */}
            <div className="relative overflow-hidden w-full h-[320px] lg:h-[400px] bg-black">
              <img
                src={n.image}
                alt={n.name}
                className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
              />

              {/* Dynamic Deep Sky Gas Overlay (rendered on toggle) */}
              {deepSkyOverlay[n.id] && (
                <div className="absolute inset-0 bg-cyan-950/20 backdrop-blur-[1px] flex flex-col justify-between p-6 pointer-events-none z-10 animate-fade-in border-4 border-cyan-500/20">
                  {/* Scope target crosshair */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-dashed border-cyan-400/30 rounded-full flex items-center justify-center animate-spin-slow">
                    <div className="w-12 h-12 border border-cyan-400/50 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    </div>
                  </div>

                  {/* Horizontal grid scanner line */}
                  <div className="absolute inset-x-0 h-[1.5px] bg-cyan-400/40 shadow-[0_0_8px_#22d3ee] top-0 animate-bounce-slow"></div>

                  {/* Top sector alert status */}
                  <div className="font-mono text-[8px] text-cyan-400 flex justify-between">
                    <span>🔴 SPECTRUM: INFRARED GAIN SCANNER V.4</span>
                    <span className="animate-pulse">● FEED CAPTURE RESOLVED</span>
                  </div>

                  {/* Bottom sector status logs */}
                  <div className="font-mono text-[8px] text-slate-400 space-y-0.5 mt-auto">
                    <div className="text-cyan-400 font-bold uppercase">SPECTROMETRY RESOLUTION READOUT</div>
                    <div>NURSERY SHELL: {n.deepSkySpecs.stellarNurseryDensity}</div>
                    <div>GAS EXPANSION: {n.deepSkySpecs.velocity}</div>
                    <div>SURFACE TEMP: {n.deepSkySpecs.temperature}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Simple card footer */}
            <div className="bg-slate-950/80 border-t border-slate-900/60 p-3.5 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span className="uppercase font-semibold">MAGNITUDE RATIO: {n.magnitude}</span>
              <span className="text-cyan-400 uppercase tracking-wide">NGC CATALOG INDEXED</span>
            </div>

          </div>
        </div>

        {/* Right Side: Information Deck */}
        <div className="lg:col-span-2 space-y-4">
          {/* General Information card */}
          <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-cyan-400 uppercase tracking-widest block font-bold">{n.type}</span>
              <h3 className="text-base font-bold font-mono text-slate-100 uppercase tracking-wide leading-none">{n.name}</h3>
              <span className="font-mono text-[10px] text-slate-500 block uppercase font-medium">{n.catalog}</span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {n.description}
            </p>
          </div>

          {/* Deep Sky Data overlay specs metrics card */}
          <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
            <h4 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-900 pb-2">
              <Filter className="h-4 w-4 text-cyan-400" />
              DEEP SKY SPECTROGRAPHY
            </h4>

            {/* Gas Distribution meters */}
            <div className="space-y-3 font-mono text-[10px]">
              <span className="text-slate-500 uppercase tracking-wider block font-semibold">ELEMENTAL GAS COMPOSITION:</span>
              <div className="space-y-2">
                {n.deepSkySpecs.gasComposition.map((gas) => (
                  <div key={gas.element} className="space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>{gas.element}</span>
                      <span className="font-bold text-slate-200">{gas.percentage}%</span>
                    </div>
                    {/* Meter bar */}
                    <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${gas.percentage}%`, backgroundColor: gas.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Physics Diagnostics */}
            <div className="space-y-2 font-mono text-[10px] border-t border-slate-900 pt-3.5 text-slate-400">
              <div className="flex justify-between">
                <span>COSMIC WIND VELOCITY:</span>
                <span className="text-slate-200 font-semibold">{n.deepSkySpecs.velocity}</span>
              </div>
              <div className="flex justify-between">
                <span>MEAN CLOUD TEMPERATURE:</span>
                <span className="text-cyan-400 font-semibold">{n.deepSkySpecs.temperature}</span>
              </div>
              <div className="flex justify-between animate-pulse">
                <span>STELLAR NURSERY CAPACITY:</span>
                <span className="text-amber-500 font-bold uppercase">{n.deepSkySpecs.stellarNurseryDensity}</span>
              </div>
            </div>
          </div>

          {/* Discovery records card */}
          <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl font-mono text-[10px] text-slate-400 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-slate-600" />
              <span className="text-slate-500">DISCOVERED BY:</span>
              <span className="text-slate-300 font-semibold">{n.discoverer}</span>
            </div>
            <span className="text-cyan-400 bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 rounded font-bold">{n.yearDiscovered}</span>
          </div>

        </div>
      </div>
    </div>
  );
}
