import React, { useState } from 'react';
import { spaceMissionsData } from '../data';
import { SpaceMissionData } from '../types';
import VoyagerTimeline from './VoyagerTimeline';
import { 
  Rocket, 
  MapPin, 
  Calendar, 
  Compass, 
  Award, 
  Info, 
  Radio, 
  CheckCircle2,
  ListOrdered
} from 'lucide-react';

export default function SpaceMissions() {
  const [selectedMission, setSelectedMission] = useState<SpaceMissionData>(spaceMissionsData[0]);

  // Combine some extra static mission data for quick selection to satisfy all requested ones
  const extraMissions: Partial<SpaceMissionData>[] = [
    {
      id: 'apollo11',
      name: 'Apollo 11',
      launchDate: 'July 16, 1969',
      launchVehicle: 'Saturn V',
      launchLocation: 'Kennedy Space Center, USA',
      builder: 'Boeing / North American Aviation',
      launcher: 'NASA',
      objectives: [
        'Perform a manned lunar landing and return safely to Earth.',
        'Collect scientific samples of lunar soil and rock.',
        'Deploy scientific instrumentation packages on the lunar surface.'
      ],
      timeline: [
        { date: 'Jul 16, 1969', event: 'Launched into Earth Orbit' },
        { date: 'Jul 20, 1969', event: 'Eagle lunar module lands at Sea of Tranquility' },
        { date: 'Jul 21, 1969', event: 'Neil Armstrong becomes first human to step on the Moon' },
        { date: 'Jul 24, 1969', event: 'Pacific Ocean splashdown and recovery' }
      ],
      distanceTraveled: 'Over 1,500,000 km',
      currentLocation: 'Retired (Command module at Smithsonian Museum)',
      achievements: [
        'First crewed landing on another celestial body.',
        'Returned 21.5 kg of lunar soil samples.',
        'Proven space engineering capabilities, uniting global television audiences.'
      ],
      facts: [
        'The Apollo lunar lander computer had 100,000 times less computing power than a modern smartphone.',
        'Neil Armstrong had to take semi-manual control of the module to land safely, dodging a boulder field with only 25 seconds of fuel remaining.'
      ],
      status: 'completed'
    },
    {
      id: 'hubble',
      name: 'Hubble Space Telescope',
      launchDate: 'April 24, 1990',
      launchVehicle: 'Space Shuttle Discovery',
      launchLocation: 'Kennedy Space Center, USA',
      builder: 'Lockheed Martin / Perkin-Elmer',
      launcher: 'NASA / ESA',
      objectives: [
        'Explore the universe in ultraviolet, visible, and near-infrared light from orbit.',
        'Determine the exact expansion rate of the universe (Hubble constant).',
        'Study galactic formations, stellar life cycles, and planetary atmospheres.'
      ],
      timeline: [
        { date: 'Apr 1990', event: 'Launched into low Earth orbit' },
        { date: 'Dec 1993', event: 'First servicing mission: COSTAR mirrors installed to fix aberration' },
        { date: 'May 2009', event: 'Fifth and final space shuttle servicing mission' }
      ],
      distanceTraveled: 'Over 6 billion km in orbit',
      currentLocation: 'Low Earth Orbit (540 km altitude)',
      achievements: [
        'Determined the expansion rate and exact age of the universe (13.8B years).',
        'Captured the famous Deep Field images revealing thousands of primordial galaxies.',
        'Confirmed supermassive black holes lie at the center of virtually all galaxies.'
      ],
      facts: [
        'Hubble has completed over 1.5 million science observations since 1990.',
        'When first launched, the main mirror had a microscopic aberration of 1/50th the width of a human hair, causing blurred images until repaired.'
      ],
      status: 'active'
    },
    {
      id: 'perseverance',
      name: 'Perseverance Rover',
      launchDate: 'July 30, 2020',
      launchVehicle: 'Atlas V-541',
      launchLocation: 'Cape Canaveral, USA',
      builder: 'Jet Propulsion Laboratory (JPL)',
      launcher: 'NASA',
      objectives: [
        'Search for signs of ancient microbial life in Jezero Crater.',
        'Collect rock and soil cores to store on the Martian surface for future return.',
        'Test oxygen generation from Martian carbon dioxide (MOXIE).'
      ],
      timeline: [
        { date: 'Jul 2020', event: 'Launched' },
        { date: 'Feb 2021', event: 'Landed at Jezero Crater via sky crane maneuver' },
        { date: 'Apr 2021', event: 'Ingenuity Helicopter performs first motorized flight on Mars' }
      ],
      distanceTraveled: 'Over 27 km on Mars surface',
      currentLocation: 'Jezero Crater, Mars',
      achievements: [
        'Successfully collected and sealed 20+ pristine rock and dust cores.',
        'Successfully flew the Ingenuity helicopter 72 times on another world.',
        'Produced real breathable oxygen directly from Martian atmosphere using MOXIE.'
      ],
      facts: [
        'Perseverance carries a small fragment of Wright Brothers aircraft fabric under the solar panels of its helicopter twin, Ingenuity.',
        'Its robotic arm contains a laser-induced spectroscopic scanner called SHERLOC.'
      ],
      status: 'active'
    },
    {
      id: 'iss',
      name: 'International Space Station (ISS)',
      launchDate: 'November 20, 1998',
      launchVehicle: 'Proton-K / Space Shuttle',
      launchLocation: 'Baikonur, Kazakhstan & KSC, USA',
      builder: 'Boeing / Roscosmos / ESA / JAXA',
      launcher: 'NASA / Roscosmos / ESA / JAXA / CSA',
      objectives: [
        'Provide a permanent, orbital microgravity laboratory for science experiments.',
        'Test long-duration physiological effects of spaceflight on humans.',
        'Serve as a testing ground for technologies bound for the Moon and Mars.'
      ],
      timeline: [
        { date: 'Nov 1998', event: 'First Zarya module launched by Russian Proton rocket' },
        { date: 'Nov 2000', event: 'Expedition 1 arrives; start of continuous human residency' },
        { date: 'Feb 2011', event: 'Station construction largely completed with final shuttle flights' }
      ],
      distanceTraveled: 'Over 13 billion km in orbit',
      currentLocation: 'Low Earth Orbit (420 km altitude)',
      achievements: [
        'Over 25 years of continuous, uninterrupted human habitation in space.',
        'Hosted over 3,000 scientific experiments from researchers in 100+ countries.',
        'Advanced water recycling, bone density therapies, and cold atom laboratory physics.'
      ],
      facts: [
        'The ISS travels at a speed of 27,600 km/h, orbiting Earth once every 90 minutes.',
        'Astronauts on the ISS witness 16 sunrises and sunsets every single day.'
      ],
      status: 'active'
    }
  ];

  // Access combining dataset
  const activeMissions = [...spaceMissionsData, ...extraMissions] as SpaceMissionData[];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5">
        <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Rocket className="text-cyan-400" />
          SPACE MISSION DATABASE
        </h2>
        <p className="text-xs text-slate-400 font-mono">
          Explore historical human and robotic explorations from Earth to the heliopause.
        </p>
      </div>

      {/* Grid Layout: left list, right detail */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Missions Selection panel */}
        <div className="space-y-2 bg-slate-950/40 p-4 border border-slate-900 rounded-xl h-fit lg:col-span-1">
          <h3 className="px-2 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-3">SELECT MISSION PROFILE</h3>
          <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
            {activeMissions.map((m) => {
              const isSelected = selectedMission.id === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMission(m)}
                  className={`
                    w-full text-left px-3 py-2 rounded-lg font-mono text-xs transition border flex items-center justify-between
                    ${isSelected 
                      ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                      : 'bg-slate-900/10 border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/40'
                    }
                  `}
                >
                  <span>{m.name}</span>
                  <span className={`text-[9px] uppercase px-1.5 py-0.25 rounded font-semibold ${m.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-slate-900 text-slate-500'}`}>
                    {m.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mission Details Panel */}
        <div className="lg:col-span-3 bg-slate-950/40 border border-slate-900 rounded-xl p-6 space-y-6">
          
          {/* Headline box */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <Radio className="h-5 w-5 text-cyan-400 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-mono font-bold text-slate-100 uppercase tracking-wider">{selectedMission.name}</h3>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">MISSION PROFILE ACTIVE</span>
              </div>
            </div>

            {/* Current Coordinates indicator */}
            <div className="bg-slate-900/60 p-2 border border-slate-900 rounded-lg text-right font-mono text-[10px]">
              <span className="text-slate-500 block">CURRENT SECTOR</span>
              <span className="text-slate-200 font-bold">{selectedMission.currentLocation}</span>
            </div>
          </div>

          {/* Mission Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">LAUNCH DATA</span>
              <div className="text-slate-200 font-bold mt-1 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                {selectedMission.launchDate}
              </div>
            </div>

            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">LAUNCH VEHICLE</span>
              <div className="text-slate-200 font-bold mt-1 flex items-center gap-1">
                <Rocket className="h-3.5 w-3.5 text-cyan-400" />
                {selectedMission.launchVehicle}
              </div>
            </div>

            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">LAUNCH SITE</span>
              <div className="text-slate-200 font-bold mt-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {selectedMission.launchLocation}
              </div>
            </div>

            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">CONSTRUCTED BY</span>
              <div className="text-slate-200 font-bold mt-1">{selectedMission.builder}</div>
            </div>

            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">OPERATING ENTITY</span>
              <div className="text-slate-200 font-bold mt-1">{selectedMission.launcher}</div>
            </div>

            <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900">
              <span className="text-slate-500 block text-[9px]">DISTANCE TRAVELED</span>
              <div className="text-cyan-400 font-bold mt-1 flex items-center gap-1">
                <Compass className="h-3.5 w-3.5 text-cyan-400" />
                {selectedMission.distanceTraveled}
              </div>
            </div>
          </div>

          {/* Objectives & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            <div className="space-y-3">
              <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                Primary Objectives
              </h4>
              <ul className="space-y-2 text-xs font-sans text-slate-300 leading-relaxed">
                {selectedMission.objectives.map((obj, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="text-cyan-500 font-mono font-bold mt-0.5">0{idx+1}.</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4 w-4 text-cyan-400" />
                Scientific Achievements
              </h4>
              <ul className="space-y-2 text-xs font-sans text-slate-300 leading-relaxed">
                {selectedMission.achievements.map((ach, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="text-emerald-500 font-mono font-bold mt-0.5">✓</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Vertical Timeline logs */}
          <div className="border-t border-slate-900 pt-5 space-y-3">
            <h4 className="font-mono text-xs text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
              <ListOrdered className="h-4 w-4" />
              MISSION TIMELINE LOGS
            </h4>
            
            <div className="relative pl-4 border-l border-slate-900/80 space-y-4">
              {selectedMission.timeline.map((item, idx) => (
                <div key={idx} className="relative space-y-0.5">
                  <div className="absolute -left-[20.5px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 border border-slate-950"></div>
                  <span className="font-mono text-[9px] font-bold text-cyan-400">{item.date}</span>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trivia facts block */}
          <div className="bg-slate-900/40 p-4 border border-slate-900 rounded-xl">
            <h4 className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
              <Info className="h-3.5 w-3.5" />
              MISSION RECORD FACTS
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400 font-sans leading-relaxed">
              {selectedMission.facts.map((fact, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span className="text-cyan-400 font-bold font-mono text-[10px]">•</span>
                  <span>"{fact}"</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      <VoyagerTimeline />
    </div>
  );
}
