import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Filter, 
  Compass, 
  Info, 
  Telescope, 
  MapPin, 
  Sun,
  ArrowUpDown,
  TrendingUp,
  Volume2,
  VolumeX
} from 'lucide-react';
import { sound } from '../utils/sound';
import { motion, AnimatePresence } from 'motion/react';

interface StarSystem {
  name: string;
  alternateName?: string;
  distanceLY: number; // Light-years
  distancePC: number; // Parsecs
  spectralClass: string;
  constellation: string;
  massSun: number;
  radiusSun: number;
  luminositySun: number;
  rightAscension: string;
  declination: string;
  moonsOrPlanetsCount: number;
  planetsDescription: string;
  notableFeatures: string;
  colorHex: string;
  radialVelocity: string; // km/s
}

const CLOSEST_STARS: StarSystem[] = [
  {
    name: "Proxima Centauri",
    alternateName: "Alpha Centauri C",
    distanceLY: 4.2465,
    distancePC: 1.3019,
    spectralClass: "M5.5Ve (Red Dwarf)",
    constellation: "Centaurus",
    massSun: 0.122,
    radiusSun: 0.154,
    luminositySun: 0.0017,
    rightAscension: "14h 29m 43s",
    declination: "-62° 40′ 46″",
    moonsOrPlanetsCount: 3,
    planetsDescription: "Three exoplanets (Proxima b, c, d), with Proxima b residing in the habitable zone.",
    notableFeatures: "Active flare star; our solar system's closest stellar neighbor.",
    colorHex: "#ef4444", // Red
    radialVelocity: "-22.4 km/s (Approaching)"
  },
  {
    name: "Alpha Centauri A & B",
    alternateName: "Rigil Kentaurus / Toliman",
    distanceLY: 4.37,
    distancePC: 1.34,
    spectralClass: "G2V / K1V (Binary System)",
    constellation: "Centaurus",
    massSun: 2.01, // Combined
    radiusSun: 1.22, // Primary
    luminositySun: 1.519, // A: 1.519, B: 0.50
    rightAscension: "14h 39m 36s",
    declination: "-60° 50′ 02″",
    moonsOrPlanetsCount: 1,
    planetsDescription: "Candidate exoplanet in habitable zone of Alpha Centauri A under evaluation.",
    notableFeatures: "A is a yellow dwarf resembling our Sun; B is a slightly cooler orange dwarf.",
    colorHex: "#facc15", // Yellow-orange
    radialVelocity: "-22.7 km/s (Approaching)"
  },
  {
    name: "Barnard's Star",
    alternateName: "V2500 Ophiuchi",
    distanceLY: 5.963,
    distancePC: 1.828,
    spectralClass: "M4.0V (Red Dwarf)",
    constellation: "Ophiuchus",
    massSun: 0.144,
    radiusSun: 0.196,
    luminositySun: 0.0035,
    rightAscension: "17h 57m 48s",
    declination: "+04° 41′ 36″",
    moonsOrPlanetsCount: 1,
    planetsDescription: "Barnard's Star b (candidate planet detected via radial velocity).",
    notableFeatures: "Highest proper motion of any known star relative to the Sun (10.3 arcsec/year).",
    colorHex: "#f87171", // Soft red
    radialVelocity: "-110.6 km/s (Rapid Approach)"
  },
  {
    name: "Luhman 16",
    alternateName: "WISE 1049-5319",
    distanceLY: 6.502,
    distancePC: 1.994,
    spectralClass: "L7.5 / T0.5 (Brown Dwarfs)",
    constellation: "Vela",
    massSun: 0.06, // Substellar objects
    radiusSun: 0.08,
    luminositySun: 0.00001,
    rightAscension: "10h 49m 15s",
    declination: "-53° 19′ 06″",
    moonsOrPlanetsCount: 0,
    planetsDescription: "No stable companions resolved; atmosphere shows severe patch cloud structures.",
    notableFeatures: "A binary pair of brown dwarfs (failed stars) with highly turbulent atmospheres.",
    colorHex: "#7c2d12", // Brown/deep brick red
    radialVelocity: "+19.0 km/s (Receding)"
  },
  {
    name: "WISE 0855−0714",
    alternateName: "W0855",
    distanceLY: 7.27,
    distancePC: 2.23,
    spectralClass: "Y2 (Ultra-cool Brown Dwarf)",
    constellation: "Hydra",
    massSun: 0.005, // 3-10 Jupiter masses
    radiusSun: 0.10,
    luminositySun: 0.0000001,
    rightAscension: "08h 55m 10s",
    declination: "-07° 14′ 42″",
    moonsOrPlanetsCount: 0,
    planetsDescription: "None cataloged. Object borders on boundary between gas giant and brown dwarf.",
    notableFeatures: "Coldest known star/brown dwarf outside our solar system (approx. -13°C to -48°C); features water vapor clouds.",
    colorHex: "#1e1b4b", // Ultra-dark cool blue/purple
    radialVelocity: "+5.1 km/s"
  },
  {
    name: "Wolf 359",
    alternateName: "CN Leonis",
    distanceLY: 7.856,
    distancePC: 2.409,
    spectralClass: "M6.0V (Red Dwarf)",
    constellation: "Leo",
    massSun: 0.09,
    radiusSun: 0.16,
    luminositySun: 0.0014,
    rightAscension: "10h 56m 29s",
    declination: "+07° 00′ 53″",
    moonsOrPlanetsCount: 2,
    planetsDescription: "Two confirmed planets (Wolf 359 b and c); Wolf 359 c is close to habitable boundary.",
    notableFeatures: "Extreme flare star; highly active magnetic cycles sending radio & X-ray bursts.",
    colorHex: "#f87171",
    radialVelocity: "+19.3 km/s"
  },
  {
    name: "Lalande 21185",
    alternateName: "HD 95735",
    distanceLY: 8.31,
    distancePC: 2.55,
    spectralClass: "M2.0V (Red Dwarf)",
    constellation: "Ursa Major",
    massSun: 0.46,
    radiusSun: 0.393,
    luminositySun: 0.025,
    rightAscension: "11h 03m 20s",
    declination: "+35° 58′ 11″",
    moonsOrPlanetsCount: 2,
    planetsDescription: "Two confirmed planets (Lalande 21185 b & c); d candidate is being analyzed.",
    notableFeatures: "One of the most massive red dwarfs; exceptionally stable magnetic profile.",
    colorHex: "#fca5a5", // Lighter red
    radialVelocity: "-85.0 km/s (Approaching)"
  },
  {
    name: "Sirius A & B",
    alternateName: "The Dog Star / Alpha Canis Majoris",
    distanceLY: 8.611,
    distancePC: 2.64,
    spectralClass: "A1V / DA2 (Main Sequence / White Dwarf)",
    constellation: "Canis Major",
    massSun: 3.03, // Combined
    radiusSun: 1.711, // Sirius A
    luminositySun: 25.4, // Sirius A is extremely luminous!
    rightAscension: "06h 45m 08s",
    declination: "-16° 42′ 58″",
    moonsOrPlanetsCount: 0,
    planetsDescription: "Highly intense radiation fields render planetary stable orbits unlikely.",
    notableFeatures: "Brightest star in the Earth's night sky; binary companion is a highly dense degenerate white dwarf.",
    colorHex: "#e0f2fe", // Brilliant ice blue/white
    radialVelocity: "-5.5 km/s"
  },
  {
    name: "Luyten 726-8 A & B",
    alternateName: "UV Ceti / BL Ceti",
    distanceLY: 8.73,
    distancePC: 2.68,
    spectralClass: "M5.5V / M6.0V (Binary Red Dwarfs)",
    constellation: "Cetus",
    massSun: 0.20,
    radiusSun: 0.28,
    luminositySun: 0.00006,
    rightAscension: "01h 39m 01s",
    declination: "-17° 57′ 01″",
    moonsOrPlanetsCount: 0,
    planetsDescription: "No companions detected; dynamic orbits of binary pair make planetary accretion unstable.",
    notableFeatures: "UV Ceti is the prototypical highly volatile 'flare star' which can brighten by 5 magnitudes in seconds.",
    colorHex: "#f87171",
    radialVelocity: "+29.0 km/s"
  },
  {
    name: "Ross 154",
    alternateName: "V1216 Sagittarii",
    distanceLY: 9.69,
    distancePC: 2.97,
    spectralClass: "M3.5V (Red Dwarf)",
    constellation: "Sagittarius",
    massSun: 0.17,
    radiusSun: 0.24,
    luminositySun: 0.0038,
    rightAscension: "18h 49m 49s",
    declination: "-23° 50′ 10″",
    moonsOrPlanetsCount: 0,
    planetsDescription: "No planets discovered yet, subject to extensive habitable zone search programs.",
    notableFeatures: "Young flare star; capable of massive X-ray flare surges; rotates once every 20 days.",
    colorHex: "#ef4444",
    radialVelocity: "-4.0 km/s"
  }
];

