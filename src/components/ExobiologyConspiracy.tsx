import React, { useState } from 'react';
import { conspiracyTheoriesData } from '../data';
import { 
  Sparkles, 
  HelpCircle, 
  AlertTriangle, 
  Check, 
  Compass, 
  HelpCircle as QuestionIcon,
  ShieldAlert,
  Sliders,
  ChevronRight
} from 'lucide-react';

export default function ExobiologyConspiracy() {
  const [activeSubTab, setActiveSubTab] = useState<'exobiology' | 'conspiracies'>('exobiology');

  // Drake Equation Variables (with default conservative estimates)
  const [rStar, setRStar] = useState<number>(1.5); // 1.5 - 3 stars/yr
  const [fPlanet, setFPlanet] = useState<number>(0.5); // 50% have planets
  const [nEarth, setNEarth] = useState<number>(1); // 1 planet suitable per system
  const [fLife, setFLife] = useState<number>(0.1); // 10% actually develop life
  const [fIntel, setFIntel] = useState<number>(0.1); // 10% develop intelligence
  const [fComm, setFComm] = useState<number>(0.1); // 10% develop communication
  const [lifeSpan, setLifeSpan] = useState<number>(10000); // 10,000 years lifespan

  // Calculate N = R* * fp * ne * fl * fi * fc * L
  const calculateDrakeN = () => {
    const N = rStar * fPlanet * nEarth * fLife * fIntel * fComm * lifeSpan;
    return N.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const getDrakeNVerdict = () => {
    const N = rStar * fPlanet * nEarth * fLife * fIntel * fComm * lifeSpan;
    if (N < 1) return "We might be completely alone in the Milky Way right now.";
    if (N < 10) return "Extremely rare: Only a handful of civilizations coexist in our massive galaxy.";
    if (N < 100) return "Moderate spread: Space is still vast, but signals might be crossing right now.";
    return "Cosmic neighbors: The galaxy could be teeming with active transmitters, waiting to be found!";
  };

  const fermiSolutions = [
    {
      name: "The Great Filter",
      desc: "An evolutionary block or cataclysm (such as nuclear self-destruction, runaway climate shift, or gamma-ray bursts) prevents civilizations from reaching interstellar communications or travel.",
      status: "Highly regarded scientific model"
    },
    {
      name: "Rare Earth Hypothesis",
      desc: "The combination of plate tectonics, a giant moon stabilizing axial tilt, protective gas giants sweeping asteroid fields, and chemical composition makes Earth's complex life extraordinarily unique.",
      status: "Supported by geological studies"
    },
    {
      name: "Zoo Hypothesis / Silence",
      desc: "Advanced civilizations exist but actively avoid communicating with us or revealing themselves to prevent cultural contamination, observing us from a distance like animals in a park.",
      status: "Hypothetical explanation"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Sparkles className="text-cyan-400" />
          EXOBIOLOGY, SETI, & CONSPIRACY FACT-CHECKER
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Explore scientific theories of life in the universe alongside rigorous, evidence-based myth busting.
        </p>
      </div>

      {/* Sub tabs switcher */}
      <div className="flex gap-2.5">
        <button
          onClick={() => setActiveSubTab('exobiology')}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs border transition
            ${activeSubTab === 'exobiology' 
              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
              : 'bg-slate-950/20 text-slate-400 border-slate-900 hover:text-slate-200'
            }
          `}
        >
          <Compass className="h-4 w-4" />
          Exobiology & Drake Calculator
        </button>
        <button
          onClick={() => setActiveSubTab('conspiracies')}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs border transition
            ${activeSubTab === 'conspiracies' 
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.1)]' 
              : 'bg-slate-950/20 text-slate-400 border-slate-900 hover:text-slate-200'
            }
          `}
        >
          <ShieldAlert className="h-4 w-4" />
          Conspiracy Debunker
        </button>
      </div>

      {/* Subtab 1: Exobiology & Drake Equation */}
      {activeSubTab === 'exobiology' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Scientific summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-950/40 border border-slate-900 p-6 rounded-xl">
            <div className="space-y-3">
              <h3 className="font-mono text-sm font-bold text-slate-200 uppercase tracking-wide">LIFE IN THE COSMOS: STATISTICAL INFERENCE</h3>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Exobiology (or astrobiology) is the rigorous scientific study of potential life in the cosmos. Rather than speculating, scientists focus on identifying **Liquid Water Habitable Zones** (Goldilocks Zones), searching for atmospheric gases (like methane and ozone) that indicate active biological cycles, and listening for structured radio signals via SETI (Search for Extraterrestrial Intelligence).
              </p>
            </div>
            <div className="space-y-2.5 font-mono text-xs text-slate-400">
              <span className="block text-[10px] text-slate-500 uppercase tracking-widest">HABITABLE CRITERIA</span>
              <div>• <strong className="text-slate-300">GOLDILOCKS ZONE:</strong> Distance from parent star where liquid water can exist.</div>
              <div>• <strong className="text-slate-300">BIOSIGNATURES:</strong> Gaseous chemical markers matching metabolic inputs.</div>
              <div>• <strong className="text-slate-300">SETI TARGETS:</strong> Narrow-band microwave carrier frequencies around 1.42 GHz.</div>
            </div>
          </div>

          {/* Interactive Drake Calculator Panel */}
          <div className="border border-slate-900 bg-slate-950/40 rounded-xl overflow-hidden">
            <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-900 flex items-center gap-2 font-mono text-xs">
              <Sliders className="h-4 w-4 text-cyan-400" />
              <span>THE DRAKE EQUATION SIMULATOR</span>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Sliders Area */}
              <div className="lg:col-span-2 space-y-4">
                <p className="text-xs text-slate-400 font-sans leading-normal">
                  Adjust the cosmological parameters below to solve Frank Drake’s famous equation estimating active galactic civilizations ($N$):
                </p>

                <div className="space-y-3.5 font-mono text-xs">
                  {/* R* */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>R* (Star formation rate):</span>
                      <span className="text-cyan-400 font-bold">{rStar} stars/year</span>
                    </div>
                    <input 
                      type="range" min="0.5" max="10" step="0.5" value={rStar} 
                      onChange={(e) => setRStar(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* fp */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>fp (Fraction of stars with planets):</span>
                      <span className="text-cyan-400 font-bold">{(fPlanet * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0.1" max="1" step="0.05" value={fPlanet} 
                      onChange={(e) => setFPlanet(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* ne */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>ne (Suitable planets per system):</span>
                      <span className="text-cyan-400 font-bold">{nEarth} planets</span>
                    </div>
                    <input 
                      type="range" min="0.1" max="3" step="0.1" value={nEarth} 
                      onChange={(e) => setNEarth(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* fl */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>fl (Fraction developing life):</span>
                      <span className="text-cyan-400 font-bold">{(fLife * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0.01" max="1" step="0.01" value={fLife} 
                      onChange={(e) => setFLife(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* fi */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>fi (Fraction reaching intelligence):</span>
                      <span className="text-cyan-400 font-bold">{(fIntel * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0.01" max="1" step="0.01" value={fIntel} 
                      onChange={(e) => setFIntel(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* fc */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>fc (Fraction communicative):</span>
                      <span className="text-cyan-400 font-bold">{(fComm * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0.01" max="1" step="0.01" value={fComm} 
                      onChange={(e) => setFComm(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                  {/* L */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>L (Civ communicative lifetime):</span>
                      <span className="text-cyan-400 font-bold">{lifeSpan.toLocaleString()} years</span>
                    </div>
                    <input 
                      type="range" min="100" max="100000" step="500" value={lifeSpan} 
                      onChange={(e) => setLifeSpan(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                    />
                  </div>

                </div>
              </div>

              {/* Real-time solver outcome */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-900 flex flex-col justify-between text-center space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">MILKY WAY PROJECTION</span>
                  <div className="text-4xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    N = {calculateDrakeN()}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 block">COMMUNICATIVE CIVILIZATIONS</span>
                </div>

                <div className="text-xs text-slate-300 font-sans leading-relaxed border-t border-slate-900 pt-4 italic">
                  "{getDrakeNVerdict()}"
                </div>

                <div className="text-[10px] font-mono text-slate-500 leading-normal bg-slate-900/50 p-3.5 border border-slate-900 rounded-lg text-left">
                  Formula:
                  <div className="text-slate-300 font-semibold mt-0.5 font-mono text-center">N = R* · fp · ne · fl · fi · fc · L</div>
                </div>
              </div>

            </div>
          </div>

          {/* Fermi Paradox explanations */}
          <div className="space-y-4 pt-4 border-t border-slate-900">
            <h3 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">THE FERMI PARADOX: "WHERE IS EVERYBODY?"</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {fermiSolutions.map((sol) => (
                <div key={sol.name} className="bg-slate-900/40 p-4 border border-slate-900 rounded-xl space-y-2">
                  <span className="text-cyan-400 font-mono text-xs font-bold">{sol.name}</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{sol.desc}</p>
                  <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold tracking-wider pt-1 border-t border-slate-950">{sol.status}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Subtab 2: Conspiracy theories Fact-Checker */}
      {activeSubTab === 'conspiracies' && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex gap-3.5 items-start">
            <AlertTriangle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-mono text-xs font-bold text-rose-400 uppercase tracking-wide">ASTRONOMICAL TRUTH POLICY</h3>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                As a science education portal, we analyze popular space rumors under strict scientific methodologies. Below, we compare controversial hypotheses and conspiracy claims against verifiable data, peer-reviewed physics, and historical records to clarify misconceptions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {conspiracyTheoriesData.map((theory) => (
              <div key={theory.title} className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-mono text-xs font-bold text-slate-100 uppercase tracking-wide">{theory.title}</h4>
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded font-bold ${theory.verdict === 'debunked' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                      {theory.verdict}
                    </span>
                  </div>

                  <div className="bg-slate-900/50 p-3 rounded border border-slate-900 font-mono text-xs">
                    <span className="text-rose-400 font-bold block text-[10px]">POPULAR CLAIM:</span>
                    <p className="text-slate-300 font-sans text-xs leading-relaxed mt-1">"{theory.claim}"</p>
                  </div>

                  <div className="font-mono text-xs">
                    <span className="text-green-400 font-bold block text-[10px] flex items-center gap-1">
                      <Check className="h-3.5 w-3.5 text-green-400" />
                      SCIENTIFIC CONSENSUS:
                    </span>
                    <p className="text-slate-300 font-sans text-xs leading-relaxed mt-1">{theory.mainstreamScience}</p>
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-sans text-xs text-slate-400 leading-normal border-t border-slate-900/40">
                  <strong className="text-[10px] font-mono text-cyan-400 font-semibold block uppercase tracking-wider mb-1">Evidence Analysis:</strong>
                  {theory.evidenceAnalysis}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
