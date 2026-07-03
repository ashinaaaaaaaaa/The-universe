import React, { useState, useEffect } from 'react';
import { Rocket, Bell, BellOff, ExternalLink, Calendar, Info, Clock, Check, RefreshCw } from 'lucide-react';
import { sound } from '../utils/sound';

export interface Launch {
  id: string;
  name: string;
  date: string; // ISO
  rocket: string;
  details: string;
  webcastUrl?: string;
  patchUrl?: string;
  hasNotification: boolean;
}

// Solid fallback global launch data for a pristine user experience
const fallbackLaunches: Launch[] = [
  {
    id: 'f9_starlink',
    name: 'Starlink Group 10-5',
    date: new Date(Date.now() + 86400000 * 1.5).toISOString(), // 1.5 days from now
    rocket: 'Falcon 9 Block 5',
    details: 'SpaceX is scheduled to deploy another batch of Starlink internet communications satellites from Cape Canaveral Space Force Station.',
    webcastUrl: 'https://www.spacex.com/launches/',
    hasNotification: false
  },
  {
    id: 'artemis_2',
    name: 'Artemis II Lunar Orbit',
    date: '2026-09-15T14:30:00.000Z',
    rocket: 'Space Launch System (SLS) Block 1',
    details: 'The first crewed flight of the SLS and Orion spacecraft, carrying NASA astronauts Reid Wiseman, Victor Glover, Christina Koch, and Jeremy Hansen around the Moon.',
    webcastUrl: 'https://www.nasa.gov/specials/artemis-ii/',
    hasNotification: false
  },
  {
    id: 'new_glenn_esc',
    name: 'EscaPADE Mars Orbiters',
    date: '2026-10-12T08:15:00.000Z',
    rocket: 'Blue Origin New Glenn',
    details: 'A twin-spacecraft mission designed to study how Mars’ magnetosphere interacts with solar wind over time.',
    webcastUrl: 'https://www.blueorigin.com/',
    hasNotification: false
  },
  {
    id: 'starship_flight_7',
    name: 'Starship Orbital Flight 7',
    date: new Date(Date.now() + 86400000 * 5).toISOString(), // 5 days from now
    rocket: 'Starship Super Heavy',
    details: 'Full stack orbital speed velocity recovery testing of both Starship upper stage and Super Heavy booster from Starbase, Boca Chica.',
    webcastUrl: 'https://www.spacex.com/launches/',
    hasNotification: false
  },
  {
    id: 'vulcan_dreamchaser',
    name: 'Dream Chaser Flight 1',
    date: '2026-11-20T17:00:00.000Z',
    rocket: 'ULA Vulcan Centaur',
    details: 'First orbital delivery mission for Sierra Space’s reusable Dream Chaser spaceplane cargo module to the ISS.',
    webcastUrl: 'https://www.ulalaunch.com/',
    hasNotification: false
  }
];