export default function StarCatalog() {
  const [search, setSearch] = useState('');
  const [spectralFilter, setSpectralFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'distance' | 'luminosity' | 'mass'>('distance');
  const [selectedStar, setSelectedStar] = useState<StarSystem | null>(CLOSEST_STARS[0]);
  const [soundEnabled, setSoundEnabled] = useState(sound.isSoundEnabled());

  const handleToggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    sound.toggleSound(newState);
    sound.playClick();
  };

  const filteredStars = CLOSEST_STARS.filter(star => {
    const matchesSearch = star.name.toLowerCase().includes(search.toLowerCase()) || 
                          (star.alternateName && star.alternateName.toLowerCase().includes(search.toLowerCase())) ||
                          star.constellation.toLowerCase().includes(search.toLowerCase());
    
    if (spectralFilter === 'All') return matchesSearch;
    if (spectralFilter === 'M') return matchesSearch && star.spectralClass.includes('M');
    if (spectralFilter === 'Binary') return matchesSearch && star.spectralClass.includes('Binary');
    if (spectralFilter === 'Brown Dwarf') return matchesSearch && (star.spectralClass.includes('Brown') || star.spectralClass.includes('L') || star.spectralClass.includes('Y'));
    if (spectralFilter === 'A/G') return matchesSearch && (star.spectralClass.includes('A1') || star.spectralClass.includes('G2'));
    return matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'distance') return a.distanceLY - b.distanceLY;
    if (sortBy === 'luminosity') return b.luminositySun - a.luminositySun;
    if (sortBy === 'mass') return b.massSun - a.massSun;
    return 0;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <Sparkles className="text-cyan-400 animate-pulse" />
            NEARBY STELLAR NEIGHBORHOOD
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Astronomical logs & mapping of the 10 closest star systems surrounding our Solar System (Sol).
          </p>
        </div>

        {/* Toggle Sound Control */}
        <button 
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 border border-slate-800 hover:border-slate-700 rounded-lg text-[10px] font-mono text-slate-400 hover:text-slate-200 transition"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span>SOUND EFFECTS ACTIVE</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-slate-600" />
              <span>MUTED</span>
            </>
          )}
        </button>
      </div>

      {/* Grid Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stellar Mapping & Filters Left Side (Col span 2) */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-slate-950/60 p-4 border border-slate-900 rounded-xl flex flex-col md:flex-row gap-3 items-center justify-between shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            
            {/* Search */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search systems, constellations..."
                onFocus={() => sound.playHover()}
                className="w-full pl-9 pr-3 py-2 bg-slate-900/60 border border-slate-800 rounded-lg font-mono text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase mr-1 flex items-center gap-1">
                <Filter className="h-3 w-3" /> Filter:
              </span>
              {['All', 'M', 'A/G', 'Brown Dwarf', 'Binary'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    sound.playClick();
                    setSpectralFilter(cat);
                  }}
                  className={`px-2 py-1 rounded font-mono text-[9px] uppercase transition ${
                    spectralFilter === cat 
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold' 
                      : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Toggle */}
            <div className="flex items-center gap-1.5 w-full md:w-auto justify-end border-t md:border-t-0 border-slate-900 pt-2 md:pt-0">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase mr-1">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  sound.playClick();
                  setSortBy(e.target.value as any);
                }}
                className="bg-slate-950 border border-slate-800 rounded px-2 py-1 font-mono text-[10px] text-slate-300 focus:outline-none"
              >
                <option value="distance">Distance (LY)</option>
                <option value="luminosity">Luminosity</option>
                <option value="mass">Stellar Mass</option>
              </select>
            </div>

          </div>

          {/* Star System Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredStars.map((star, idx) => {
                const isSelected = selectedStar?.name === star.name;
                return (
                  <motion.div
                    layout
                    key={star.name}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => {
                      sound.playClick();
                      setSelectedStar(star);
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className={`p-4 rounded-xl border cursor-pointer relative overflow-hidden transition-all duration-300 flex flex-col justify-between h-[160px] group ${
                      isSelected 
                        ? 'bg-slate-950/80 border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
                        : 'bg-slate-950/30 border-slate-900 hover:border-slate-800 hover:bg-slate-950/50'
                    }`}
                  >
                    {/* Glowing Star Specimen Icon */}
                    <div 
                      className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 blur-xl transition-all duration-500"
                      style={{ backgroundColor: star.colorHex }}
                    />

                    <div>
                      {/* Name & Constellation */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <h4 className="font-mono text-sm font-bold text-slate-200 group-hover:text-cyan-300 transition-colors uppercase">
                            {star.name}
                          </h4>
                          {star.alternateName && (
                            <span className="text-[10px] font-mono text-slate-500 block leading-tight">{star.alternateName}</span>
                          )}
                        </div>
                        <span className="text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400 uppercase tracking-widest flex items-center gap-1">
                          <MapPin className="h-2.5 w-2.5 text-cyan-500" />
                          {star.constellation}
                        </span>
                      </div>

                      {/* Spectral Indicator */}
                      <div className="mt-3 flex items-center gap-2">
                        <span 
                          className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentcolor]"
                          style={{ backgroundColor: star.colorHex, color: star.colorHex }}
                        />
                        <span className="font-mono text-[10px] text-slate-400">
                          Class: <strong className="text-slate-200">{star.spectralClass}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Footer Metrics */}
                    <div className="grid grid-cols-2 gap-2 border-t border-slate-900/60 pt-3 mt-3 font-mono text-[10px]">
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">DISTANCE</span>
                        <span className="text-cyan-400 font-bold">{star.distanceLY.toFixed(3)} LY</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 block text-[9px] uppercase font-bold">LUMINOSITY</span>
                        <span className="text-amber-400 font-bold">
                          {star.luminositySun >= 1 ? `${star.luminositySun.toFixed(2)}☉` : `${star.luminositySun.toFixed(5)}☉`}
                        </span>
                      </div>
                    </div>

                    {/* Hover Glow Edge Line */}
                    <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Spectral Classification Informative Ribbon */}
          <div className="bg-slate-950/20 border border-slate-900 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center">
            <Telescope className="h-8 w-8 text-cyan-500 shrink-0 opacity-80" />
            <div className="space-y-1 text-center md:text-left">
              <h5 className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wide">Stellar Color &amp; Spectral Classification guide</h5>
              <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                Stars are categorized by spectral temperature: <span className="text-[#e0f2fe] font-bold">Class A</span> stars are hyper-luminous hot ice-blue emitters; <span className="text-[#facc15] font-bold">Class G</span> are warm yellow main-sequence stars like Sol; <span className="text-[#fca5a5] font-bold">Class M</span> are long-lived cool red dwarfs that emit mostly in infrared; and <span className="text-[#7c2d12] font-bold">Class L/T/Y</span> are brown dwarfs (substellar failed stars) radiating near-zero visual light.
              </p>
            </div>
          </div>

        </div>

        {/* Detailed Stellar Dossier Right Side (Col span 1) */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedStar ? (
              <motion.div
                key={selectedStar.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6 relative overflow-hidden shadow-2xl"
              >
                {/* Visual Specimen Circle */}
                <div className="flex flex-col items-center text-center space-y-3 relative pb-4 border-b border-slate-900">
                  <div className="relative">
                    {/* Outer animated solar ring */}
                    <div 
                      className="w-24 h-24 rounded-full absolute -inset-2 opacity-20 blur-md animate-pulse"
                      style={{ backgroundColor: selectedStar.colorHex }}
                    />
                    <div 
                      className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center relative shadow-inner overflow-hidden"
                      style={{ 
                        background: `radial-gradient(circle, ${selectedStar.colorHex}22 0%, #020617 80%)`
                      }}
                    >
                      {/* Procedural stellar nucleus */}
                      <div 
                        className="w-12 h-12 rounded-full shadow-[0_0_30px_currentcolor]"
                        style={{ 
                          backgroundColor: selectedStar.colorHex,
                          color: selectedStar.colorHex,
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">STELLAR SPECTROSCOPY DOSSIER</span>
                    <h3 className="font-mono text-lg font-bold text-slate-100 uppercase">{selectedStar.name}</h3>
                    {selectedStar.alternateName && (
                      <span className="font-mono text-xs text-slate-500">{selectedStar.alternateName}</span>
                    )}
                  </div>
                </div>

                {/* Core Parameters list */}
                <div className="space-y-3 font-mono text-xs">
                  
                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <Compass className="h-3 w-3 text-cyan-500" /> Constellation
                    </span>
                    <span className="text-slate-300 font-bold uppercase">{selectedStar.constellation}</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <span>🌍</span> DISTANCE (LIGHT-YEARS)
                    </span>
                    <span className="text-cyan-400 font-bold">{selectedStar.distanceLY.toFixed(4)} LY</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <span>📏</span> DISTANCE (PARSECS)
                    </span>
                    <span className="text-slate-300 font-bold">{selectedStar.distancePC.toFixed(4)} pc</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <Sun className="h-3 w-3 text-amber-500" /> Mass Ratio (M☉)
                    </span>
                    <span className="text-slate-300 font-bold">{selectedStar.massSun} x Sol</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <span>📏</span> Radius Ratio (R☉)
                    </span>
                    <span className="text-slate-300 font-bold">{selectedStar.radiusSun} x Sol</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px]">
                      <TrendingUp className="h-3 w-3 text-red-500" /> Radial Velocity
                    </span>
                    <span className="text-slate-300 font-bold">{selectedStar.radialVelocity}</span>
                  </div>

                  <div className="flex flex-col py-1.5 border-b border-slate-900/60">
                    <span className="text-slate-500 flex items-center gap-1 uppercase text-[10px] mb-1">
                      <span>📡</span> RADIAL COORDINATES
                    </span>
                    <div className="grid grid-cols-2 text-[10px] text-slate-400 font-mono gap-1">
                      <div>RA: <span className="text-slate-300 font-bold">{selectedStar.rightAscension}</span></div>
                      <div className="text-right">Dec: <span className="text-slate-300 font-bold">{selectedStar.declination}</span></div>
                    </div>
                  </div>

                </div>

                {/* Exoplanet & Notable Feature cards */}
                <div className="space-y-3">
                  
                  {/* Satellites */}
                  <div className="bg-slate-900/40 border border-slate-900/80 rounded-lg p-3.5 space-y-1.5">
                    <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                      <span>🪐</span> EXOPLANETARY COMPANIONS ({selectedStar.moonsOrPlanetsCount})
                    </span>
                    <p className="text-[11px] font-sans text-slate-300 leading-normal">
                      {selectedStar.planetsDescription}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="bg-slate-900/40 border border-slate-900/80 rounded-lg p-3.5 space-y-1.5">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                      <Info className="h-3 w-3" /> STELLAR LOG HIGHLIGHT
                    </span>
                    <p className="text-[11px] font-sans text-slate-300 leading-normal">
                      {selectedStar.notableFeatures}
                    </p>
                  </div>

                </div>

              </motion.div>
            ) : (
              <div className="bg-slate-950/40 border border-slate-900 border-dashed rounded-2xl p-8 text-center text-slate-500 font-mono text-xs">
                Select a star system to load telemetry data.
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
