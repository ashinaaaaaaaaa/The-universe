import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import SolarSystemExplorer from './components/SolarSystemExplorer';
import CelestialBodies from './components/CelestialBodies';
import CosmicKnowledge from './components/CosmicKnowledge';
import SpaceMissions from './components/SpaceMissions';
import ExobiologyConspiracy from './components/ExobiologyConspiracy';
import SkyViewer from './components/SkyViewer';
import BloggerExporter from './components/BloggerExporter';
import RealTimeImagery from './components/RealTimeImagery';
import NebulaeExplorer from './components/NebulaeExplorer';
import AstronomyHeadlines from './components/AstronomyHeadlines';
import BackgroundStars from './components/BackgroundStars';
import SupportDeck from './components/SupportDeck';
import AstronomyGlossary from './components/AstronomyGlossary';
import BlackHoleSimulator from './components/BlackHoleSimulator';
import CosmicWeb from './components/CosmicWeb';
import UpcomingLaunchTracker from './components/UpcomingLaunchTracker';
import { planetsData, spaceMissionsData } from './data';
import { 
  Orbit, 
  Radio, 
  Compass, 
  Globe, 
  Play, 
  Pause, 
  Search, 
  Sparkles, 
  X, 
  Volume2, 
  VolumeX,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

// Web Audio API Ambient Synthesizer State
let audioCtx: AudioContext | null = null;
let oscLeft: OscillatorNode | null = null;
let oscRight: OscillatorNode | null = null;
let lfo: OscillatorNode | null = null;
let filter: BiquadFilterNode | null = null;
let gainNode: GainNode | null = null;

function playSpaceAmbient() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    audioCtx = new AudioContextClass();
    
    // Low frequency drone oscillators for stereo width
    oscLeft = audioCtx.createOscillator();
    oscRight = audioCtx.createOscillator();
    lfo = audioCtx.createOscillator();
    filter = audioCtx.createBiquadFilter();
    gainNode = audioCtx.createGain();

    // Setup drone
    oscLeft.type = 'sawtooth';
    oscLeft.frequency.setValueAtTime(54.4, audioCtx.currentTime); // Low G#1
    
    oscRight.type = 'triangle';
    oscRight.frequency.setValueAtTime(55.6, audioCtx.currentTime); // Detuned slightly for phasing

    // LFO to sweep filter frequency
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime); // Very slow sweep (0.08 Hz)

    const lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(120, audioCtx.currentTime); // sweep depth in Hz

    // Filter setup (Lowpass to keep it warm and ambient)
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, audioCtx.currentTime);
    filter.Q.setValueAtTime(10, audioCtx.currentTime);

    // Connections
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency); // Modulate cutoff frequency

    oscLeft.connect(filter);
    oscRight.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    // Dynamic soft volume ramp-up to prevent popping
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.03, audioCtx.currentTime + 3);

    oscLeft.start();
    oscRight.start();
    lfo.start();
  } catch (err) {
    console.warn("Web Audio API blocked or unsupported:", err);
  }
}