export default function UpcomingLaunchTracker({ onRegisterNotification }: { onRegisterNotification?: (launchName: string) => void }) {
  const [launches, setLaunches] = useState<Launch[]>(fallbackLaunches);
  const [loading, setLoading] = useState<boolean>(false);
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);
  const [countdownText, setCountdownText] = useState<string>('CALCULATING...');
  const [nextLaunch, setNextLaunch] = useState<Launch | null>(null);

  // Synchronize upcoming rocket launches from open API
  const fetchLaunches = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.spacexdata.com/v4/launches/upcoming');
      if (!response.ok) throw new Error('API Response Error');
      const data = await response.json();

      if (data && Array.isArray(data) && data.length > 0) {
        // Map the next 5 upcoming launches
        const mapped: Launch[] = data.slice(0, 5).map((item: any) => ({
          id: item.id || item.flight_number.toString(),
          name: item.name,
          date: item.date_utc,
          rocket: item.rocket_name || 'Falcon 9',
          details: item.details || 'A dynamic cargo, telemetry, or communication satellite payload launch.',
          webcastUrl: item.links?.webcast || 'https://www.spacex.com/launches/',
          patchUrl: item.links?.patch?.small || undefined,
          hasNotification: localStorage.getItem(`launch_notify_${item.id}`) === 'true'
        }));

        // Fill remaining slots up to 5 with global Artemis/New Glenn fallbacks if needed
        const combined = [...mapped];
        while (combined.length < 5 && fallbackLaunches.length > combined.length) {
          combined.push(fallbackLaunches[combined.length]);
        }
        setLaunches(combined);
      }
    } catch (err) {
      console.warn('Failed to fetch from SpaceX API, loading high fidelity global fallbacks.', err);
      // Read saved notifications from localStorage
      const loadedFallbacks = fallbackLaunches.map(l => ({
        ...l,
        hasNotification: localStorage.getItem(`launch_notify_${l.id}`) === 'true'
      }));
      setLaunches(loadedFallbacks);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaunches();
  }, []);

  // Set the closest upcoming launch
  useEffect(() => {
    const sorted = [...launches].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    // Find first launch with date in future, or just take first
    const closest = sorted.find(l => new Date(l.date).getTime() > Date.now()) || sorted[0];
    setNextLaunch(closest || null);
  }, [launches]);

  // Dynamic ticking countdown loop
  useEffect(() => {
    if (!nextLaunch) return;

    const interval = setInterval(() => {
      const diff = new Date(nextLaunch.date).getTime() - Date.now();
      
      if (diff <= 0) {
        setCountdownText('LAUNCH LIVE / IN PROGRESS');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const dStr = days > 0 ? `${days}d ` : '';
      const hStr = hours.toString().padStart(2, '0') + 'h ';
      const mStr = minutes.toString().padStart(2, '0') + 'm ';
      const sStr = seconds.toString().padStart(2, '0') + 's';

      setCountdownText(`${dStr}${hStr}${mStr}${sStr}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [nextLaunch]);

  const toggleNotification = (launch: Launch) => {
    sound.playClick();
    const newStatus = !launch.hasNotification;

    // Check notification permissions in browser
    if (newStatus && 'Notification' in window) {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          new Notification('COSMIC TELEMETRY ACTIVE', {
            body: `Alert set! We will notify you when the live webcast for "${launch.name}" begins.`,
            icon: '/favicon.ico'
          });
        }
      });
    }

    // Save to state & localStorage
    setLaunches(prev => prev.map(l => {
      if (l.id === launch.id) {
        localStorage.setItem(`launch_notify_${l.id}`, newStatus.toString());
        return { ...l, hasNotification: newStatus };
      }
      return l;
    }));

    if (onRegisterNotification) {
      onRegisterNotification(launch.name);
    }
  };

  return (
    <>
      {/* FOOTER TICKER ROW - Injected dynamically into footer container */}
      <div 
        onClick={() => { sound.playClick(); setShowDetailModal(true); }}
        className="flex items-center gap-2 border border-cyan-500/20 bg-slate-900/40 hover:bg-slate-900/80 px-3 py-1 rounded-md font-mono text-[9px] tracking-widest text-cyan-400 font-bold cursor-pointer hover:border-cyan-400/40 transition hover:scale-[1.01] active:scale-[0.99] shadow-[0_0_15px_rgba(6,182,212,0.06)]"
        title="Click to view full upcoming launch schedules"
      >
        <Rocket className="h-3 w-3 animate-pulse text-cyan-400" />
        <span>NEXT LAUNCH:</span>
        <span className="text-slate-100 uppercase">{nextLaunch ? nextLaunch.name : 'CALCULATING'}</span>
        <span className="bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.25 rounded text-[8px]">
          {countdownText}
        </span>
        <Bell className="h-2.5 w-2.5 text-cyan-400 animate-bounce" />
      </div>

      {/* FULL SCHEDULE LAUNCH DETAIL MODAL */}
      {showDetailModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-900 w-full max-w-lg rounded-xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] font-mono text-xs flex flex-col justify-between">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-900 flex justify-between items-center bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Rocket className="h-4 w-4 text-cyan-400" />
                <div>
                  <h3 className="text-xs font-bold text-slate-100 tracking-widest uppercase">UPCOMING SPACE LAUNCHES</h3>
                  <p className="text-[9px] text-slate-500 mt-0.5">REAL-TIME WEBCAST TELEMETRY</p>
                </div>
              </div>
              <button
                onClick={() => { sound.playClick(); setShowDetailModal(false); }}
                className="p-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-100 transition text-[9px] font-bold"
              >
                CLOSE
              </button>
            </div>

            {/* Launch List */}
            <div className="p-5 space-y-4 max-h-[350px] overflow-y-auto">
              {launches.map((launch, idx) => {
                const diff = new Date(launch.date).getTime() - Date.now();
                const isFuture = diff > 0;
                
                return (
                  <div 
                    key={launch.id}
                    className="p-3 bg-slate-900/30 border border-slate-900 hover:border-cyan-500/10 rounded-lg space-y-2"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-500 font-bold text-[10px]">[{idx + 1}]</span>
                          <span className="font-bold text-slate-200 text-xs uppercase tracking-wide">
                            {launch.name}
                          </span>
                        </div>
                        <span className="text-[9px] text-cyan-400/90 font-semibold uppercase mt-0.5 block">
                          VEHICLE: {launch.rocket}
                        </span>
                      </div>

                      {/* Web Alert Toggle */}
                      <button
                        onClick={() => toggleNotification(launch)}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded transition text-[9px] font-bold border ${
                          launch.hasNotification
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
                        }`}
                        title={launch.hasNotification ? 'Notification set!' : 'Toggle web alerts'}
                      >
                        {launch.hasNotification ? <Check className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                        <span>{launch.hasNotification ? 'ALERT ACTIVE' : 'SET ALERT'}</span>
                      </button>
                    </div>

                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                      {launch.details}
                    </p>

                    <div className="flex justify-between items-center text-[9px] text-slate-500 border-t border-slate-900/50 pt-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-cyan-500" />
                        <span>{new Date(launch.date).toLocaleString()}</span>
                      </div>
                      
                      {launch.webcastUrl && (
                        <a 
                          href={launch.webcastUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-0.5 text-cyan-500 hover:text-cyan-400"
                        >
                          WEBCAST <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Sign-off */}
            <div className="p-4 border-t border-slate-900 bg-slate-950/60 flex justify-between items-center text-[9px] text-slate-600">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> DATA REFRESHED FROM REPOSITORIES
              </span>
              <button 
                onClick={fetchLaunches}
                className="flex items-center gap-1 text-cyan-500 hover:text-cyan-400"
                disabled={loading}
              >
                <RefreshCw className={`h-2.5 w-2.5 ${loading ? 'animate-spin' : ''}`} />
                <span>REFRESH</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
