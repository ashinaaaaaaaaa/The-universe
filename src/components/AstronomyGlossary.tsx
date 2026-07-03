import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Search, X, Copy, Check, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sound } from '../utils/sound';

export const glossaryData: Record<string, { term: string; definition: string; category: string; formula?: string }> = {
  'redshift': {
    term: 'Redshift',
    definition: 'The stretching of light waves toward longer (redder) wavelengths as an cosmic source moves away from the observer, indicating the accelerating expansion of space-time.',
    category: 'Cosmology',
    formula: 'z = (λ_obs - λ_emit) / λ_emit'
  },
  'accretion disk': {
    term: 'Accretion Disk',
    definition: 'A swirling, superheated structure of gas, dust, and plasma orbiting a massive central object (like a neutron star or black hole) under intense friction and gravitational pull.',
    category: 'Astrophysics'
  },
  'event horizon': {
    term: 'Event Horizon',
    definition: 'The outer boundary of a black hole where the local escape velocity exactly matches the speed of light. It represents the ultimate point of no return for all physical matter and light.',
    category: 'Relativity',
    formula: 'R_s = 2GM / c²'
  },
  'nebula': {
    term: 'Nebula',
    definition: 'A colossal interstellar cloud of dust, hydrogen, helium, and other ionized gases. It acts as a primary stellar nursery where interstellar matter collapses to spawn new stars.',
    category: 'Stellar Evolution'
  },
  'dark matter': {
    term: 'Dark Matter',
    definition: 'An invisible, non-baryonic form of matter that does not emit, absorb, or reflect electromagnetic radiation, detected exclusively by its immense gravitational scaffolding holding galaxies together.',
    category: 'Cosmology'
  },
  'light year': {
    term: 'Light Year',
    definition: 'The total distance a photon of light travels in a vacuum during one Julian year, equivalent to approximately 9.46 trillion kilometers (5.88 trillion miles).',
    category: 'Measurement'
  },
  'spaghettification': {
    term: 'Spaghettification',
    definition: 'The extreme tidal effect where an object falling into a black hole is stretched vertically and compressed horizontally into a thin strand, caused by massive gravitational gradients.',
    category: 'Relativity'
  },
  'exoplanet': {
    term: 'Exoplanet',
    definition: 'A extrasolar planet that orbits a star situated outside our own Solar System, frequently cataloged via transit photometry or radial velocity measurements.',
    category: 'Planetary Science'
  },
  'quasar': {
    term: 'Quasar',
    definition: 'An extremely luminous active galactic nucleus powered by a supermassive black hole aggressively devouring matter at the core of a primordial galaxy.',
    category: 'Astrophysics'
  },
  'pulsar': {
    term: 'Pulsar',
    definition: 'A highly magnetized, rapidly rotating neutron star that emits highly concentrated beams of electromagnetic radiation from its magnetic poles, acting as a cosmic lighthouse.',
    category: 'Stellar remnants'
  },
  'singularity': {
    term: 'Singularity',
    definition: 'The infinitely dense, zero-volume point at the center of a black hole where space-time curvature becomes infinite and all known laws of physics and classical relativity collapse.',
    category: 'Relativity'
  },
  'supernova': {
    term: 'Supernova',
    definition: 'A titanic stellar explosion occurring during the final evolutionary stages of a massive star, blasting out heavy elements and leaving behind a neutron star or black hole.',
    category: 'Stellar Evolution'
  },
  'gravitational lensing': {
    term: 'Gravitational Lensing',
    definition: 'The bending of light from a distant cosmic source as it passes through the warped spacetime surrounding a foreground cluster of galaxies or a black hole, acting as a natural telescope.',
    category: 'Relativity'
  },
  'parallax': {
    term: 'Parallax',
    definition: 'The apparent angular shift in position of a nearby star relative to distant background stars when viewed from opposite points in Earth’s orbit, used to compute trigonometric distances.',
    category: 'Astrometry'
  },
  'cosmic web': {
    term: 'Cosmic Web',
    definition: 'The largest coherent structure in the universe, consisting of interlocking dark matter filaments, gas bridges, and galaxy superclusters separated by vast, dark cosmological voids.',
    category: 'Cosmology'
  },
  'black hole': {
    term: 'Black Hole',
    definition: 'An extremely compact region of space-time with mass so concentrated that its gravitational pull prevents any particles, signals, or light from escaping its event horizon.',
    category: 'Astrophysics'
  },
  'chandrasekhar limit': {
    term: 'Chandrasekhar Limit',
    definition: 'The theoretical maximum mass of a stable white dwarf star (~1.44 solar masses) before gravitational pressure overcomes electron degeneracy pressure, triggering collapse.',
    category: 'Stellar remnants',
    formula: 'M_Ch ≈ 1.44 M_☉'
  },
  'schwarzschild radius': {
    term: 'Schwarzschild Radius',
    definition: 'The exact physical radius representing the event horizon of a non-rotating, spherically symmetric black hole of a given mass.',
    category: 'Relativity',
    formula: 'R = 2GM / c²'
  },
  'dark energy': {
    term: 'Dark Energy',
    definition: 'A mysterious, ubiquitous energy pressure filling all space, responsible for driving the accelerating, cosmological expansion of our universe.',
    category: 'Cosmology'
  }
};

