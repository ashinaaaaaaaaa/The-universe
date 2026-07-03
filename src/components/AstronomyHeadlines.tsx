import React, { useState, useEffect, useRef } from 'react';
import { Radio, ExternalLink, RefreshCw, ChevronUp, ChevronDown, Clock, Newspaper } from 'lucide-react';

interface FeedItem {
  title: string;
  pubDate: string;
  link: string;
  description: string;
  thumbnail: string;
  source: string;
}

const FALLBACK_NEWS: FeedItem[] = [
  {
    title: "James Webb Telescope Unmasks Cosmic Dust Clouds of Orion",
    pubDate: "2026-07-01 14:20:00",
    link: "https://webbtelescope.org/",
    description: "The high-precision near-infrared cameras of the JWST have penetrated the dense molecular dust curtains of the Orion Trapezium cluster, revealing hundreds of newborn stellar cores and protoplanetary accretion disks in unprecedented sharpness.",
    thumbnail: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80",
    source: "JWST Science Center"
  },
  {
    title: "Perseverance Rover Extracts Ancient Carbonate Samples in Jezero Delta",
    pubDate: "2026-06-28 09:15:00",
    link: "https://mars.nasa.gov/perseverance/",
    description: "NASA's Perseverance Mars Rover has successfully drilled and hermetically sealed its 24th core sample from a siltstone block in the ancient lakebed. Initial spectrometer analyses indicate a high concentration of mineral carbonates, suggesting a long-lived wet habitat.",
    thumbnail: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=300&q=80",
    source: "JPL Mars Science Division"
  },
  {
    title: "Artemis III Crew Cabin Flight Simulation Tests Completed",
    pubDate: "2026-06-25 18:45:00",
    link: "https://www.nasa.gov/artemis",
    description: "Astronauts at the Johnson Space Center successfully executed a 72-hour simulated orbital insertion and lunar descent profile using the updated Orion spacecraft environmental systems, clearing a critical threshold for human landing certification.",
    thumbnail: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=300&q=80",
    source: "NASA Kennedy Space Center"
  },
  {
    title: "Europa Clipper High-Gain Antenna Deployed for Long-Range Comm",
    pubDate: "2026-06-22 11:30:00",
    link: "https://europa.nasa.gov/",
    description: "The flight operations team successfully activated the secondary deployment motors of the 3-meter wide high-gain dish antenna on Europa Clipper. This high-frequency link will be essential to beam down multi-spectral ice-penetrating radar data during Jupiter encounters.",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80",
    source: "NASA Deep Space Network"
  },
  {
    title: "VLT Discovers Intermediate-Mass Black Hole in Sagittarius Cluster",
    pubDate: "2026-06-19 16:10:00",
    link: "https://www.eso.org/",
    description: "Using high-angular-resolution stellar velocity mapping, astronomers utilizing the Very Large Telescope (VLT) have identified a dormant black hole approximately 8,200 times the mass of the Sun situated at the core of a nearby globular cluster.",
    thumbnail: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=300&q=80",
    source: "European Southern Observatory"
  }
];