function stopSpaceAmbient() {
  if (!audioCtx) return;
  try {
    if (gainNode) {
      gainNode.gain.setValueAtTime(gainNode.gain.value, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.2);
    }
    setTimeout(() => {
      oscLeft?.stop();
      oscRight?.stop();
      lfo?.stop();
      audioCtx?.close();
      audioCtx = null;
      oscLeft = null;
      oscRight = null;
      lfo = null;
      filter = null;
      gainNode = null;
    }, 1300);
  } catch (err) {
    console.warn("Error releasing audio resources:", err);
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAmbientPlaying, setIsAmbientPlaying] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [suggestions, setSuggestions] = useState<{ id: string; name: string; type: string }[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [recentSearches, setRecentSearches] = useState<{ id: string; name: string; type: string }[]>(() => {
    try {
      const saved = localStorage.getItem('universe_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Time ticker
  const [currentTime, setCurrentTime] = useState<string>('');

  // Interactive orbiting hero state
  const [isUniverseFaded, setIsUniverseFaded] = useState<boolean>(false);

  const trackRecentSearch = (item: { id: string; name: string; type: string }) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(x => x.id !== item.id || x.type !== item.type);
      const updated = [item, ...filtered].slice(0, 5);
      localStorage.setItem('universe_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync ambient sound to state
  const toggleAmbientSound = () => {
    if (isAmbientPlaying) {
      stopSpaceAmbient();
      setIsAmbientPlaying(false);
    } else {
      playSpaceAmbient();
      setIsAmbientPlaying(true);
    }
  };

  // Clean audio on unmount
  useEffect(() => {
    return () => {
      stopSpaceAmbient();
    };
  }, []);

  // Search filter index
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);

    if (val.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    // Filter planets and space missions
    const pResults = planetsData
      .filter(p => p.name.toLowerCase().includes(val.toLowerCase()))
      .map(p => ({ id: p.id, name: p.name, type: 'planet' }));

    const mResults = spaceMissionsData
      .filter(m => m.name.toLowerCase().includes(val.toLowerCase()))
      .map(m => ({ id: m.id, name: m.name, type: 'mission' }));

    setSuggestions([...pResults, ...mResults]);
  };

  const handleSuggestionClick = (s: { id: string; name: string; type: string }) => {
    setSearchQuery('');
    setSuggestions([]);
    trackRecentSearch(s);
    if (s.type === 'planet') {
      setActiveTab('planets');
    } else if (s.type === 'mission') {
      setActiveTab('missions');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans overflow-x-hidden antialiased select-none">
      
      {/* Custom glowing cyan scroll progress bar */}
      <div 
        className="fixed top-0 left-0 lg:left-64 right-0 h-[3px] bg-gradient-to-r from-cyan-500 to-cyan-300 z-50 transition-all duration-75 shadow-[0_0_10px_#22d3ee]" 
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Stars Dust Background layer with reactive warp speed trails */}
      <BackgroundStars activeTab={activeTab} />

      {/* Responsive Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content viewport */}
      <main className="flex-1 lg:pl-64 min-h-screen relative z-10 flex flex-col justify-between pt-16 lg:pt-0">
        
        {/* Top telemetry status ribbon */}
        <header className="h-14 bg-slate-950/40 border-b border-slate-900/60 px-6 flex items-center justify-between font-mono text-[10px] text-slate-500 relative z-20">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">COSMIC NETWORK DECK</span>
            <span className="text-cyan-500 animate-pulse">● STABLE</span>
          </div>

          <div className="flex items-center gap-5">
            {/* Ambient noise controls */}
            <button 
              onClick={toggleAmbientSound}
              className="flex items-center gap-1.5 bg-slate-900/60 hover:bg-slate-900 px-2.5 py-1 border border-slate-800 rounded text-cyan-400 font-bold transition"
            >
              {isAmbientPlaying ? <Volume2 className="h-3 w-3 animate-bounce" /> : <VolumeX className="h-3 w-3" />}
              <span className="text-[9px]">{isAmbientPlaying ? 'AMBIENT ACTIVE' : 'ENGAGE AMBIENT'}</span>
            </button>

            {/* Time readout */}
            <div className="hidden md:flex items-center gap-1">
              <Clock className="h-3 w-3 text-slate-500" />
              <span>UTC: {currentTime}</span>
            </div>
          </div>
        </header>

        {/* Dynamic content rendering board */}
        <div className="p-6 md:p-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
            >
              {/* Active view selectors */}
              {activeTab === 'home' && (
                <div className="space-y-10">
              
              {/* Massive NASA Hero section */}
              <div className="relative text-center py-16 px-4 space-y-6 max-w-4xl mx-auto border-b border-slate-900/80 min-h-[300px] flex flex-col justify-center items-center overflow-hidden">
                {/* Dynamic Orbiting background model behind the header */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none">
                  <motion.div 
                    animate={{ 
                      scale: isUniverseFaded ? 1.25 : 1.0,
                      opacity: isUniverseFaded ? 0.75 : 0.16 
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative w-80 h-80 border border-cyan-500/15 rounded-full flex items-center justify-center animate-[spin_32s_linear_infinite]"
                  >
                    {/* Planet A */}
                    <div className="absolute top-0 w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                    
                    <div className="relative w-56 h-56 border border-purple-500/15 rounded-full flex items-center justify-center animate-[spin_16s_linear_infinite_reverse]">
                      {/* Planet B */}
                      <div className="absolute top-0 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
                      
                      <div className="relative w-36 h-36 border border-amber-500/15 rounded-full flex items-center justify-center animate-[spin_8s_linear_infinite]">
                        {/* Planet C */}
                        <div className="absolute top-0 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                        
                        {/* Central Sun */}
                        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 shadow-[0_0_28px_#eab308] animate-pulse" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 rounded-full font-mono text-[9px] text-cyan-400 tracking-wider relative z-10">
                  <Sparkles className="h-3 w-3 animate-pulse" />
                  COSMIC HORIZONS MISSION PORTAL
                </div>

                <div 
                  onClick={() => setIsUniverseFaded(!isUniverseFaded)}
                  className="space-y-2 cursor-pointer select-none relative z-10 group max-w-xl transition-transform duration-300 active:scale-98"
                  title="Click to interactively fade name and reveal orbiting model details!"
                >
                  <motion.div
                    animate={{ 
                      opacity: isUniverseFaded ? 0.04 : 1,
                      scale: isUniverseFaded ? 0.92 : 1
                    }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="space-y-2"
                  >
                    <h1 className="text-4xl md:text-6xl font-mono font-black tracking-widest text-slate-100 group-hover:text-cyan-400 transition-colors duration-300">
                      THE UNIVERSE
                    </h1>
                    <p className="text-xs md:text-sm font-mono text-cyan-400 max-w-lg mx-auto tracking-wide leading-relaxed">
                      Explore everything from the Big Bang to the edge of the observable universe.
                    </p>
                  </motion.div>

                  {isUniverseFaded && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                      <span className="text-[10px] font-mono font-black text-cyan-300 tracking-widest uppercase bg-slate-950/90 border border-cyan-500/30 px-3 py-1.5 rounded-md shadow-[0_0_20px_rgba(6,182,212,0.15)] pointer-events-auto cursor-pointer select-none">
                        💫 COSMIC ORBITING ENGINE ACTIVE
                      </span>
                      <span className="text-[8px] font-mono text-slate-400 mt-2 pointer-events-auto">
                        Click outer orbit core to restore text views.
                      </span>
                    </motion.div>
                  )}
                </div>

                {/* Simulated search engine with suggestions & recent searches */}
                <div className="relative max-w-md mx-auto pt-3">
                  <div className="flex items-center bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-2 text-slate-300 shadow-[0_0_15px_rgba(6,182,212,0.03)] focus-within:border-cyan-500/50 transition-colors">
                    <Search className="h-4 w-4 text-slate-500 mr-2" />
                    <input 
                      type="text" 
                      placeholder="Search planets, missions, or astronomy news..." 
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
                      className="bg-transparent font-mono text-xs w-full focus:outline-none"
                    />
                    {searchQuery && (
                      <button onClick={() => { setSearchQuery(''); setSuggestions([]); }}>
                        <X className="h-4 w-4 text-slate-500 hover:text-slate-200" />
                      </button>
                    )}
                  </div>

                  {/* Recent Searches Dropdown (when focused and no search query) */}
                  {isSearchFocused && !searchQuery && recentSearches.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-slate-950 border border-slate-800 rounded-lg shadow-2xl z-30 overflow-hidden text-left font-mono text-xs">
                      <div className="px-4 py-1.5 bg-slate-900/40 border-b border-slate-800 flex justify-between items-center text-[9px] text-slate-500 font-bold">
                        <span>RECENT VISITATIONS</span>
                        <button 
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setRecentSearches([]);
                            localStorage.removeItem('universe_recent_searches');
                          }}
                          className="text-cyan-500 hover:text-cyan-400 uppercase text-[8px]"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="max-h-[160px] overflow-y-auto">
                        {recentSearches.map((s, idx) => (
                          <button
                            key={`${s.id}-${s.type}-${idx}`}
                            onMouseDown={() => handleSuggestionClick(s)}
                            className="w-full px-4 py-2 hover:bg-slate-900 flex justify-between items-center text-slate-300 border-b border-slate-900/30"
                          >
                            <span className="flex items-center gap-1.5">
                              <span className="text-[10px] text-slate-600">🕒</span>
                              <span>{s.name}</span>
                            </span>
                            <span className="text-[8px] text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded font-bold uppercase">{s.type}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggestions List */}
                  {suggestions.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-slate-950 border border-slate-800 rounded-lg shadow-2xl z-30 overflow-hidden text-left font-mono text-xs max-h-[180px] overflow-y-auto">
                      {suggestions.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => handleSuggestionClick(s)}
                          className="w-full px-4 py-2 hover:bg-slate-900 flex justify-between items-center text-slate-300 border-b border-slate-900/50"
                        >
                          <span>{s.name}</span>
                          <span className="text-[9px] text-cyan-400 bg-cyan-500/5 px-2 py-0.5 rounded font-bold uppercase">{s.type}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Bento Grid Links representing quick launchers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                
                {/* Solarsystem bento */}
                <div 
                  onClick={() => setActiveTab('solarsystem')}
                  className="bg-slate-950/40 hover:bg-slate-950/80 border border-slate-900/60 hover:border-cyan-500/20 p-5 rounded-xl transition-all cursor-pointer group space-y-3.5"
                >
                  <div className="flex justify-between items-center">
                    <Orbit className="h-5 w-5 text-cyan-400 group-hover:animate-spin-medium" />
                    <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wide">Solar System Sandbox</h4>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                      Explore interactive orbital scales, calculate weights, celestial travel durations, and gravitational escape speeds.
                    </p>
                  </div>
                </div>

                {/* Missions bento */}
                <div 
                  onClick={() => setActiveTab('missions')}
                  className="bg-slate-950/40 hover:bg-slate-950/80 border border-slate-900/60 hover:border-cyan-500/20 p-5 rounded-xl transition-all cursor-pointer group space-y-3.5"
                >
                  <div className="flex justify-between items-center">
                    <Radio className="h-5 w-5 text-cyan-400" />
                    <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wide">Voyages & Missions</h4>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                      Check comprehensive profiles of active probes, orbiters, and telescopes exploring deep space.
                    </p>
                  </div>
                </div>

                {/* Sky Viewer bento */}
                <div 
                  onClick={() => setActiveTab('skyviewer')}
                  className="bg-slate-950/40 hover:bg-slate-950/80 border border-slate-900/60 hover:border-cyan-500/20 p-5 rounded-xl transition-all cursor-pointer group space-y-3.5"
                >
                  <div className="flex justify-between items-center">
                    <Compass className="h-5 w-5 text-cyan-400" />
                    <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wide">Sky Viewer & Tools</h4>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                      Simulate constellations on a 2D night-sky map, model moon phases, and track active satellite orbits.
                    </p>
                  </div>
                </div>

              </div>

              {/* Live NASA RSS Headlines Feed */}
              <AstronomyHeadlines />

            </div>
          )}

          {activeTab === 'solarsystem' && <SolarSystemExplorer />}
          {activeTab === 'blackhole' && <BlackHoleSimulator />}
          {activeTab === 'cosmicweb' && <CosmicWeb />}
          {activeTab === 'support' && <SupportDeck />}
          {activeTab === 'planets' && <CelestialBodies />}
          {activeTab === 'nebulae' && <NebulaeExplorer />}
          {activeTab === 'realtime' && <RealTimeImagery />}
          {activeTab === 'cosmos' && <CosmicKnowledge />}
          {activeTab === 'missions' && <SpaceMissions />}
          {activeTab === 'alienlife' && <ExobiologyConspiracy />}
          {activeTab === 'conspiracies' && <ExobiologyConspiracy />}
          {activeTab === 'skyviewer' && <SkyViewer />}
          {activeTab === 'blogger' && <BloggerExporter />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="h-16 border-t border-slate-950 bg-slate-950/60 px-6 flex flex-col sm:flex-row items-center justify-between font-mono text-[9px] text-slate-600 relative z-20 gap-2 py-3 sm:py-0">
          <div>DATA COMPILED FROM NASA JPL HORIZONS DATABASE & ESO CODES</div>
          <UpcomingLaunchTracker />
          <div className="flex gap-4">
            <a href="https://webbtelescope.org/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 flex items-center gap-0.5">
              JWST SOURCE <ExternalLink className="h-2.5 w-2.5" />
            </a>
            <span>|</span>
            <a href="https://photojournal.jpl.nasa.gov/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 flex items-center gap-0.5">
              JPL SOURCE <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </footer>

      </main>

      <AstronomyGlossary />
    </div>
  );
}