export default function AstronomyGlossary() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [tooltip, setTooltip] = useState<{
    term: string;
    definition: string;
    category: string;
    formula?: string;
    x: number;
    y: number;
  } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  // Handle word highlighting
  useEffect(() => {
    const handleMouseUp = (e: MouseEvent) => {
      const selection = window.getSelection();
      const selectedText = selection?.toString().trim().toLowerCase();

      if (!selectedText || selectedText.length < 3) {
        // Clear if clicking somewhere else and no selection
        if (!tooltip) return;
        // Make sure we didn't click inside the tooltip
        const target = e.target as HTMLElement;
        if (!target.closest('.glossary-tooltip') && !target.closest('.glossary-sidebar')) {
          setTooltip(null);
        }
        return;
      }

      // Try exact or partial match
      let matchedTermKey = Object.keys(glossaryData).find(
        key => key === selectedText || selectedText.includes(key) || key.includes(selectedText)
      );

      if (matchedTermKey) {
        const data = glossaryData[matchedTermKey];
        
        // Position tooltip near the cursor/selection
        const rect = selection?.getRangeAt(0).getBoundingClientRect();
        if (rect) {
          sound.playHover();
          setTooltip({
            term: data.term,
            definition: data.definition,
            category: data.category,
            formula: data.formula,
            x: rect.left + window.scrollX + rect.width / 2,
            y: rect.top + window.scrollY - 12
          });
        }
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [tooltip]);

  const handleCopy = (term: string, definition: string) => {
    sound.playClick();
    navigator.clipboard.writeText(`${term}: ${definition}`);
    setCopied(term);
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredTerms = Object.values(glossaryData).filter(item => 
    item.term.toLowerCase().includes(search.toLowerCase()) ||
    item.definition.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* FLOATING ACTION TOGGLE BUTTON */}
      <div className="fixed bottom-24 right-6 z-40">
        <motion.button
          onClick={() => {
            sound.playClick();
            setIsOpen(!isOpen);
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3 py-2 bg-slate-900/90 border border-cyan-500/30 text-cyan-400 font-mono text-[10px] font-bold tracking-widest rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400/60 transition cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 animate-pulse" />
          GLOSSARY READOUT
        </motion.button>
      </div>

      {/* HIGHLIGHT TOOLTIP */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            className="absolute glossary-tooltip z-50 bg-slate-950/90 border border-cyan-500/40 text-slate-100 p-4 rounded-xl shadow-[0_4px_30px_rgba(6,182,212,0.25)] backdrop-blur-xl w-72 leading-relaxed"
            style={{
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            <div className="flex justify-between items-start gap-2 mb-1.5 border-b border-slate-900 pb-1">
              <span className="font-mono text-xs font-bold text-cyan-400 tracking-wide uppercase flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                {tooltip.term}
              </span>
              <span className="text-[8px] font-mono font-bold bg-cyan-500/10 text-cyan-400 px-1.5 py-0.25 rounded uppercase">
                {tooltip.category}
              </span>
            </div>
            
            <p className="text-[11px] font-sans text-slate-300 leading-relaxed mb-2">
              {tooltip.definition}
            </p>

            {tooltip.formula && (
              <div className="bg-slate-900/60 p-1.5 rounded font-mono text-[9px] text-cyan-300/90 border border-slate-900/50 mb-2">
                EQUATION: {tooltip.formula}
              </div>
            )}

            <div className="flex justify-between items-center text-[8px] font-mono text-slate-500">
              <span className="flex items-center gap-0.5">
                <HelpCircle className="h-2.5 w-2.5" /> Highlighting Active
              </span>
              <button 
                onClick={() => handleCopy(tooltip.term, tooltip.definition)}
                className="hover:text-cyan-400 transition"
              >
                {copied === tooltip.term ? 'COPIED!' : 'COPY DEFINITION'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOSSARY SIDEBAR DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 transition-opacity"
            />

            {/* Sidebar content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 sm:w-96 bg-slate-950/95 border-l border-slate-900/80 z-50 flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.8)] glossary-sidebar font-mono"
            >
              <div>
                {/* Header */}
                <div className="p-6 border-b border-slate-900/80 flex justify-between items-center bg-slate-950/50">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-cyan-400" />
                    <div>
                      <h3 className="text-xs font-bold text-slate-100 tracking-widest uppercase">COSMIC GLOSSARY</h3>
                      <p className="text-[9px] text-slate-500 mt-0.5">QUICK ENCYCLOPEDIA ACCESS</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { sound.playClick(); setIsOpen(false); }}
                    className="p-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-100 transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Search Bar */}
                <div className="p-4 border-b border-slate-900/40">
                  <div className="flex items-center bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-slate-400 focus-within:border-cyan-500/30 transition">
                    <Search className="h-3.5 w-3.5 text-slate-600 mr-2" />
                    <input 
                      type="text"
                      placeholder="Search key terms..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-transparent text-xs w-full focus:outline-none text-slate-100"
                    />
                    {search && (
                      <button onClick={() => setSearch('')}>
                        <X className="h-3.5 w-3.5 text-slate-600 hover:text-slate-200" />
                      </button>
                    )}
                  </div>
                  <div className="text-[8px] text-slate-500 mt-2 flex items-center gap-1 px-1">
                    <span className="text-cyan-500">● TIP:</span>
                    <span>Highlight ANY term on educational screens to auto-define.</span>
                  </div>
                </div>

                {/* Terms List */}
                <div className="p-4 space-y-3.5 max-h-[calc(100vh-210px)] overflow-y-auto">
                  {filteredTerms.length > 0 ? (
                    filteredTerms.map((item) => (
                      <div 
                        key={item.term}
                        className="bg-slate-900/25 border border-slate-900 hover:border-cyan-500/10 p-3.5 rounded-lg transition-colors group"
                      >
                        <div className="flex justify-between items-start gap-2 mb-1.5">
                          <span className="text-xs font-bold text-slate-200 tracking-wide uppercase group-hover:text-cyan-400 transition-colors">
                            {item.term}
                          </span>
                          <span className="text-[8px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.25 rounded uppercase font-semibold">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                          {item.definition}
                        </p>
                        {item.formula && (
                          <div className="bg-slate-950/60 p-1.5 rounded font-mono text-[9px] text-cyan-300/80 border border-slate-900/60 mt-2 text-center">
                            {item.formula}
                          </div>
                        )}
                        <div className="flex justify-end gap-2 mt-2 border-t border-slate-900/50 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleCopy(item.term, item.definition)}
                            className="flex items-center gap-1 text-[8px] text-slate-500 hover:text-cyan-400 transition"
                          >
                            {copied === item.term ? <Check className="h-2.5 w-2.5 text-green-400" /> : <Copy className="h-2.5 w-2.5" />}
                            <span>{copied === item.term ? 'COPIED' : 'COPY'}</span>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-12 text-center text-slate-600 text-xs">
                      No matching cosmic terms found in archives.
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-slate-900 bg-slate-950/50 text-[9px] text-slate-500 text-center flex items-center justify-center gap-1">
                <span>ASTRO-DICTIONARY v.1.0 • APPROVED DATA</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