export default function AstronomyHeadlines() {
  const [news, setNews] = useState<FeedItem[]>(FALLBACK_NEWS);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState<boolean>(true);

  const fetchFeeds = async () => {
    setLoading(true);
    try {
      // Use the free rss2json service to bypass CORS
      const nasaRss = "https://www.nasa.gov/feed/";
      const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(nasaRss)}`;
      
      const res = await fetch(proxyUrl);
      const data = await res.json();
      
      if (data.status === 'ok' && Array.isArray(data.items) && data.items.length > 0) {
        const formatted: FeedItem[] = data.items.map((item: any) => ({
          title: item.title,
          pubDate: item.pubDate || new Date().toISOString(),
          link: item.link,
          description: item.description?.replace(/<[^>]*>/g, '').slice(0, 200) + '...' || '',
          thumbnail: item.thumbnail || item.enclosure?.link || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80",
          source: "NASA Direct Feed"
        }));
        setNews(formatted);
        setIsLive(true);
      } else {
        setNews(FALLBACK_NEWS);
        setIsLive(false);
      }
    } catch (err) {
      console.warn("RSS parsing failed, loading fallback NASA/JWST bulletin database.", err);
      setNews(FALLBACK_NEWS);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeds();
  }, []);

  // Automatic teleprompter scrolling simulation
  useEffect(() => {
    if (!autoScroll || loading) return;

    const interval = setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      // Slower increment scroll loop
      const maxScroll = container.scrollHeight - container.clientHeight;
      if (container.scrollTop >= maxScroll - 1) {
        container.scrollTop = 0; // Wrap back to the top
      } else {
        container.scrollTop += 0.8;
      }
    }, 45); // Smooth FPS scroll rate

    return () => clearInterval(interval);
  }, [autoScroll, loading]);

  const scrollUp = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop -= 80;
    }
  };

  const scrollDown = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop += 80;
    }
  };

  return (
    <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-5 space-y-4 max-w-5xl mx-auto">
      {/* Header telemetry info bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-900/60 pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isLive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isLive ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          </div>
          <span className="text-slate-400 font-bold tracking-wider flex items-center gap-1">
            <Radio className="h-3.5 w-3.5 text-cyan-400" />
            NASA MISSION COMMAND FEED
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-500 uppercase">{isLive ? 'LIVE NETWORK MODE' : 'FALLBACK CACHED BULLETIN'}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Pause scroll toggle */}
          <button 
            onClick={() => setAutoScroll(!autoScroll)}
            className={`px-2 py-0.5 rounded text-[8px] tracking-wider transition border ${
              autoScroll 
                ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' 
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            {autoScroll ? 'AUTO-SCROLL ON' : 'AUTO-SCROLL PAUSED'}
          </button>

          <button 
            onClick={fetchFeeds}
            disabled={loading}
            className="p-1 text-slate-500 hover:text-slate-300 disabled:opacity-40 transition"
            title="Refresh news feed"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main scrolling card viewport */}
      <div className="relative group/scroller">
        {/* Scroll action overlay navigators */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-20 opacity-0 group-hover/scroller:opacity-100 transition-opacity">
          <button 
            onClick={scrollUp}
            className="p-1.5 bg-slate-950/90 border border-slate-800 rounded-lg hover:text-cyan-400 text-slate-400 transition"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button 
            onClick={scrollDown}
            className="p-1.5 bg-slate-950/90 border border-slate-800 rounded-lg hover:text-cyan-400 text-slate-400 transition"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable list container */}
        <div 
          ref={scrollContainerRef}
          onMouseEnter={() => setAutoScroll(false)}
          onMouseLeave={() => setAutoScroll(true)}
          className="h-[280px] overflow-y-auto pr-3 space-y-3.5 scroll-smooth scrollbar-thin scrollbar-track-slate-950/40 scrollbar-thumb-slate-900"
        >
          {loading && news.length === 0 ? (
            <div className="h-full flex items-center justify-center font-mono text-xs text-slate-500 gap-2">
              <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
              RETRIEVING LATEST MISSION BULLETINS...
            </div>
          ) : (
            news.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-slate-950/50 hover:bg-slate-950/90 border border-slate-900/60 p-4 rounded-lg flex flex-col sm:flex-row gap-4 transition-all duration-300 hover:border-cyan-500/20 group"
              >
                {/* Thumb/Vector space holder */}
                <div className="w-full sm:w-20 sm:h-20 shrink-0 rounded-lg overflow-hidden border border-slate-900 bg-slate-900/30">
                  <img 
                    src={item.thumbnail} 
                    alt="News thumbnail" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback image source on load error
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80";
                    }}
                  />
                </div>

                {/* Text section */}
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-500">
                    <span className="text-cyan-400/90 uppercase font-semibold">{item.source}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-600" />
                      {item.pubDate}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold font-mono text-slate-200 group-hover:text-cyan-400 transition-colors leading-tight uppercase">
                    {item.title}
                  </h4>

                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-1.5 flex">
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 border border-cyan-500/10 hover:border-cyan-500/30 bg-cyan-500/5 px-2 py-0.5 rounded font-bold"
                    >
                      OPEN SATELLITE RELEASE
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
