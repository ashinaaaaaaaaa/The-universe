import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { planetsData } from '../data';
import { PlanetData } from '../types';

const PLANET_IMAGES: { [key: string]: string } = {
  sun: 'https://images.unsplash.com/photo-1614314107204-d720d03722a1?auto=format&fit=crop&w=400&h=250&q=80',
  mercury: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=400&h=250&q=80',
  venus: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?auto=format&fit=crop&w=400&h=250&q=80',
  earth: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=400&h=250&q=80',
  moon: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=400&h=250&q=80',
  mars: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=400&h=250&q=80',
  jupiter: 'https://images.unsplash.com/photo-1630839437035-dac17da580d0?auto=format&fit=crop&w=400&h=250&q=80',
  saturn: 'https://images.unsplash.com/photo-1614314107204-d720d03722a1?auto=format&fit=crop&w=400&h=250&q=80',
  uranus: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=400&h=250&q=80',
  neptune: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&h=250&q=80'
};

const MOON_IMAGES: { [key: string]: string } = {
  moon: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=400&h=250&q=80',
  phobos: 'https://images.unsplash.com/photo-1607969892445-351932a8298d?auto=format&fit=crop&w=400&h=250&q=80',
  deimos: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?auto=format&fit=crop&w=400&h=250&q=80',
  io: 'https://images.unsplash.com/photo-1630839437035-dac17da580d0?auto=format&fit=crop&w=400&h=250&q=80',
  europa: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&h=250&q=80',
  ganymede: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?auto=format&fit=crop&w=400&h=250&q=80',
  callisto: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=400&h=250&q=80',
  titan: 'https://images.unsplash.com/photo-1614314107204-d720d03722a1?auto=format&fit=crop&w=400&h=250&q=80',
  enceladus: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=400&h=250&q=80',
  mimas: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=400&h=250&q=80',
  titania: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&h=250&q=80',
  oberon: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?auto=format&fit=crop&w=400&h=250&q=80',
  triton: 'https://images.unsplash.com/photo-1630839437035-dac17da580d0?auto=format&fit=crop&w=400&h=250&q=80'
};
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Info, 
  Scale, 
  Calendar, 
  Gauge, 
  Rocket, 
  ArrowRightLeft,
  ChevronRight,
  Orbit,
  X
} from 'lucide-react';
import GravitySimulationLab from './GravitySimulationLab';

// Procedural Moon Tracker calculations and SVGs
function getMoonPhaseNameAndPath(moonAngle: number, planetAngle: number) {
  let diff = (moonAngle - planetAngle) % (2 * Math.PI);
  if (diff < 0) diff += 2 * Math.PI;
  const pct = (1 + Math.cos(diff)) / 2;
  const sector = Math.round((diff / (2 * Math.PI)) * 8) % 8;
  switch (sector) {
    case 0: return { name: "Full Moon", pct, icon: "full" };
    case 1: return { name: "Waning Gibbous", pct, icon: "waning-gibbous" };
    case 2: return { name: "Third Quarter", pct, icon: "third-quarter" };
    case 3: return { name: "Waning Crescent", pct, icon: "waning-crescent" };
    case 4: return { name: "New Moon", pct, icon: "new" };
    case 5: return { name: "Waxing Crescent", pct, icon: "waxing-crescent" };
    case 6: return { name: "First Quarter", pct, icon: "first-quarter" };
    case 7: return { name: "Waxing Gibbous", pct, icon: "waxing-gibbous" };
    default: return { name: "New Moon", pct, icon: "new" };
  }
}

function renderMoonPhaseSVG(icon: string) {
  switch (icon) {
    case "new":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case "waxing-crescent":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" stroke="#475569" strokeWidth="1" />
          <path d="M 16 2 A 14 14 0 0 1 16 30 A 7 14 0 0 1 16 2 Z" fill="#e2e8f0" />
        </svg>
      );
    case "first-quarter":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" />
          <path d="M 16 2 A 14 14 0 0 1 16 30 Z" fill="#e2e8f0" />
          <circle cx="16" cy="16" r="14" fill="none" stroke="#475569" strokeWidth="1" />
        </svg>
      );
    case "waxing-gibbous":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#e2e8f0" />
          <path d="M 16 2 A 7 14 0 0 1 16 30 A 14 14 0 0 1 16 2 Z" fill="#020617" />
          <circle cx="16" cy="16" r="14" fill="none" stroke="#475569" strokeWidth="1" />
        </svg>
      );
    case "full":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32" className="drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
          <circle cx="16" cy="16" r="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
        </svg>
      );
    case "waning-gibbous":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#e2e8f0" />
          <path d="M 16 2 A 14 14 0 0 1 16 30 A 7 14 0 0 1 16 2 Z" fill="#020617" />
          <circle cx="16" cy="16" r="14" fill="none" stroke="#475569" strokeWidth="1" />
        </svg>
      );
    case "third-quarter":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" />
          <path d="M 16 2 A 14 14 0 0 0 16 30 Z" fill="#e2e8f0" />
          <circle cx="16" cy="16" r="14" fill="none" stroke="#475569" strokeWidth="1" />
        </svg>
      );
    case "waning-crescent":
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" stroke="#475569" strokeWidth="1" />
          <path d="M 16 2 A 7 14 0 0 1 16 30 A 14 14 0 0 0 16 2 Z" fill="#e2e8f0" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#020617" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
  }
}

// Animated weight ticker for smooth rolling numerical transitions
function AnimatedWeightTicker({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 500; // ms transition duration
    const startVal = displayValue;
    const endVal = value;
    
    if (startVal === endVal) return;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing: easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (endVal - startVal) * ease;
      
      setDisplayValue(parseFloat(current.toFixed(1)));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    const frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);
  
  return <span className="font-mono text-3xl md:text-4xl font-black text-cyan-400 tracking-wider drop-shadow-[0_0_12px_rgba(34,211,238,0.25)]">{displayValue}</span>;
}

