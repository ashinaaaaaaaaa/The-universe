import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  HelpCircle, 
  Workflow, 
  Compass, 
  Activity, 
  Maximize, 
  Flame,
  Globe
} from 'lucide-react';

export default function CosmicKnowledge() {
  const [activeSubTab, setActiveSubTab] = useState<'matter' | 'blackholes' | 'bigbang' | 'structures'>('matter');

  // Universe composition state for visual composition slider
  const [matterRatio, setMatterRatio] = useState<'default' | 'early'>('default');

  const universeComps = {
    default: {
      darkEnergy: 68.3,
      darkMatter: 26.8,
      baryonic: 4.9,
      desc: "Today's Universe: Accelerating expansion dominated by Dark Energy."
    },
    early: {
      darkEnergy: 0.1,
      darkMatter: 63,
      baryonic: 12,
      neutrinos: 10,
      photons: 15,
      desc: "Early Universe (380,000 years after Big Bang): Dominated by matter and relic cosmic radiation."
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Layers className="text-cyan-400" />
          THE DEEP COSMOS ENCYCLOPEDIA
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Explore cosmological principles, particle structures, and physical forces of space-time.
        </p>
      </div>

      {/* Categories Toggle Row */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'matter', label: 'Cosmic Composition', icon: Layers },
          { id: 'blackholes', label: 'Black Holes & Stars', icon: Flame },
          { id: 'bigbang', label: 'Big Bang & Expansion', icon: Activity },
          { id: 'structures', label: 'Cosmic Web & Galaxies', icon: Workflow },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs border transition
                ${isActive 
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                  : 'bg-slate-950/20 text-slate-400 border-slate-900 hover:text-slate-200'
                }
              `}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content 1: Cosmic Composition */}
      {activeSubTab === 'matter' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Interactive Universe Pie Chart representation */}
          <div className="lg:col-span-2 bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-mono text-sm font-bold text-slate-200 tracking-wider">COMPOSITION OF THE OBSERVED UNIVERSE</h3>
              <div className="flex bg-slate-900 border border-slate-800 p-0.5 rounded text-[10px] font-mono">
                <button 
                  onClick={() => setMatterRatio('default')}
                  className={`px-2 py-1 rounded transition ${matterRatio === 'default' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                >
                  TODAY
                </button>
                <button 
                  onClick={() => setMatterRatio('early')}
                  className={`px-2 py-1 rounded transition ${matterRatio === 'early' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                >
                  380K YRS
                </button>
              </div>
            </div>

            <p className="text-xs font-mono text-slate-400">
              {universeComps[matterRatio].desc}
            </p>

            {/* Visual Bar representation */}
            <div className="space-y-4">
              <div className="h-8 w-full rounded-lg overflow-hidden flex border border-slate-800 shadow-inner">
                {matterRatio === 'default' ? (
                  <>
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 transition-opacity" style={{ width: '68.3%' }} title="Dark Energy (68.3%)"></div>
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 transition-opacity" style={{ width: '26.8%' }} title="Dark Matter (26.8%)"></div>
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 transition-opacity" style={{ width: '4.9%' }} title="Baryonic Normal Matter (4.9%)"></div>
                  </>
                ) : (
                  <>
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-90 transition-opacity" style={{ width: '63%' }} title="Dark Matter (63%)"></div>
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 transition-opacity" style={{ width: '12%' }} title="Baryonic Matter (12%)"></div>
                    <div className="bg-violet-500 hover:opacity-90 transition-opacity" style={{ width: '10%' }} title="Neutrinos (10%)"></div>
                    <div className="bg-yellow-400 hover:opacity-90 transition-opacity" style={{ width: '15%' }} title="Photons (15%)"></div>
                  </>
                )}
              </div>

              {/* Legend with data details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                {matterRatio === 'default' ? (
                  <>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-indigo-400 font-bold">DARK ENERGY (68.3%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        A mysterious force driving the accelerated expansion of the cosmos. Acts as a negative pressure pulling space apart.
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-cyan-400 font-bold">DARK MATTER (26.8%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        Invisible non-baryonic mass that does not interact with light but holds galaxies together via massive gravity.
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-amber-400 font-bold">NORMAL MATTER (4.9%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        All baryonic elements: stars, gas clouds, black holes, planets, dust, and everything on Earth.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-cyan-400 font-bold">DARK MATTER (63%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        Governed the collapse of gas clouds into the earliest stars.
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-amber-400 font-bold">BARYONS (12%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        Neutral hydrogen and helium gases cooling across recombination.
                      </p>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900">
                      <span className="block text-[10px] text-yellow-400 font-bold">RADIATION (25%)</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-sans">
                        Relic photons and neutrinos dominating energy structures.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats sidebar */}
          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-5 space-y-4">
            <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">OBSERVABLE BOUNDS</h4>
            <div className="space-y-3 font-mono text-xs">
              <div className="bg-slate-900/50 p-2.5 rounded border border-slate-900">
                <span className="block text-[10px] text-slate-500">AGE OF THE UNIVERSE</span>
                <span className="text-sm font-bold text-slate-200">13.787 ± 0.020 Billion Years</span>
              </div>
              <div className="bg-slate-900/50 p-2.5 rounded border border-slate-900">
                <span className="block text-[10px] text-slate-500">OBSERVABLE DIAMETER</span>
                <span className="text-sm font-bold text-slate-200">93 Billion Light Years</span>
              </div>
              <div className="bg-slate-900/50 p-2.5 rounded border border-slate-900">
                <span className="block text-[10px] text-slate-500">CRITICAL COSMIC DENSITY</span>
                <span className="text-sm font-bold text-slate-200">~ 9.9 × 10⁻³⁰ g/cm³</span>
              </div>
              <div className="bg-slate-900/50 p-2.5 rounded border border-slate-900">
                <span className="block text-[10px] text-slate-500">SPACE CURVATURE (Ωk)</span>
                <span className="text-sm font-bold text-green-400">0.0007 ± 0.0019 (Flat)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Black Holes & Stars */}
      {activeSubTab === 'blackholes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Black hole structural diagram */}
          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-4 lg:col-span-2">
            <h3 className="font-mono text-sm font-bold text-slate-200 tracking-wider">ANATOMY OF A ROTATING BLACK HOLE</h3>
            
            <div className="relative bg-black h-56 rounded-lg border border-slate-900 overflow-hidden flex items-center justify-center">
              {/* Accretion disk lines */}
              <div className="absolute w-44 h-12 border-2 border-orange-500/40 rounded-full rotate-[15deg] blur-xs animate-pulse"></div>
              <div className="absolute w-36 h-8 border border-yellow-400/50 rounded-full rotate-[15deg]"></div>
              
              {/* Event Horizon (Black Center) */}
              <div className="relative w-16 h-16 bg-slate-950 border border-slate-800 rounded-full shadow-[0_0_25px_rgba(234,88,12,0.4)] flex items-center justify-center">
                {/* Singularity point */}
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
              </div>

              {/* Relativistic Jet Lines */}
              <div className="absolute h-full w-0.5 bg-gradient-to-b from-cyan-400 via-transparent to-cyan-400 opacity-60"></div>

              {/* Text labels absolute */}
              <div className="absolute top-4 right-4 font-mono text-[9px] text-cyan-400 bg-slate-900/80 px-1.5 py-0.5 border border-slate-800 rounded">
                Relativistic Jet
              </div>
              <div className="absolute top-1/2 left-4 -translate-y-1/2 font-mono text-[9px] text-orange-400 bg-slate-900/80 px-1.5 py-0.5 border border-slate-800 rounded">
                Accretion Disk
              </div>
              <div className="absolute bottom-4 left-1/3 font-mono text-[9px] text-red-400 bg-slate-900/80 px-1.5 py-0.5 border border-slate-800 rounded">
                Event Horizon
              </div>
            </div>

            {/* Explanations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs pt-2">
              <div>
                <span className="text-orange-400 font-bold block text-[10px]">ACCRETION DISK</span>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  Superheated gas, dust, and stars rotating close to light speed, emitting intense X-rays.
                </p>
              </div>
              <div>
                <span className="text-red-400 font-bold block text-[10px]">EVENT HORIZON</span>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  The boundary of no return, where escaping speed exceeds the speed of light.
                </p>
              </div>
              <div>
                <span className="text-slate-100 font-bold block text-[10px]">SINGULARITY</span>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                  The infinitely dense core point where space-time curves infinitely and physics laws collapse.
                </p>
              </div>
            </div>
          </div>

          {/* Star classifications */}
          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-5 space-y-4">
            <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">COMPACT STELLAR REMNANTS</h4>
            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <span className="text-amber-400 font-bold text-[11px] block">WHITE DWARFS</span>
                <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                  Crystalline carbon-oxygen cores remaining after low-mass stars (like our Sun) eject planetary nebulae. Prevented from collapse by electron degeneracy pressure.
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-cyan-400 font-bold text-[11px] block">NEUTRON STARS & PULSARS</span>
                <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                  Superdense cores left by supernovae ($1.4 - 2.1 M_\odot$ packed into a 20km sphere). Rapidly rotating ones are Pulsars, beaming radio waves.
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-purple-400 font-bold text-[11px] block">QUASARS</span>
                <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
                  Supermassive black holes in galactic nuclei consuming tons of matter, shining brighter than hundreds of galaxies.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: Big Bang & Expansion */}
      {activeSubTab === 'bigbang' && (
        <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-400">
                <Flame className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">The Big Bang Theory</h4>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                The Big Bang is the leading physical model explaining the expansion of space from an hot dense state about 13.8 billion years ago, verified by cosmological redshift, CMB, and isotope ratios.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-400">
                <Maximize className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Hubble’s Expansion</h4>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Edwin Hubble proved galaxies are moving away from us at speeds proportional to their distance. This velocity is v = H0 * d, where H0 is roughly 70 km/s/Mpc.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-400">
                <Globe className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Cosmic Inflation</h4>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                A brief period ($10^{-36}$ seconds) where the universe expanded exponentially by a factor of at least $10^{26}$, resolving the horizon and flatness puzzles.
              </p>
            </div>

          </div>

          {/* Quick timeline strip */}
          <div className="border-t border-slate-900 pt-4 font-mono text-xs">
            <span className="block text-[10px] text-slate-500 mb-3">COSMIC EVOLUTION CHRONICLER</span>
            <div className="flex flex-col sm:flex-row justify-between gap-3 bg-slate-900/50 p-4 border border-slate-900 rounded-xl">
              <div className="space-y-1 sm:w-1/4">
                <span className="text-cyan-400 font-bold block">1. Planck Epoch</span>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">Gravity decouples from standard model forces ($10^{-43}$ sec).</p>
              </div>
              <div className="space-y-1 sm:w-1/4">
                <span className="text-cyan-400 font-bold block">2. Nucleosynthesis</span>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">First helium and deuterium nuclei fuse ($10 - 1000$ sec).</p>
              </div>
              <div className="space-y-1 sm:w-1/4">
                <span className="text-cyan-400 font-bold block">3. Recombination</span>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">Space cools to 3,000 Kelvin, decoupling light (380K years).</p>
              </div>
              <div className="space-y-1 sm:w-1/4">
                <span className="text-cyan-400 font-bold block">4. Dark Energy Era</span>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">Accelerated cosmic expansion triggers due to dark density (9B years).</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 4: Cosmic Web & Galaxies */}
      {activeSubTab === 'structures' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          
          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-5 space-y-3">
            <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <Workflow className="h-4 w-4" />
              The Cosmic Web
            </h4>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              The cosmic web is the largest structural footprint in our universe, comprised of dense filaments of dark and normal matter, vast empty cosmic voids, and massive clusters of galaxies forming junctions.
            </p>
            <div className="bg-slate-900/60 p-3.5 rounded border border-slate-900/50 font-mono text-xs text-slate-400 space-y-1">
              <div>• <strong className="text-slate-200">FILAMENTS:</strong> Thin gravity strands holding superclusters.</div>
              <div>• <strong className="text-slate-200">VOIDS:</strong> Spherical empty zones making up 80% of volume.</div>
              <div>• <strong className="text-slate-200">JUNCTIONS:</strong> Massive nodes where gravity concentrates galaxies.</div>
            </div>
          </div>

          <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-5 space-y-3">
            <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <Compass className="h-4 w-4" />
              Galactic Taxonomy
            </h4>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Galaxies come in highly stylized forms mapped onto Edwin Hubble's tuning fork classification system.
            </p>
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] pt-1">
              <div className="bg-slate-900 p-2 border border-slate-800 rounded">
                <span className="text-yellow-400 font-bold block">SPIRAL</span>
                <p className="text-[10px] text-slate-500 font-sans leading-relaxed mt-0.5">Rotating disks with dust lanes & central bulges (e.g., Milky Way).</p>
              </div>
              <div className="bg-slate-900 p-2 border border-slate-800 rounded">
                <span className="text-yellow-400 font-bold block">ELLIPTICAL</span>
                <p className="text-[10px] text-slate-500 font-sans leading-relaxed mt-0.5">Smooth, oval stars with minimal dust. Usually aging.</p>
              </div>
              <div className="bg-slate-900 p-2 border border-slate-800 rounded">
                <span className="text-yellow-400 font-bold block">IRREGULAR</span>
                <p className="text-[10px] text-slate-500 font-sans leading-relaxed mt-0.5">Asymmetrical shapes caused by titanic galaxy merges.</p>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
