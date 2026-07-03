import React, { useState } from 'react';
import { 
  Home, 
  Orbit, 
  Compass, 
  Radio, 
  HelpCircle, 
  Calendar, 
  Eye, 
  Download, 
  Globe, 
  Menu, 
  X,
  ChevronRight,
  Sparkles,
  Image,
  Heart
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home Portal', icon: Home, category: 'Main' },
    { id: 'support', label: 'Support & Donate', icon: Heart, category: 'Main' },
    { id: 'solarsystem', label: 'Solar System Sandbox', icon: Orbit, category: 'Interactive' },
    { id: 'blackhole', label: 'Black Hole Sandbox', icon: Orbit, category: 'Interactive' },
    { id: 'cosmicweb', label: 'Cosmic Web Portal', icon: Compass, category: 'Interactive' },
    { id: 'planets', label: 'Celestial Bodies', icon: Globe, category: 'Interactive' },
    { id: 'nebulae', label: 'Nebulae & Clusters', icon: Sparkles, category: 'Interactive' },
    { id: 'realtime', label: 'Real-Time NASA Feeds', icon: Image, category: 'Interactive' },
    { id: 'cosmos', label: 'The Deep Cosmos', icon: Compass, category: 'Encyclopedia' },
    { id: 'missions', label: 'Space Missions', icon: Radio, category: 'Encyclopedia' },
    { id: 'alienlife', label: 'Exobiology & SETI', icon: Sparkles, category: 'Scientific' },
    { id: 'conspiracies', label: 'Conspiracy Debunker', icon: HelpCircle, category: 'Scientific' },
    { id: 'skyviewer', label: 'Sky Viewer & Tools', icon: Eye, category: 'Interactive' },
    { id: 'blogger', label: 'Blogger Exporter', icon: Download, category: 'Developer' },
  ];

  const categories = ['Main', 'Interactive', 'Encyclopedia', 'Scientific', 'Developer'];

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Orbit className="h-6 w-6 text-cyan-400 animate-spin-slow" />
          <span className="font-mono font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            THE UNIVERSE
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 w-64 bg-slate-950/95 lg:bg-slate-950/60 backdrop-blur-xl border-r border-slate-900 z-40 transform transition-transform duration-300 ease-in-out flex flex-col justify-between pt-16 lg:pt-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Branding Section */}
        <div className="p-6 hidden lg:flex items-center gap-3 border-b border-slate-900/50">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md animate-pulse"></div>
            <Orbit className="h-7 w-7 text-cyan-400 relative z-10" />
          </div>
          <div>
            <h1 className="font-mono text-base font-bold tracking-widest text-slate-100">
              THE UNIVERSE
            </h1>
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider">
              NASA CORE V.2.6
            </span>
          </div>
        </div>

        {/* Navigation Categories */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {categories.map((category) => {
            const items = menuItems.filter(item => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category} className="space-y-1">
                <h3 className="px-3 text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-widest">
                  {category}
                </h3>
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`nav-btn-${item.id}`}
                        onClick={() => {
                          setActiveTab(item.id);
                          setIsOpen(false);
                        }}
                        className={`
                          w-full flex items-center justify-between px-3 py-2 rounded-lg font-mono text-xs tracking-wide transition-all group
                          ${isActive 
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/40 border border-transparent'
                          }
                        `}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`h-4 w-4 transition-transform ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                          <span>{item.label}</span>
                        </div>
                        <ChevronRight className={`h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-900/50 bg-slate-950/40 font-mono text-[9px] text-slate-500 space-y-1">
          <div>COSMIC COORDINATES:</div>
          <div className="text-cyan-400 font-semibold tracking-wider">RA 18h 36m / DEC +38°</div>
          <div className="text-slate-600">STARDATE: 2026.184</div>
        </div>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 lg:hidden"
        ></div>
      )}
    </>
  );
}