export default function SolarSystemExplorer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Animation State
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackerTick, setTrackerTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTrackerTick(t => t + 1);
    }, 150);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const [simSpeed, setSimSpeed] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData>(planetsData[3]); // Earth by default
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);

  // New interactive states for hover tooltips and overlay comparison modal
  const [hoverTooltip, setHoverTooltip] = useState<{
    x: number;
    y: number;
    name: string;
    radius: string;
    temp: string;
    atmosphere: string;
  } | null>(null);
  const [isModalComparisonOpen, setIsModalComparisonOpen] = useState<boolean>(false);
  const [modalCompareA, setModalCompareA] = useState<string>('earth');
  const [modalCompareB, setModalCompareB] = useState<string>('mars');

  // Moon tracking orbital angles ref
  const moonAnglesRef = useRef<Record<string, number>>({});

  // Camera Pan and Zoom Offset states
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [lightingMode, setLightingMode] = useState<'realistic' | 'schematic'>('realistic');
  const [selectedMoon, setSelectedMoon] = useState<{ name: string; info?: string } | null>(null);
  const [isComparingSideBySide, setIsComparingSideBySide] = useState(false);

  // Interaction refs for click-drag canvas panning
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const startPanRef = useRef({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  // Smooth camera interpolation controller flag
  const isResettingRef = useRef(false);

  // Calculator inputs
  const [weightInput, setWeightInput] = useState<number>(70);
  const [gravityCalcPlanetId, setGravityCalcPlanetId] = useState<string>('mars');
  const [ageInput, setAgeInput] = useState<number>(25);
  const [gravityMass, setGravityMass] = useState<number>(5.972); // x 10^24 kg (Earth)
  const [gravityRadius, setGravityRadius] = useState<number>(6371); // km (Earth)
  const [travelPlanetId, setTravelPlanetId] = useState<string>('mars');
  const [travelSpeed, setTravelSpeed] = useState<string>('rocket'); // 'rocket', 'fusion', 'light'

  // Planet comparison selections
  const [compareA, setCompareA] = useState<string>('earth');
  const [compareB, setCompareB] = useState<string>('mars');

  // Keep track of orbit angles in refs to make animation independent of react render loops
  const anglesRef = useRef<{ [key: string]: number }>({
    mercury: 0,
    venus: 0,
    earth: 0,
    mars: 0,
    jupiter: 0,
    saturn: 0,
    uranus: 0,
    neptune: 0,
  });

  // Orbital Radius scale-down factor for visual canvas layout (in pixels)
  const orbitRadii: { [key: string]: number } = {
    mercury: 50,
    venus: 80,
    earth: 110,
    mars: 145,
    jupiter: 195,
    saturn: 250,
    uranus: 300,
    neptune: 350,
  };

  const MOONS_TO_ANIMATE: Record<string, { name: string; orbitX: number; orbitY: number; speed: number; size: number; color: string }[]> = {
    earth: [
      { name: 'Luna', orbitX: 13, orbitY: 9, speed: 0.05, size: 1.4, color: '#e2e8f0' }
    ],
    mars: [
      { name: 'Phobos', orbitX: 9, orbitY: 6, speed: 0.07, size: 1.0, color: '#a1a1aa' },
      { name: 'Deimos', orbitX: 14, orbitY: 10, speed: 0.04, size: 0.8, color: '#cbd5e1' }
    ],
    jupiter: [
      { name: 'Io', orbitX: 11, orbitY: 8, speed: 0.08, size: 1.1, color: '#fef08a' },
      { name: 'Europa', orbitX: 15, orbitY: 11, speed: 0.06, size: 1.1, color: '#93c5fd' },
      { name: 'Ganymede', orbitX: 20, orbitY: 15, speed: 0.04, size: 1.5, color: '#e2e8f0' },
      { name: 'Callisto', orbitX: 25, orbitY: 19, speed: 0.03, size: 1.3, color: '#94a3b8' }
    ],
    saturn: [
      { name: 'Titan', orbitX: 15, orbitY: 11, speed: 0.05, size: 1.6, color: '#f59e0b' },
      { name: 'Rhea', orbitX: 20, orbitY: 15, speed: 0.04, size: 1.1, color: '#cbd5e1' },
      { name: 'Dione', orbitX: 25, orbitY: 19, speed: 0.03, size: 1.0, color: '#e2e8f0' }
    ]
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = 450;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2 + panX;
      const centerY = canvas.height / 2 + panY;

      // Draw starry galaxy noise background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Star particles
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      for (let i = 0; i < 60; i++) {
        const x = ((i * 37) + panX * 0.3) % canvas.width;
        const y = ((i * 23) + panY * 0.3) % canvas.height;
        // Keep within bounds
        const finalX = x < 0 ? canvas.width + x : x;
        const finalY = y < 0 ? canvas.height + y : y;
        ctx.fillRect(finalX, finalY, 1, 1);
      }

      // Draw the Sun at the center
      const sunGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 22 * zoom);
      sunGradient.addColorStop(0, '#fef08a');
      sunGradient.addColorStop(0.2, '#facc15');
      sunGradient.addColorStop(0.8, '#ca8a04');
      sunGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 26 * zoom, 0, Math.PI * 2);
      ctx.fill();

      // Loop over planets
      planetsData.forEach((planet) => {
        if (planet.id === 'sun' || planet.id === 'moon') return;

        const orbitRadius = orbitRadii[planet.id] * zoom;
        
        // Draw Orbit Line
        ctx.strokeStyle = selectedPlanet.id === planet.id 
          ? 'rgba(6, 182, 212, 0.3)' 
          : 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = selectedPlanet.id === planet.id ? 1.5 : 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Dynamic Trailing Light Effect (responsive to simulation speed)
        const trailCount = 18;
        const baseTrailAngle = 0.25 + simSpeed * 0.12; // trails farther behind at faster sim speeds
        
        // Update angle based on orbital speed
        if (isPlaying) {
          const delta = (planet.speed || 0.01) * simSpeed;
          anglesRef.current[planet.id] = (anglesRef.current[planet.id] || 0) + delta;
        }

        const angle = anglesRef.current[planet.id] || 0;
        const planetX = centerX + orbitRadius * Math.cos(angle);
        const planetY = centerY + orbitRadius * Math.sin(angle);

        ctx.save();
        for (let i = 0; i < trailCount; i++) {
          const ratio = i / trailCount; // 0 near planet, 1 at tail
          const alpha = (1 - ratio) * 0.28 * (selectedPlanet.id === planet.id ? 1.5 : 0.8);
          
          ctx.strokeStyle = planet.color;
          ctx.lineWidth = (selectedPlanet.id === planet.id ? 2.2 : 1.2) * (1 - ratio * 0.5) * zoom;
          ctx.globalAlpha = alpha;
          
          ctx.beginPath();
          const startArc = angle - (ratio * baseTrailAngle);
          const endArc = angle - (((i + 1) / trailCount) * baseTrailAngle);
          ctx.arc(centerX, centerY, orbitRadius, startArc, endArc, true);
          ctx.stroke();
        }
        ctx.restore();

        // Draw Planet Body
        const visualRadius = Math.max(3, planet.radiusScale * 0.7 * zoom);
        
        // Glow if active/selected
        if (selectedPlanet.id === planet.id) {
          ctx.shadowColor = planet.borderColor;
          ctx.shadowBlur = 15;
        } else {
          ctx.shadowBlur = 0;
        }

        if (lightingMode === 'realistic') {
          // Calculate angle from the sun (center) to the planet
          const dx = planetX - centerX;
          const dy = planetY - centerY;
          const angleToSun = Math.atan2(dy, dx);
          
          const grad = ctx.createLinearGradient(
            planetX - visualRadius * Math.cos(angleToSun),
            planetY - visualRadius * Math.sin(angleToSun),
            planetX + visualRadius * Math.cos(angleToSun),
            planetY + visualRadius * Math.sin(angleToSun)
          );
          grad.addColorStop(0, planet.color);
          grad.addColorStop(0.35, planet.color);
          grad.addColorStop(1, '#030712'); // Dark side away from Sun
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = planet.color;
        }

        ctx.beginPath();
        ctx.arc(planetX, planetY, visualRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0; // reset

        // Draw Rings for Saturn / Uranus
        if (planet.id === 'saturn') {
          ctx.strokeStyle = 'rgba(234, 179, 8, 0.4)';
          ctx.lineWidth = 2 * zoom;
          ctx.beginPath();
          ctx.ellipse(planetX, planetY, visualRadius * 2, visualRadius * 0.5, -0.2, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw Moons (Luna, Phobos, Deimos, Galilean Moons, Titan, etc.)
        const moons = MOONS_TO_ANIMATE[planet.id];
        if (moons) {
          moons.forEach((moon) => {
            const moonKey = `${planet.id}_${moon.name}`;
            if (isPlaying) {
              // Moons have orbital speeds scaled by simulation speed
              moonAnglesRef.current[moonKey] = (moonAnglesRef.current[moonKey] || 0) + moon.speed * 0.15 * simSpeed;
            }
            const moonAngle = moonAnglesRef.current[moonKey] || 0;

            // Elliptical orbital path scale
            const moonOrbitX = moon.orbitX * Math.max(0.6, zoom);
            const moonOrbitY = moon.orbitY * Math.max(0.6, zoom);

            const moonX = planetX + moonOrbitX * Math.cos(moonAngle);
            const moonY = planetY + moonOrbitY * Math.sin(moonAngle);

            // Draw moon orbit (elliptical, with slight tilt for realism)
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.ellipse(planetX, planetY, moonOrbitX, moonOrbitY, 0.15, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Draw Moon body
            ctx.fillStyle = moon.color;
            ctx.beginPath();
            ctx.arc(moonX, moonY, Math.max(0.5, moon.size * 0.7 * zoom), 0, Math.PI * 2);
            ctx.fill();

            // Label moon if zoomed in closely
            if (zoom > 1.3) {
              ctx.fillStyle = '#64748b';
              ctx.font = '7px monospace';
              ctx.fillText(moon.name, moonX + 3, moonY + 2);
            }
          });
        }

        // Label
        if (zoom > 0.6 || selectedPlanet.id === planet.id) {
          ctx.fillStyle = selectedPlanet.id === planet.id ? '#22d3ee' : '#94a3b8';
          ctx.font = '9px monospace';
          ctx.fillText(planet.name, planetX + visualRadius + 4, planetY + 3);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, simSpeed, zoom, selectedPlanet, panX, panY, lightingMode]);

  // Click on Canvas handles
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    const centerX = canvas.width / 2 + panX;
    const centerY = canvas.height / 2 + panY;

    // Find closest planet
    let closestPlanet: PlanetData | null = null;
    let minDistance = 10000;

    planetsData.forEach((planet) => {
      if (planet.id === 'sun' || planet.id === 'moon') return;
      const orbitRadius = orbitRadii[planet.id] * zoom;
      const angle = anglesRef.current[planet.id] || 0;
      const planetX = centerX + orbitRadius * Math.cos(angle);
      const planetY = centerY + orbitRadius * Math.sin(angle);

      const dist = Math.hypot(clickX - planetX, clickY - planetY);
      if (dist < minDistance && dist < 24) { // within 24px
        minDistance = dist;
        closestPlanet = planet;
      }
    });

    if (closestPlanet) {
      setSelectedPlanet(closestPlanet);
      setSelectedMoon(null); // clear sub-moon
    }
  };

  // Mouse event handlers for dragging on canvas
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isResettingRef.current) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    startPanRef.current = { x: panX, y: panY };
    dragDistanceRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      dragDistanceRef.current = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
      setPanX(startPanRef.current.x + dx);
      setPanY(startPanRef.current.y + dy);
      setHoverTooltip(null);
      setHoveredPlanet(null);
      return;
    }

    // Hover detection when NOT dragging
    const centerX = canvas.width / 2 + panX;
    const centerY = canvas.height / 2 + panY;

    let foundHovered: PlanetData | null = null;
    let hoverX = 0;
    let hoverY = 0;

    planetsData.forEach((planet) => {
      if (planet.id === 'sun' || planet.id === 'moon') return;
      const orbitRadius = orbitRadii[planet.id] * zoom;
      const angle = anglesRef.current[planet.id] || 0;
      const planetX = centerX + orbitRadius * Math.cos(angle);
      const planetY = centerY + orbitRadius * Math.sin(angle);

      const dist = Math.hypot(mouseX - planetX, mouseY - planetY);
      const visualRadius = Math.max(3, planet.radiusScale * 0.7 * zoom);
      const hoverThreshold = Math.max(14, visualRadius + 6); // detection bounds

      if (dist < hoverThreshold) {
        foundHovered = planet;
        hoverX = planetX;
        hoverY = planetY;
      }
    });

    if (foundHovered) {
      const p: PlanetData = foundHovered;
      setHoveredPlanet(p.id);
      setHoverTooltip({
        x: hoverX,
        y: hoverY,
        name: p.name,
        radius: p.size.radius,
        temp: p.size.temperature,
        atmosphere: p.atmosphere || 'Thin transient exosphere'
      });
    } else {
      setHoveredPlanet(null);
      setHoverTooltip(null);
    }
  };

  const handleMouseUpOrLeave = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = false;
    setHoverTooltip(null);
    setHoveredPlanet(null);
    // If user dragged very little, treat as a click to select a planet
    if (dragDistanceRef.current < 6) {
      handleCanvasClick(e);
    }
  };

  // Wheel event handler for zooming on canvas
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (isResettingRef.current) return;
    const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
    setZoom((prevZoom) => {
      const newZoom = prevZoom * zoomFactor;
      return Math.max(0.3, Math.min(2.5, newZoom));
    });
  };

  // Smooth camera interpolation animation resetting zoom/pan offsets
  const resetCamera = () => {
    if (isResettingRef.current) return;
    isResettingRef.current = true;
    
    const startZoom = zoom;
    const startPanX = panX;
    const startPanY = panY;
    const duration = 650; // ms
    const startTime = performance.now();
    
    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeInOutCubic
      const ease = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        
      setZoom(startZoom + (1 - startZoom) * ease);
      setPanX(startPanX + (0 - startPanX) * ease);
      setPanY(startPanY + (0 - startPanY) * ease);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        isResettingRef.current = false;
      }
    };
    
    requestAnimationFrame(animate);
  };

  // Calculator logic
  const getWeightOnPlanet = (p: PlanetData) => {
    let multiplier = 1;
    if (p.id === 'sun') multiplier = 28;
    else if (p.id === 'mercury') multiplier = 0.38;
    else if (p.id === 'venus') multiplier = 0.9;
    else if (p.id === 'earth') multiplier = 1;
    else if (p.id === 'moon') multiplier = 0.166;
    else if (p.id === 'mars') multiplier = 0.38;
    else if (p.id === 'jupiter') multiplier = 2.53;
    else if (p.id === 'saturn') multiplier = 1.06;
    else if (p.id === 'uranus') multiplier = 0.89;
    else if (p.id === 'neptune') multiplier = 1.14;
    return (weightInput * multiplier).toFixed(1);
  };

  const getAgeOnPlanet = (p: PlanetData) => {
    let yearRatio = 1;
    if (p.id === 'mercury') yearRatio = 0.24;
    else if (p.id === 'venus') yearRatio = 0.62;
    else if (p.id === 'earth') yearRatio = 1;
    else if (p.id === 'moon') yearRatio = 0.074; // cycles
    else if (p.id === 'mars') yearRatio = 1.88;
    else if (p.id === 'jupiter') yearRatio = 11.86;
    else if (p.id === 'saturn') yearRatio = 29.45;
    else if (p.id === 'uranus') yearRatio = 84.01;
    else if (p.id === 'neptune') yearRatio = 164.79;
    return (ageInput / yearRatio).toFixed(2);
  };

  // Custom Gravity escape calculator
  const calculateEscapeVelocity = () => {
    const G = 6.6743e-11;
    const m = gravityMass * 1e24; // kg
    const r = gravityRadius * 1000; // meters
    const escapeVel = Math.sqrt((2 * G * m) / r); // m/s
    const surfaceG = (G * m) / (r * r); // m/s^2
    return {
      escape: (escapeVel / 1000).toFixed(2), // km/s
      gravity: surfaceG.toFixed(2), // m/s^2
      earthRatio: (surfaceG / 9.81).toFixed(2)
    };
  };

  // Travel time calculator
  const calculateTravelTime = () => {
    const planetDistances: { [key: string]: number } = {
      mercury: 91700000,
      venus: 41400000,
      earth: 0,
      mars: 78300000,
      jupiter: 628700000,
      saturn: 1275000000,
      uranus: 2724000000,
      neptune: 4351100000,
    };

    const dist = planetDistances[travelPlanetId] || 78300000;
    let speedKmh = 1;
    
    if (travelSpeed === 'rocket') speedKmh = 28000; // chemical orbital escape speed
    else if (travelSpeed === 'voyager') speedKmh = 61200; // Voyager speed
    else if (travelSpeed === 'fusion') speedKmh = 1000000; // hypothetical continuous fusion
    else if (travelSpeed === 'light') speedKmh = 1079252848; // Speed of light

    const hours = dist / speedKmh;
    const days = hours / 24;
    const years = days / 365;

    if (travelSpeed === 'light') {
      const minutes = (dist / 300000) / 60;
      return `${minutes.toFixed(1)} minutes (Speed of Light)`;
    }

    if (years > 1) {
      return `${years.toFixed(1)} Earth Years (${days.toLocaleString(undefined, {maximumFractionDigits: 0})} days)`;
    }
    return `${days.toFixed(1)} Earth Days`;
  };

  // Selected planet comparison details
  const pA = planetsData.find(p => p.id === compareA) || planetsData[3];
  const pB = planetsData.find(p => p.id === compareB) || planetsData[5];

  return (
    <div className="space-y-8">
      {/* Simulation Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div>
          <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <Orbit className="text-cyan-400" />
            SOLAR SYSTEM SANDBOX
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Interactive scale-down orbital visualizer with real physical solvers.
          </p>
        </div>

        {/* Orbit Controls */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-950/80 border border-slate-900 px-3 py-1.5 rounded-lg font-mono text-xs">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 text-cyan-400 hover:text-white hover:bg-slate-900 rounded transition"
            title={isPlaying ? 'Pause Orbits' : 'Resume Orbits'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          
          <span className="text-slate-800 font-black">|</span>

          {/* Speed slider */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-bold">ORBIT SPEED:</span>
            <input 
              type="range" 
              min="0.1" 
              max="5" 
              step="0.1"
              value={simSpeed}
              onChange={(e) => setSimSpeed(parseFloat(e.target.value))}
              className="w-16 md:w-20 accent-cyan-400 cursor-pointer"
            />
            <span className="text-cyan-400 font-bold w-8 text-right">{simSpeed}x</span>
          </div>

          <span className="text-slate-800 font-black">|</span>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setZoom(Math.max(0.3, zoom - 0.15))}
              className="p-1 text-slate-400 hover:text-white hover:bg-slate-900 rounded transition"
              title="Zoom Out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="text-[10px] text-slate-500 font-bold">ZOOM:</span>
            <button 
              onClick={() => setZoom(Math.min(2.5, zoom + 0.15))}
              className="p-1 text-slate-400 hover:text-white hover:bg-slate-900 rounded transition"
              title="Zoom In"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-slate-800 font-black">|</span>

          {/* Reset Camera button */}
          <button 
            onClick={resetCamera}
            className="px-2 py-1 text-cyan-400 hover:text-white hover:bg-slate-900/60 border border-slate-900 rounded flex items-center gap-1 active:scale-95 transition text-[10px] font-bold uppercase tracking-wider"
            title="Restore Default Viewport Camera"
          >
            <RotateCcw className="h-3 w-3 text-cyan-400 animate-pulse" />
            <span>RESET CAMERA</span>
          </button>

          <span className="text-slate-800 font-black">|</span>

          {/* Lighting Mode toggle */}
          <div className="flex items-center gap-1 bg-slate-900/60 border border-slate-900 px-1.5 py-0.5 rounded font-mono text-[9px] text-slate-400">
            <span className="text-slate-500 font-bold uppercase">LIGHTING:</span>
            <button
              onClick={() => setLightingMode('realistic')}
              className={`px-1.5 py-0.5 rounded uppercase font-bold transition-all text-[8px] ${lightingMode === 'realistic' ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.15)] border border-cyan-500/30' : 'hover:text-slate-200'}`}
            >
              Realistic
            </button>
            <button
              onClick={() => setLightingMode('schematic')}
              className={`px-1.5 py-0.5 rounded uppercase font-bold transition-all text-[8px] ${lightingMode === 'schematic' ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.15)] border border-cyan-500/30' : 'hover:text-slate-200'}`}
            >
              Schematic
            </button>
          </div>

          <span className="text-slate-800 font-black">|</span>

          {/* Planet Compare button */}
          <button 
            onClick={() => setIsModalComparisonOpen(true)}
            className="px-2.5 py-1 text-purple-400 hover:text-white hover:bg-slate-900/60 border border-slate-900 rounded flex items-center gap-1.5 active:scale-95 transition text-[10px] font-bold uppercase tracking-wider bg-purple-500/5 shadow-[0_0_8px_rgba(168,85,247,0.1)]"
            title="Open Interactive Planet Comparison Matrix Modal"
          >
            <span>🔬 COMPARE PLANETS</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Planet Canvas Box */}
        <div className="lg:col-span-2 bg-slate-950/40 rounded-xl border border-slate-900/60 overflow-hidden flex flex-col">
          <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-900 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>🔴 ACTIVE SIMULATION: GRAVITATIONAL KINEMATICS</span>
            <span className="text-cyan-400 animate-pulse">● LIVE INTERACTIVE SCREEN</span>
          </div>
          
          <div className="relative flex-1 bg-slate-950">
            <canvas 
              ref={canvasRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              onWheel={handleWheel}
              className="block cursor-grab active:cursor-grabbing w-full h-[450px]"
            />

            {/* Real-Time Moon Tracker Overlay */}
            <div className="absolute top-3 right-3 z-10 w-52 bg-slate-950/90 backdrop-blur-md border border-slate-900 rounded-xl p-3.5 space-y-2.5 shadow-[0_0_20px_rgba(0,0,0,0.8)] pointer-events-auto max-h-[300px] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                <span className="font-mono text-[9px] font-bold tracking-widest text-cyan-400">🌙 MOON TRACKER</span>
                <span className="font-mono text-[8px] text-slate-500 uppercase font-bold">{selectedPlanet.name}</span>
              </div>
              
              {MOONS_TO_ANIMATE[selectedPlanet.id] && MOONS_TO_ANIMATE[selectedPlanet.id].length > 0 ? (
                <div className="space-y-1.5">
                  {MOONS_TO_ANIMATE[selectedPlanet.id].map((moon) => {
                    const moonKey = `${selectedPlanet.id}_${moon.name}`;
                    const moonAngle = moonAnglesRef.current[moonKey] || 0;
                    const planetAngle = anglesRef.current[selectedPlanet.id] || 0;
                    
                    const phase = getMoonPhaseNameAndPath(moonAngle, planetAngle);
                    
                    return (
                      <div key={moon.name} className="flex items-center justify-between gap-2 bg-slate-900/40 p-2 rounded-lg border border-slate-900/80 hover:border-slate-800 transition">
                        <div className="flex items-center gap-2">
                          <div className="shrink-0 flex items-center justify-center">
                            {renderMoonPhaseSVG(phase.icon)}
                          </div>
                          <div className="font-mono leading-tight">
                            <span className="text-[10px] text-slate-200 font-bold block">{moon.name}</span>
                            <span className="text-[7px] text-slate-500 font-bold uppercase">{phase.name}</span>
                          </div>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-[9px] text-cyan-400 font-bold block">{((phase.pct) * 100).toFixed(0)}%</span>
                          <span className="text-[6px] text-slate-500 font-bold">LIT</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="font-mono text-[9px] text-slate-600 text-center py-2 italic leading-relaxed">
                  No natural satellites detected in simulation orbit.
                </div>
              )}
            </div>
            
            {/* Overlay instruction */}
            <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur border border-slate-800/80 px-3 py-1.5 rounded-md font-mono text-[9px] text-slate-400 pointer-events-none flex flex-wrap gap-2.5">
              <span className="text-cyan-400 font-bold">Controls:</span>
              <span>• Click planet to inspect</span>
              <span>• Left-click & drag to Pan</span>
              <span>• Scroll mouse-wheel to Zoom</span>
            </div>

            {/* Interactive Hover Tooltip */}
            {hoverTooltip && (
              <div 
                className="absolute z-20 pointer-events-none bg-slate-950/90 backdrop-blur-md border border-cyan-500/30 rounded-lg p-3 text-slate-200 font-mono text-[10px] w-52 shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-100 ease-out"
                style={{ 
                  left: `${hoverTooltip.x + 15}px`, 
                  top: `${hoverTooltip.y - 20}px`,
                  transform: 'translateY(-50%)'
                }}
              >
                <div className="flex items-center gap-1.5 border-b border-cyan-500/20 pb-1.5 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="font-bold text-slate-100 uppercase tracking-widest text-[11px]">{hoverTooltip.name}</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-500">RADIUS:</span>
                    <span className="text-cyan-300 font-bold">{hoverTooltip.radius}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">TEMP:</span>
                    <span className="text-amber-400 font-bold">{hoverTooltip.temp}</span>
                  </div>
                  <div className="flex flex-col mt-1.5 border-t border-slate-900 pt-1">
                    <span className="text-slate-500 text-[8px] font-bold uppercase mb-0.5">ATMOSPHERE:</span>
                    <span className="text-slate-400 leading-normal font-sans text-[10px] italic">{hoverTooltip.atmosphere}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selected Planet Stats/Info Panel */}
        <div className="bg-slate-950/50 rounded-xl border border-slate-900 p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-900 pb-3">
              <div className="flex items-center gap-3">
                <span 
                  className="w-5 h-5 rounded-full block border shadow-lg"
                  style={{ backgroundColor: selectedPlanet.color, borderColor: selectedPlanet.borderColor }}
                />
                <div>
                  <h3 className="text-lg font-mono font-bold text-slate-100 uppercase tracking-widest">{selectedPlanet.name}</h3>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">{selectedPlanet.type}</span>
                </div>
              </div>

              {/* Quick Select Dropdown */}
              <select 
                value={selectedPlanet.id}
                onChange={(e) => {
                  const pObj = planetsData.find(x => x.id === e.target.value);
                  if (pObj) setSelectedPlanet(pObj);
                }}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-[10px] font-mono text-slate-300 focus:outline-none"
              >
                {planetsData.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* Real Snapshot Preview */}
            <div className="relative w-full h-36 rounded-lg overflow-hidden border border-slate-900 bg-slate-950 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMoon ? `moon-${selectedMoon.name}` : `planet-${selectedPlanet.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img 
                    src={selectedMoon ? (MOON_IMAGES[selectedMoon.name.toLowerCase()] || MOON_IMAGES.moon) : (PLANET_IMAGES[selectedPlanet.id] || PLANET_IMAGES.earth)} 
                    alt={selectedMoon ? `${selectedMoon.name} Satellite Photograph` : `${selectedPlanet.name} Real Satellite Photograph`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-90 hover:brightness-100 hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-slate-950/85 border border-slate-800 px-2 py-1 rounded-md text-[9px] font-mono text-cyan-400 tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>{selectedMoon ? `SATELLITE IMAGE: ${selectedMoon.name.toUpperCase()}` : `REAL SATELLITE PHOTO PREVIEW`}</span>
                  </div>
                  {selectedMoon && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedMoon(null); }}
                      className="absolute top-2 right-2 bg-slate-950/90 border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wide transition-all cursor-pointer shadow-lg z-20"
                    >
                      View Planet ⨯
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {selectedMoon ? `Close-up satellite observation snapshot of moon ${selectedMoon.name}, orbiting the planet ${selectedPlanet.name}. This view displays its surface geography and atmospheric visibility.` : selectedPlanet.overview}
            </p>

            <div className="border-t border-slate-900/60 pt-3 space-y-2 font-mono text-xs">
              <div className="flex justify-between py-1 border-b border-slate-950">
                <span className="text-slate-500">DIAMETER</span>
                <span className="text-slate-300 font-semibold">{selectedPlanet.size.diameter}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-950">
                <span className="text-slate-500">MASS</span>
                <span className="text-slate-300 font-semibold">{selectedPlanet.size.mass}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-950">
                <span className="text-slate-500">GRAVITY</span>
                <span className="text-slate-300 font-semibold">{selectedPlanet.size.gravity}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-950">
                <span className="text-slate-500">ROTATION</span>
                <span className="text-slate-300 font-semibold">{selectedPlanet.orbitRotation.rotationPeriod}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-950">
                <span className="text-slate-500">ORBIT PERIOD</span>
                <span className="text-slate-300 font-semibold text-cyan-400">{selectedPlanet.orbitRotation.orbitPeriod}</span>
              </div>
            </div>

            {selectedPlanet.moons.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Major Moons ({selectedPlanet.moons.length}) <span className="text-[9px] text-cyan-500 capitalize tracking-normal font-sans font-normal">(Click moon to view photos)</span></h4>
                <div className="flex flex-wrap gap-1">
                  {selectedPlanet.moons.map(moon => {
                    const isMoonSelected = selectedMoon?.name === moon.name;
                    return (
                      <button 
                        key={moon.name} 
                        onClick={() => setSelectedMoon(isMoonSelected ? null : { name: moon.name })}
                        className={`text-[9px] font-mono px-2 py-0.5 rounded cursor-pointer transition-all border ${
                          isMoonSelected 
                            ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.15)] font-bold' 
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                        }`}
                        title="View satellite image"
                      >
                        🌙 {moon.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-800/40">
            <h4 className="text-[10px] font-mono text-cyan-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1">
              <Info className="h-3 w-3" />
              Did you know?
            </h4>
            <p className="text-[11px] text-slate-400 leading-normal font-sans italic">
              "{selectedPlanet.facts[0]}"
            </p>
          </div>
        </div>
      </div>

      {/* Physics Solvers & Astronomy Calculators Section */}
      <div className="border-t border-slate-900 pt-8 space-y-6">
        <h3 className="text-md font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
          <Scale className="text-cyan-400 h-5 w-5" />
          ASTRONOMICAL CALCULATORS
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Calculator 1: Gravitational Interaction (Double-Width, Premium) */}
          <div className="lg:col-span-6 bg-slate-950/40 p-5 rounded-xl border border-slate-900 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-400">
                <Scale className="h-4.5 w-4.5" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Gravitational Interaction Lab</h4>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">
                Input your weight and select any celestial body to calculate your equivalent weight under different gravitational fields.
              </p>

              {/* Grid split inside card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* Inputs */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">YOUR EARTH WEIGHT:</label>
                    <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 focus-within:border-cyan-500/30 transition-all">
                      <input 
                        type="number" 
                        value={weightInput} 
                        onChange={(e) => setWeightInput(Math.max(1, parseInt(e.target.value) || 0))}
                        className="bg-transparent text-slate-200 text-xs font-mono w-full focus:outline-none"
                      />
                      <span className="text-[10px] text-cyan-400 font-bold">KG</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">TARGET WORLD:</label>
                    <select 
                      value={gravityCalcPlanetId} 
                      onChange={(e) => setGravityCalcPlanetId(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
                    >
                      {planetsData.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.type})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Animated Readout */}
                <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-lg flex flex-col justify-center items-center text-center space-y-2.5 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-20" style={{ backgroundColor: planetsData.find(x => x.id === gravityCalcPlanetId)?.color || '#22d3ee' }} />
                  
                  <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">EQUIVALENT WEIGHT</span>
                  
                  <div className="flex items-baseline gap-1 bg-slate-950/60 border border-slate-900/80 px-4 py-2 rounded-lg shadow-inner">
                    <AnimatedWeightTicker value={parseFloat(getWeightOnPlanet(planetsData.find(x => x.id === gravityCalcPlanetId)!))} />
                    <span className="text-xs font-mono font-bold text-slate-500">KG</span>
                  </div>

                  <div className="text-[9px] font-mono text-slate-400 leading-normal max-w-[160px] italic">
                    {(() => {
                      const activeP = planetsData.find(x => x.id === gravityCalcPlanetId)!;
                      let ratio = 1;
                      if (activeP.id === 'sun') ratio = 28;
                      else if (activeP.id === 'mercury') ratio = 0.38;
                      else if (activeP.id === 'venus') ratio = 0.9;
                      else if (activeP.id === 'earth') ratio = 1;
                      else if (activeP.id === 'moon') ratio = 0.166;
                      else if (activeP.id === 'mars') ratio = 0.38;
                      else if (activeP.id === 'jupiter') ratio = 2.53;
                      else if (activeP.id === 'saturn') ratio = 1.06;
                      else if (activeP.id === 'uranus') ratio = 0.89;
                      else if (activeP.id === 'neptune') ratio = 1.14;
                      
                      if (ratio > 1) {
                        return `Gravity is ${ratio}x stronger than Earth. You would feel significantly heavier!`;
                      } else if (ratio < 1) {
                        return `Gravity is only ${(ratio * 100).toFixed(0)}% of Earth's. You would leap with ease!`;
                      } else {
                        return "Earth baseline calibration metric (1.0g surface gravity).";
                      }
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator 2: Space Age Calculator */}
          <div className="lg:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-cyan-400">
                <Calendar className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Planetary Age Solver</h4>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">
                Your age calibrated to planet orbital periods.
              </p>
            </div>
            <div className="space-y-2 mt-3">
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded px-2.5 py-1">
                <input 
                  type="number" 
                  value={ageInput} 
                  onChange={(e) => setAgeInput(Math.max(1, parseInt(e.target.value) || 0))}
                  className="bg-transparent text-slate-200 text-xs font-mono w-full focus:outline-none"
                />
                <span className="text-[10px] text-slate-500 font-mono">EARTH YRS</span>
              </div>

              {/* Mini results */}
              <div className="space-y-1.5 font-mono text-[10px] pt-1">
                {['mercury', 'venus', 'mars', 'saturn'].map((pid) => {
                  const p = planetsData.find(x => x.id === pid)!;
                  return (
                    <div key={pid} className="flex justify-between text-slate-400">
                      <span>{p.name}:</span>
                      <span className="text-cyan-400 font-semibold">{getAgeOnPlanet(p)} orbits</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Calculator 3: Custom Gravity Simulator */}
          <div className="lg:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-cyan-400">
                <Gauge className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Escape & Gravity</h4>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">
                Calculate gravity and escape speed v_e.
              </p>
            </div>
            <div className="space-y-2.5 mt-3">
              <div>
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-0.5">
                  <span>MASS: {gravityMass} × 10²⁴ kg</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="100" 
                  step="0.5"
                  value={gravityMass} 
                  onChange={(e) => setGravityMass(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-0.5">
                  <span>RADIUS: {gravityRadius} km</span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="50000" 
                  step="100"
                  value={gravityRadius} 
                  onChange={(e) => setGravityRadius(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded accent-cyan-400"
                />
              </div>

              <div className="border-t border-slate-900 pt-2 space-y-1 font-mono text-[9px]">
                <div className="flex justify-between text-slate-400">
                  <span>SURFACE g:</span>
                  <span className="text-slate-200 font-bold">{calculateEscapeVelocity().gravity} m/s²</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>ESCAPE v:</span>
                  <span className="text-cyan-400 font-bold">{calculateEscapeVelocity().escape} km/s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator 4: Space Travel Simulator */}
          <div className="lg:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-cyan-400">
                <Rocket className="h-4 w-4" />
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Travel Time</h4>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">
                Transit duration from Earth.
              </p>
            </div>
            <div className="space-y-2 mt-3">
              <select 
                value={travelPlanetId} 
                onChange={(e) => setTravelPlanetId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded p-1 text-xs font-mono text-slate-300 focus:outline-none"
              >
                {planetsData.filter(x => x.id !== 'earth' && x.id !== 'sun' && x.id !== 'moon').map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>

              <select 
                value={travelSpeed} 
                onChange={(e) => setTravelSpeed(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded p-1 text-xs font-mono text-slate-300 focus:outline-none"
              >
                <option value="rocket">Apollo Chemical (28k km/h)</option>
                <option value="voyager">Voyager 1 (61.2k km/h)</option>
                <option value="fusion">Fusion (1M km/h)</option>
                <option value="light">Laser (Light Speed)</option>
              </select>

              <div className="border-t border-slate-900 pt-2 font-mono text-[10px]">
                <div className="text-slate-500 mb-0.5">TRANSIT DURATION:</div>
                <div className="text-cyan-400 font-bold text-[11px] leading-tight">{calculateTravelTime()}</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Gravity Simulation Lab */}
      <div className="border-t border-slate-900 pt-8">
        <GravitySimulationLab />
      </div>

      {/* Planet Comparison Section */}
      <div className="border-t border-slate-900 pt-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-md font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <ArrowRightLeft className="text-cyan-400 h-5 w-5" />
            CELESTIAL COMPARISON DECK
          </h3>
          
          <button 
            onClick={() => setIsComparingSideBySide(!isComparingSideBySide)}
            className={`px-3 py-1 rounded font-mono text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer border ${
              isComparingSideBySide 
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>{isComparingSideBySide ? '⨯ Close Comparison Split' : '⚡ Side-by-Side Size & Speed Comparison'}</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">
          {/* Planet A selector */}
          <div className="lg:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
            <div>
              <label className="text-[10px] font-mono text-slate-500 block mb-1">SELECT PRIMARY CELESTIAL BODY:</label>
              <select 
                value={compareA} 
                onChange={(e) => {
                  setCompareA(e.target.value);
                  setIsComparingSideBySide(true);
                }}
                className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
              >
                {planetsData.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2 font-mono text-[11px] pt-3">
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Radius:</span> <span className="text-slate-300 font-semibold">{pA.size.radius}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Surface Temp:</span> <span className="text-slate-300 font-semibold">{pA.size.temperature}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Orbit Period:</span> <span className="text-cyan-400 font-semibold">{pA.orbitRotation.orbitPeriod}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Surface Gravity:</span> <span className="text-slate-300 font-semibold">{pA.size.gravity}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1">
                <span>Physical Type:</span> <span className="text-slate-400 capitalize">{pA.type}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center text-slate-500 text-sm font-bold font-mono py-2 bg-slate-950/20 rounded-xl border border-slate-900/40">
            <div className="text-cyan-500/40 text-xl font-black">VS</div>
            <div className="text-[9px] text-slate-600 mt-1 uppercase tracking-wider">Comparative Ratio</div>
          </div>

          {/* Planet B selector */}
          <div className="lg:col-span-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
            <div>
              <label className="text-[10px] font-mono text-slate-500 block mb-1">SELECT SECONDARY CELESTIAL BODY:</label>
              <select 
                value={compareB} 
                onChange={(e) => {
                  setCompareB(e.target.value);
                  setIsComparingSideBySide(true);
                }}
                className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-xs font-mono text-slate-200 focus:outline-none"
              >
                {planetsData.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2 font-mono text-[11px] pt-3">
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Radius:</span> <span className="text-slate-300 font-semibold">{pB.size.radius}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Surface Temp:</span> <span className="text-slate-300 font-semibold">{pB.size.temperature}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Orbit Period:</span> <span className="text-cyan-400 font-semibold">{pB.orbitRotation.orbitPeriod}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1 border-b border-slate-950">
                <span>Surface Gravity:</span> <span className="text-slate-300 font-semibold">{pB.size.gravity}</span>
              </div>
              <div className="flex justify-between text-slate-500 py-1">
                <span>Physical Type:</span> <span className="text-slate-400 capitalize">{pB.type}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Extended Side-by-Side Interactive View */}
        <AnimatePresence>
          {isComparingSideBySide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden bg-slate-950/80 border border-cyan-500/20 rounded-2xl p-6 space-y-6"
            >
              {/* Header Info */}
              <div className="border-b border-slate-900 pb-3 flex flex-col md:flex-row justify-between gap-2">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">PHYSICAL SIDE-BY-SIDE ANALYZER</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Real proportional metrics scaled dynamically</p>
                </div>
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>SPEED RATIO:</span>
                  <span className="text-white font-bold">
                    {pA.speed > 0 && pB.speed > 0 ? (
                      pA.speed > pB.speed 
                        ? `${pA.name} orbits ${(pA.speed / pB.speed).toFixed(1)}x faster`
                        : `${pB.name} orbits ${(pB.speed / pA.speed).toFixed(1)}x faster`
                    ) : 'N/A'}
                  </span>
                </div>
              </div>

              {/* Visualized scaled sphere models */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-items-center py-6">
                
                {/* Visual A */}
                <div className="flex flex-col items-center space-y-4 w-full">
                  <div className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">{pA.name}</div>
                  <div className="relative w-44 h-44 rounded-xl bg-slate-950 border border-slate-900/60 flex items-center justify-center overflow-hidden">
                    {/* Size scale visualization */}
                    <div 
                      className="rounded-full shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-500 relative flex items-center justify-center overflow-hidden"
                      style={{ 
                        width: `${Math.max(16, (pA.radiusScale / Math.max(pA.radiusScale, pB.radiusScale)) * 130)}px`, 
                        height: `${Math.max(16, (pA.radiusScale / Math.max(pA.radiusScale, pB.radiusScale)) * 130)}px`,
                        border: `2.5px solid ${pA.borderColor}`,
                        backgroundColor: pA.color
                      }}
                    >
                      <img 
                        src={PLANET_IMAGES[pA.id] || PLANET_IMAGES.earth}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 scale-125"
                      />
                    </div>
                    
                    {/* Relative Orbit ring inside */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-36 h-36 border border-slate-900/40 rounded-full flex items-center justify-center">
                        {pA.speed > 0 && (
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: Math.max(2, 60 * (0.01 / pA.speed)), repeat: Infinity, ease: "linear" }}
                            className="w-full h-full relative"
                          >
                            <span 
                              className="absolute w-2 h-2 rounded-full top-0 left-1/2 -ml-1 shadow-lg"
                              style={{ backgroundColor: pA.color }}
                            />
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    Proportional Size: <span className="text-cyan-400 font-bold">{((pA.radiusScale / pB.radiusScale) * 100).toFixed(0)}%</span> of {pB.name}
                  </div>
                </div>

                {/* Visual B */}
                <div className="flex flex-col items-center space-y-4 w-full">
                  <div className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">{pB.name}</div>
                  <div className="relative w-44 h-44 rounded-xl bg-slate-950 border border-slate-900/60 flex items-center justify-center overflow-hidden">
                    {/* Size scale visualization */}
                    <div 
                      className="rounded-full shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-500 relative flex items-center justify-center overflow-hidden"
                      style={{ 
                        width: `${Math.max(16, (pB.radiusScale / Math.max(pA.radiusScale, pB.radiusScale)) * 130)}px`, 
                        height: `${Math.max(16, (pB.radiusScale / Math.max(pA.radiusScale, pB.radiusScale)) * 130)}px`,
                        border: `2.5px solid ${pB.borderColor}`,
                        backgroundColor: pB.color
                      }}
                    >
                      <img 
                        src={PLANET_IMAGES[pB.id] || PLANET_IMAGES.earth}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 scale-125"
                      />
                    </div>
                    
                    {/* Relative Orbit ring inside */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-36 h-36 border border-slate-900/40 rounded-full flex items-center justify-center">
                        {pB.speed > 0 && (
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: Math.max(2, 60 * (0.01 / pB.speed)), repeat: Infinity, ease: "linear" }}
                            className="w-full h-full relative"
                          >
                            <span 
                              className="absolute w-2 h-2 rounded-full top-0 left-1/2 -ml-1 shadow-lg"
                              style={{ backgroundColor: pB.color }}
                            />
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    Proportional Size: <span className="text-cyan-400 font-bold">{((pB.radiusScale / pA.radiusScale) * 100).toFixed(0)}%</span> of {pA.name}
                  </div>
                </div>

              </div>

              {/* Progress Bar Comparison Metric Matrix */}
              <div className="space-y-4 max-w-2xl mx-auto pt-2">
                
                {/* Metric 1: Radius scale */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>{pA.name}: {pA.radiusScale} scale units</span>
                    <span className="text-cyan-400 font-bold uppercase">RELATIVE RADIUS</span>
                    <span>{pB.name}: {pB.radiusScale} scale units</span>
                  </div>
                  <div className="h-2.5 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
                    <div 
                      className="h-full transition-all duration-500" 
                      style={{ 
                        width: `${(pA.radiusScale / (pA.radiusScale + pB.radiusScale)) * 100}%`,
                        backgroundColor: pA.color 
                      }} 
                    />
                    <div 
                      className="h-full transition-all duration-500" 
                      style={{ 
                        width: `${(pB.radiusScale / (pA.radiusScale + pB.radiusScale)) * 100}%`,
                        backgroundColor: pB.color 
                      }} 
                    />
                  </div>
                </div>

                {/* Metric 2: Orbital Velocity */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>{pA.name}: {pA.speed || 'N/A'} relative rad/s</span>
                    <span className="text-cyan-400 font-bold uppercase">ORBIT VELOCITY</span>
                    <span>{pB.name}: {pB.speed || 'N/A'} relative rad/s</span>
                  </div>
                  <div className="h-2.5 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
                    <div 
                      className="h-full transition-all duration-500" 
                      style={{ 
                        width: `${((pA.speed || 0.001) / ((pA.speed || 0.001) + (pB.speed || 0.001))) * 100}%`,
                        backgroundColor: pA.color 
                      }} 
                    />
                    <div 
                      className="h-full transition-all duration-500" 
                      style={{ 
                        width: `${((pB.speed || 0.001) / ((pA.speed || 0.001) + (pB.speed || 0.001))) * 100}%`,
                        backgroundColor: pB.color 
                      }} 
                    />
                  </div>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 🔬 Side-by-Side Comparison Matrix Modal */}
      <AnimatePresence>
        {isModalComparisonOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalComparisonOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-slate-950/90 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl flex flex-col z-10"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-900 bg-slate-950 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">🔭</span>
                  <h3 className="font-mono text-xs font-bold text-slate-100 uppercase tracking-widest">
                    CELESTIAL COMPARISON MATRIX
                  </h3>
                </div>
                <button 
                  onClick={() => setIsModalComparisonOpen(false)}
                  className="text-slate-400 hover:text-white transition p-1 rounded hover:bg-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Selectors Panel */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-slate-900/40 border-b border-slate-900">
                <div className="space-y-1">
                  <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase">CELESTIAL BODY A</label>
                  <select
                    value={modalCompareA}
                    onChange={(e) => setModalCompareA(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500/50"
                  >
                    {planetsData.map(p => (
                      <option key={`modal-a-${p.id}`} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase">CELESTIAL BODY B</label>
                  <select
                    value={modalCompareB}
                    onChange={(e) => setModalCompareB(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 font-mono text-xs text-slate-300 focus:outline-none focus:border-purple-500/50"
                  >
                    {planetsData.map(p => (
                      <option key={`modal-b-${p.id}`} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Comparison Contents (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {(() => {
                  const pA = planetsData.find(x => x.id === modalCompareA) || planetsData[3];
                  const pB = planetsData.find(x => x.id === modalCompareB) || planetsData[4];

                  const renderRow = (label: string, valA: string, valB: string) => {
                    return (
                      <div className="grid grid-cols-3 gap-4 py-2 border-b border-slate-900/60 items-center hover:bg-slate-900/10 transition-colors">
                        <div className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-wider">{label}</div>
                        <div className="font-mono text-xs text-slate-300 pr-2">{valA}</div>
                        <div className="font-mono text-xs text-slate-300 pl-2 border-l border-slate-900">{valB}</div>
                      </div>
                    );
                  };

                  return (
                    <div className="space-y-6">
                      {/* Profile Overview */}
                      <div className="grid grid-cols-3 gap-4 items-start pb-4 border-b border-slate-900">
                        <div className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">Classification & Summary</div>
                        <div className="space-y-1.5">
                          <span className="inline-block text-[8px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded uppercase">{pA.type}</span>
                          <p className="text-[11px] font-sans text-slate-400 leading-relaxed">{pA.overview}</p>
                        </div>
                        <div className="space-y-1.5 pl-4 border-l border-slate-900">
                          <span className="inline-block text-[8px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded uppercase">{pB.type}</span>
                          <p className="text-[11px] font-sans text-slate-400 leading-relaxed">{pB.overview}</p>
                        </div>
                      </div>

                      {/* Scientific Metrics Table */}
                      <div>
                        <h4 className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-3">PHYSICAL PROPERTIES</h4>
                        <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                          {renderRow('Diameter', pA.size.diameter, pB.size.diameter)}
                          {renderRow('Radius', pA.size.radius, pB.size.radius)}
                          {renderRow('Mass', pA.size.mass, pB.size.mass)}
                          {renderRow('Surface Gravity', pA.size.gravity, pB.size.gravity)}
                          {renderRow('Surface Temp', pA.size.temperature, pB.size.temperature)}
                        </div>
                      </div>

                      {/* Orbital Metrics Table */}
                      <div>
                        <h4 className="font-mono text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-3">ORBITAL KINEMATICS</h4>
                        <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                          {renderRow('Distance from Sun', `${pA.distanceFromSun} AU`, `${pB.distanceFromSun} AU`)}
                          {renderRow('Orbital Period', pA.orbitRotation.orbitPeriod, pB.orbitRotation.orbitPeriod)}
                          {renderRow('Rotation Period', pA.orbitRotation.rotationPeriod, pB.orbitRotation.rotationPeriod)}
                          {renderRow('Magnetic Field', pA.orbitRotation.magneticField || 'N/A', pB.orbitRotation.magneticField || 'N/A')}
                        </div>
                      </div>

                      {/* Geological & Atmospheric Metrics Table */}
                      <div>
                        <h4 className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-3">GEOLOGY & ATMOSPHERE</h4>
                        <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                          {renderRow('Atmosphere Type', pA.atmosphere || 'Thin transient exosphere', pB.atmosphere || 'Thin transient exosphere')}
                          {renderRow('Core Composition', pA.core || 'N/A', pB.core || 'N/A')}
                          {renderRow('Surface Profile', pA.surface || 'N/A', pB.surface || 'N/A')}
                          {renderRow('Weather Systems', pA.weather || 'No extreme weather systems', pB.weather || 'No extreme weather systems')}
                        </div>
                      </div>

                      {/* Moons and Missions */}
                      <div>
                        <h4 className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3">EXPLORATION & SATELLITES</h4>
                        <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3">
                          {renderRow('Moons', `${pA.moons?.length || 0} Satellites`, `${pB.moons?.length || 0} Satellites`)}
                          {renderRow('Space Missions', pA.missions?.join(', ') || 'None', pB.missions?.join(', ') || 'None')}
                        </div>
                      </div>

                      {/* Direct Analytical Differences Box */}
                      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl space-y-2">
                        <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                          <span>📊</span> COMPARATIVE ANALYSIS INSIGHT
                        </span>
                        <div className="text-[11px] font-sans text-slate-300 leading-relaxed space-y-1">
                          <p>
                            • <strong>Scale Relationship:</strong> The radius of <strong>{pA.name}</strong> is scaled to <strong>{pA.radiusScale}</strong> visual units compared to <strong>{pB.name}</strong> at <strong>{pB.radiusScale}</strong> visual units.
                          </p>
                          <p>
                            • <strong>Orbit Speed:</strong> <strong>{pA.name}</strong> has a relative orbital simulation speed of <strong>{pA.speed}</strong> while <strong>{pB.name}</strong> orbits at <strong>{pB.speed}</strong> units.
                          </p>
                          {pA.moons && pB.moons && (
                            <p>
                              • <strong>Moon Count Delta:</strong> <strong>{pA.name}</strong> possesses <strong>{pA.moons.length}</strong> cataloged moon(s) while <strong>{pB.name}</strong> possesses <strong>{pB.moons.length}</strong>.
                            </p>
                          )}
                        </div>
                      </div>

                    </div>
                  );
                })()}
              </div>

              {/* Footer / Action */}
              <div className="px-6 py-4 border-t border-slate-900 bg-slate-950 flex justify-end">
                <button 
                  onClick={() => setIsModalComparisonOpen(false)}
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-4 py-1.5 rounded-lg text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-all cursor-pointer"
                >
                  Dismiss Matrix
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
