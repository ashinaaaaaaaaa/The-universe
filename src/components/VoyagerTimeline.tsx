import React, { useState } from 'react';
import { Radio, Music, Volume2, Globe, Sparkles, MapPin, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { sound } from '../utils/sound';

interface Milestone {
  id: string;
  year: string;
  title: string;
  sub: string;
  description: string;
  trackName: string;
  trackLabel: string;
  trackDetails: string;
  coordinates: string;
}

const voyagerMilestones: Milestone[] = [
  {
    id: 'launch',
    year: '1977',
    title: 'Twin Launch Escape',
    sub: 'August 20 & September 5, 1977',
    description: 'Voyager 1 and 2 depart Earth from Cape Canaveral atop Titan IIIE-Centaur rockets, entering heliocentric transfer orbits bound for the outer solar system.',
    trackName: 'launch',
    trackLabel: '🔊 The Sounds of Earth (Thunder & Storm)',
    trackDetails: 'Procedural white-noise engine rumble overlaying resonance swept storm frequencies.',
    coordinates: 'DISTANCE: 0.000015 Light Years'
  },
  {
    id: 'jupiter',
    year: '1979',
    title: 'Jupiter Grand Encounter',
    sub: 'March & July 1979',
    description: 'Closest approach reveals active sulfur volcanism on moon Io, ice-cracks on Europa, and the magnificent turbulent storms of Jupiter’s Great Red Spot.',
    trackName: 'whale',
    trackLabel: '🔊 Humpback Whale Sonar Chants',
    trackDetails: 'High-frequency pitch sweep whistle modeling marine cetacean acoustic signals.',
    coordinates: 'DISTANCE: 0.00008 Light Years'
  },
  {
    id: 'saturn',
    year: '1980',
    title: 'Saturn Ring Navigation',
    sub: 'November 1980 & August 1981',
    description: 'Sailing through Saturn’s complex ring gaps, discovering hundreds of ringlets and photographing Titan’s opaque nitrogen-methane atmosphere.',
    trackName: 'bach',
    trackLabel: '🔊 Brandenburg Concerto No. 2 (Bach)',
    trackDetails: 'Synthesized classical C-major arpeggiator run mimicking the golden copper record grooves.',
    coordinates: 'DISTANCE: 0.00015 Light Years'
  },
  {
    id: 'heliopause',
    year: '2012',
    title: 'Interstellar Boundary Crossing',
    sub: 'August 25, 2012 (V1) & November 2018 (V2)',
    description: 'Crossing the Heliopause—the outer boundary of the Sun’s magnetosphere—entering the cold, pristine interstellar medium of our Milky Way Galaxy.',
    trackName: 'rock',
    trackLabel: '🔊 Johnny B. Goode Guitar Riff',
    trackDetails: 'Rapid pentatonic scale double-beep synthesizer licks inspired by Chuck Berry.',
    coordinates: 'DISTANCE: 0.0022 Light Years'
  },
  {
    id: 'paleblue',
    year: '1990',
    title: 'The Pale Blue Dot Portrait',
    sub: 'February 14, 1990',
    description: 'Looking backwards from a record distance of 6 billion kilometers, Voyager 1 captures the final portrait of Earth as a lonely, fragile speck of blue light.',
    trackName: 'greetings',
    trackLabel: '🔊 Universal Greetings from Earth',
    trackDetails: 'Cascading major chime frequencies modeling spoken international greetings.',
    coordinates: 'DISTANCE: 6.0 Billion Kilometers'
  }
];

export default function VoyagerTimeline() {
  const [activeMilestone, setActiveMilestone] = useState<string>(voyagerMilestones[0].id);

  const playGoldenRecordSnippet = (trackName: string) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      
      if (trackName === 'launch') {
        const bufferSize = ctx.sampleRate * 1.5;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(60, now);
        filter.frequency.exponentialRampToValueAtTime(280, now + 1.2);
        
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        
        noise.start(now);
        noise.stop(now + 1.5);
      }
      else if (trackName === 'whale') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.35);
        osc.frequency.setValueAtTime(1400, now + 0.4);
        osc.frequency.exponentialRampToValueAtTime(550, now + 1.05);
        
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now);
        osc.stop(now + 1.15);
      }
      else if (trackName === 'bach') {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.12);
          
          gain.gain.setValueAtTime(0.008, now + idx * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.22);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.12);
          osc.stop(now + idx * 0.12 + 0.25);
        });
      }
      else if (trackName === 'rock') {
        const riffs = [392, 440, 466, 494, 587, 587, 659];
        riffs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(700, now);
          
          gain.gain.setValueAtTime(0.006, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.14);
          
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.15);
        });
      }
      else if (trackName === 'greetings') {
        const pitches = [440, 554.37, 659.25, 880];
        pitches.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.18);
          
          gain.gain.setValueAtTime(0.012, now + idx * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.18 + 0.5);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now + idx * 0.18);
          osc.stop(now + idx * 0.18 + 0.6);
        });
      }
    } catch {
      // Audio context blocked
    }
  };

  return (
    <div className="bg-slate-900/10 border border-slate-900 p-6 rounded-xl space-y-6">
      
      {/* Title block */}
      <div className="flex items-center gap-3 border-b border-slate-900/60 pb-4">
        <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <Radio className="h-5 w-5 text-amber-500 animate-pulse" />
        </div>
        <div>
          <h3 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-widest">
            VOYAGER 1 & 2 TRANS-STELLAR MISSION TIMELINE
          </h3>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5">
            Hover over milestones to listen to synthesized recordings of the Voyager Golden Record.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start font-mono text-xs">
        
        {/* Milestones Left Vertical Track */}
        <div className="md:col-span-4 relative pl-5 border-l border-slate-900 space-y-6 py-2">
          {voyagerMilestones.map((ms) => {
            const isActive = activeMilestone === ms.id;
            return (
              <div 
                key={ms.id}
                onMouseEnter={() => {
                  setActiveMilestone(ms.id);
                  playGoldenRecordSnippet(ms.trackName);
                }}
                className="relative cursor-pointer group"
              >
                {/* Active indicator dot */}
                <div className={`
                  absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full border border-slate-950 transition-all duration-300
                  ${isActive ? 'bg-amber-500 scale-125 shadow-[0_0_10px_#f59e0b]' : 'bg-slate-800 hover:bg-slate-600'}
                `}></div>

                <div className="space-y-1">
                  <span className={`text-[10px] font-bold ${isActive ? 'text-amber-400' : 'text-slate-500'}`}>
                    ★ YEAR {ms.year}
                  </span>
                  <p className={`text-xs font-bold transition-colors ${isActive ? 'text-slate-100' : 'text-slate-400 group-hover:text-slate-200'}`}>
                    {ms.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Milestone Detail Block */}
        <div className="md:col-span-8 bg-slate-950/60 p-5 border border-slate-900 rounded-xl space-y-4">
          {voyagerMilestones.map((ms) => {
            if (activeMilestone !== ms.id) return null;
            return (
              <motion.div 
                key={ms.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-900 pb-2.5 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">
                      MILESTONE SEC-0{voyagerMilestones.indexOf(ms) + 1}
                    </span>
                    <h4 className="text-sm font-black text-slate-100 uppercase tracking-wide">
                      {ms.title}
                    </h4>
                    <span className="text-[9px] text-slate-500 block font-semibold">
                      {ms.sub}
                    </span>
                  </div>

                  <div className="bg-slate-900 px-2.5 py-1 rounded border border-slate-850 text-[9px] text-slate-400 text-right">
                    <span className="text-slate-600 block text-[8px]">GALACTIC VECTOR</span>
                    {ms.coordinates}
                  </div>
                </div>

                {/* Description */}
                <p className="text-[11px] font-sans text-slate-300 leading-relaxed">
                  {ms.description}
                </p>

                {/* Golden Record Interactive Player Card */}
                <div 
                  onMouseEnter={() => playGoldenRecordSnippet(ms.trackName)}
                  className="bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/10 hover:border-amber-500/20 p-3.5 rounded-lg transition-colors flex items-center justify-between group/audio cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500 group-hover/audio:animate-bounce">
                      <Music className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-amber-500 block uppercase">
                        {ms.trackLabel}
                      </span>
                      <p className="text-[9px] text-slate-500 font-sans leading-relaxed mt-0.5">
                        {ms.trackDetails}
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={(e) => { e.stopPropagation(); playGoldenRecordSnippet(ms.trackName); }}
                    className="p-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover/audio:text-amber-300 rounded-lg text-[9px] font-bold flex items-center gap-1 hover:scale-105 active:scale-95 transition"
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>PLAY</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
