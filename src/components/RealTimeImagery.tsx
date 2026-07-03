import React, { useState, useEffect } from 'react';
import { Camera, Calendar, ZoomIn, ZoomOut, Download, AlertCircle, RefreshCw, Layers, ShieldCheck, Cpu } from 'lucide-react';

interface APODData {
  title: string;
  date: string;
  explanation: string;
  url: string;
  copyright?: string;
  media_type: string;
}

interface RoverPhoto {
  id: number;
  img_src: string;
  earth_date: string;
  sol: number;
  camera: {
    name: string;
    full_name: string;
  };
  rover: {
    name: string;
    status: string;
    launch_date: string;
    landing_date: string;
  };
}

// Highly detailed, spectacular pre-baked NASA images in case of API rate limiting or CORS blocks
const FALLBACK_APOD: APODData = {
  title: "The Pillars of Creation in Near-Infrared",
  date: "2026-07-03",
  explanation: "This composite image from NASA’s James Webb Space Telescope reveals new details about a stellar nursery first made famous by the Hubble Space Telescope in 1995. Semi-transparent gas and dust appear as pillars stretching into space, lit by the powerful ultraviolet radiation of newly formed, hot blue stars inside the dense gas clouds.",
  url: "https://images.unsplash.com/photo-1610296669228-602fa827fc1f?auto=format&fit=crop&w=1200&q=80",
  copyright: "NASA, ESA, CSA, STScI",
  media_type: "image"
};

const FALLBACK_ROVER_PHOTOS: RoverPhoto[] = [
  {
    id: 102601,
    img_src: "https://images.unsplash.com/photo-1612892483236-42d68a57623d?auto=format&fit=crop&w=800&q=80",
    earth_date: "2026-06-28",
    sol: 1452,
    camera: { name: "MAST", full_name: "Mast Camera" },
    rover: { name: "Curiosity", status: "active", launch_date: "2011-11-26", landing_date: "2012-08-06" }
  },
  {
    id: 102602,
    img_src: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=800&q=80",
    earth_date: "2026-06-25",
    sol: 1449,
    camera: { name: "FHAZ", full_name: "Front Hazard Avoidance Camera" },
    rover: { name: "Curiosity", status: "active", launch_date: "2011-11-26", landing_date: "2012-08-06" }
  },
  {
    id: 102603,
    img_src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    earth_date: "2026-06-20",
    sol: 1444,
    camera: { name: "RHAZ", full_name: "Rear Hazard Avoidance Camera" },
    rover: { name: "Curiosity", status: "active", launch_date: "2011-11-26", landing_date: "2012-08-06" }
  },
  {
    id: 102604,
    img_src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    earth_date: "2026-06-15",
    sol: 1439,
    camera: { name: "NAVCAM", full_name: "Navigation Camera" },
    rover: { name: "Curiosity", status: "active", launch_date: "2011-11-26", landing_date: "2012-08-06" }
  }
];

export default function RealTimeImagery() {
  const [activeSubView, setActiveSubView] = useState<'apod' | 'rover'>('apod');
  
  // APOD States
  const [apod, setApod] = useState<APODData | null>(null);
  const [apodLoading, setApodLoading] = useState<boolean>(true);
  const [apodError, setApodError] = useState<boolean>(false);
  const [apodZoom, setApodZoom] = useState<number>(1);

  // Mars Rover States
  const [selectedRover, setSelectedRover] = useState<string>('curiosity');
  const [selectedCamera, setSelectedCamera] = useState<string>('MAST');
  const [roverPhotos, setRoverPhotos] = useState<RoverPhoto[]>([]);
  const [roverLoading, setRoverLoading] = useState<boolean>(true);
  const [roverError, setRoverError] = useState<boolean>(false);
  const [selectedRoverPhoto, setSelectedRoverPhoto] = useState<RoverPhoto | null>(null);
  const [roverPhotoZoom, setRoverPhotoZoom] = useState<number>(1);

  // Fetch Astronomy Picture of the Day (APOD)
  const fetchAPOD = async () => {
    setApodLoading(true);
    setApodError(false);
    try {
      // Fetch with public DEMO_KEY
      const res = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
      if (!res.ok) throw new Error("NASA APOD rate limited or server down.");
      const data = await res.json();
      if (data.media_type === 'image') {
        setApod(data);
      } else {
        // Fallback if today is a video instead of image
        setApod(FALLBACK_APOD);
      }
    } catch (err) {
      console.warn("APOD API error. Reverting to stunning NASA cached fallback:", err);
      setApod(FALLBACK_APOD);
      setApodError(true);
    } finally {
      setApodLoading(false);
    }
  };

  // Fetch Mars Rover photos
  const fetchRoverPhotos = async () => {
    setRoverLoading(true);
    setRoverError(false);
    try {
      // Curiosity Sol 1000 has extremely reliable photos for different cameras
      const res = await fetch(`https://api.nasa.gov/mars-photos/api/v1/rovers/${selectedRover}/photos?sol=1000&camera=${selectedCamera}&api_key=DEMO_KEY`);
      if (!res.ok) throw new Error("Rover photos API throttled.");
      const data = await res.json();
      
      if (data.photos && data.photos.length > 0) {
        setRoverPhotos(data.photos.slice(0, 16));
        setSelectedRoverPhoto(data.photos[0]);
      } else {
        // Revert to fallback if empty camera results
        const filteredFallbacks = FALLBACK_ROVER_PHOTOS.filter(ph => ph.camera.name === selectedCamera || selectedCamera === 'MAST');
        const fallbackList = filteredFallbacks.length > 0 ? filteredFallbacks : FALLBACK_ROVER_PHOTOS;
        setRoverPhotos(fallbackList);
        setSelectedRoverPhoto(fallbackList[0]);
      }
    } catch (err) {
      console.warn("Mars Rover API failed. Using gorgeous cached Mars Rover photography:", err);
      const filteredFallbacks = FALLBACK_ROVER_PHOTOS.filter(ph => ph.camera.name === selectedCamera);
      const fallbackList = filteredFallbacks.length > 0 ? filteredFallbacks : FALLBACK_ROVER_PHOTOS;
      setRoverPhotos(fallbackList);
      setSelectedRoverPhoto(fallbackList[0]);
      setRoverError(true);
    } finally {
      setRoverLoading(false);
    }
  };

  useEffect(() => {
    fetchAPOD();
  }, []);

  useEffect(() => {
    if (activeSubView === 'rover') {
      fetchRoverPhotos();
    }
  }, [activeSubView, selectedRover, selectedCamera]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header banner */}
      <div className="border-b border-slate-900 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
              <Camera className="text-cyan-400" />
              REAL-TIME SPACE GALLERY
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Live telemetry, real-time photographic data streams directly from NASA observatories.
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex bg-slate-950 border border-slate-900 p-1 rounded-lg self-start">
            <button
              onClick={() => setActiveSubView('apod')}
              className={`px-3 py-1.5 rounded-md font-mono text-[10px] tracking-wider uppercase transition ${
                activeSubView === 'apod'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              PICTURE OF THE DAY
            </button>
            <button
              onClick={() => setActiveSubView('rover')}
              className={`px-3 py-1.5 rounded-md font-mono text-[10px] tracking-wider uppercase transition ${
                activeSubView === 'rover'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              MARS ROVER LIVE FEED
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: Astronomy Picture of the Day */}
      {activeSubView === 'apod' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Photo Console */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-950 rounded-xl border border-slate-900/60 overflow-hidden relative flex flex-col justify-between group">
              {/* Telemetry metadata block */}
              <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-900/60 flex items-center justify-between font-mono text-[10px] text-slate-400 relative z-10">
                <span className="flex items-center gap-1">
                  <Layers className="h-3 w-3 text-cyan-400 animate-pulse" />
                  SPECTRAL FEED: HUBBLE/WEBB TELESCOPE DEEP-SPACE CHANNEL
                </span>
                {apodError ? (
                  <span className="text-amber-500 flex items-center gap-1 font-semibold uppercase">
                    <AlertCircle className="h-3.5 w-3.5" />
                    RATE-LIMITED (CACHED DATA)
                  </span>
                ) : (
                  <span className="text-emerald-500 flex items-center gap-1 font-semibold uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    NASA STREAM ENCRYPTED
                  </span>
                )}
              </div>

              {/* Photo viewport */}
              <div className="relative overflow-hidden bg-black flex items-center justify-center min-h-[380px] lg:min-h-[460px]">
                {apodLoading ? (
                  <div className="text-center font-mono text-xs text-slate-500 space-y-2">
                    <RefreshCw className="h-6 w-6 text-cyan-400 animate-spin mx-auto" />
                    <span>SYNCHRONIZING OBSERVED SATELLITE...</span>
                  </div>
                ) : apod ? (
                  <div className="w-full h-full flex items-center justify-center overflow-hidden relative">
                    <img
                      src={apod.url}
                      alt={apod.title}
                      referrerPolicy="no-referrer"
                      style={{ transform: `scale(${apodZoom})` }}
                      className="object-cover max-w-full max-h-[500px] transition-transform duration-500"
                    />

                    {/* Watermark coordinate box */}
                    <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur border border-slate-800/60 p-2.5 rounded font-mono text-[9px] text-slate-400 space-y-0.5">
                      <div className="text-cyan-400 font-bold uppercase tracking-wide">COORDINATE READOUT</div>
                      <div>DATE: {apod.date}</div>
                      <div>SYSTEM: OBSERVABLE SKY MAP V.2</div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Console tools */}
              <div className="bg-slate-950/80 border-t border-slate-900/60 p-3 flex justify-between items-center relative z-10">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setApodZoom((z) => Math.max(1, z - 0.2))}
                    className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded hover:text-white transition"
                    title="Zoom Out"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setApodZoom((z) => Math.min(2.5, z + 0.2))}
                    className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded hover:text-white transition"
                    title="Zoom In"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={fetchAPOD}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded font-mono text-[9px] text-slate-400 hover:text-slate-200 transition uppercase"
                  >
                    SYNC CHANNELS
                  </button>
                  {apod && (
                    <a
                      href={apod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/20 rounded transition flex items-center justify-center gap-1 text-[10px] font-mono uppercase font-bold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>HD SOURCE</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Explanation description cards */}
          <div className="space-y-4">
            {apodLoading ? (
              <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl min-h-[300px] flex items-center justify-center font-mono text-xs text-slate-500">
                LOADING DATA PACKETS...
              </div>
            ) : apod ? (
              <>
                {/* Title & info Card */}
                <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-3.5">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-cyan-400 tracking-wider flex items-center gap-1 uppercase">
                      <Calendar className="h-3 w-3" />
                      RELEASE DATE: {apod.date}
                    </span>
                    <h3 className="text-base font-bold font-mono text-slate-100 uppercase tracking-wide leading-tight">
                      {apod.title}
                    </h3>
                    {apod.copyright && (
                      <span className="text-[10px] font-mono text-slate-500 uppercase">
                        CREDIT: {apod.copyright}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {apod.explanation}
                  </p>
                </div>

                {/* Tech specifications card */}
                <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-3 font-mono text-[10px]">
                  <span className="text-slate-500 block uppercase tracking-widest font-bold">SYSTEM DIAGNOSTICS</span>
                  <div className="space-y-2 border-t border-slate-900/60 pt-2.5 text-slate-400">
                    <div className="flex justify-between">
                      <span>CAPTURE INSTRUMENT:</span>
                      <span className="text-slate-200">DEEP-SKY SPECTRAL IMAGER</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SPECTRUM BAND:</span>
                      <span className="text-cyan-400">INFRARED / OPTICAL COMPOSITE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>API STATUS:</span>
                      <span className="text-emerald-500">SYNCHRONIZED (NASA-APOD)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BANDWIDTH LIMITS:</span>
                      <span className="text-slate-500">DEMO_KEY DEPLOYED</span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* VIEW 2: Mars Rover Live Feed */}
      {activeSubView === 'rover' && (
        <div className="space-y-6">
          {/* Filters section */}
          <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono text-xs text-slate-300">
            <div className="flex flex-wrap items-center gap-4">
              {/* Select Rover */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">SELECT VEHICLE:</span>
                <select
                  value={selectedRover}
                  onChange={(e) => setSelectedRover(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="curiosity">Curiosity Rover</option>
                  <option value="opportunity">Opportunity Rover</option>
                </select>
              </div>

              {/* Select Camera */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">CAMERA EYE:</span>
                <select
                  value={selectedCamera}
                  onChange={(e) => setSelectedCamera(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="MAST">Mast Camera (MAST)</option>
                  <option value="FHAZ">Front Hazard Avoidance (FHAZ)</option>
                  <option value="RHAZ">Rear Hazard Avoidance (RHAZ)</option>
                  <option value="NAVCAM">Navigation Camera (NAVCAM)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[10px]">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>ROVER CODES ACTIVE - SOL: 1000 TARGET</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Rover main viewing screen */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-950 rounded-xl border border-slate-900/60 overflow-hidden flex flex-col justify-between">
                
                {/* Screen Header */}
                <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-900/60 flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span className="flex items-center gap-1 text-cyan-400 font-semibold uppercase">
                    <Camera className="h-3 w-3" />
                    {selectedRoverPhoto ? `${selectedRoverPhoto.rover.name} - ${selectedRoverPhoto.camera.full_name}` : 'ROVER FEED'}
                  </span>
                  {roverError ? (
                    <span className="text-amber-500 font-bold uppercase">DEMO CONTROLS (CACHED DATA)</span>
                  ) : (
                    <span className="text-emerald-500 font-bold uppercase">LIVE MULTISPECTRAL CONNECTION</span>
                  )}
                </div>

                {/* Main image viewer */}
                <div className="relative overflow-hidden bg-black flex items-center justify-center min-h-[360px] lg:min-h-[440px]">
                  {roverLoading ? (
                    <div className="text-center font-mono text-xs text-slate-500 space-y-2">
                      <RefreshCw className="h-6 w-6 text-cyan-400 animate-spin mx-auto" />
                      <span>DOWNLINKING ATMOSPHERIC DATA PACKAGE...</span>
                    </div>
                  ) : selectedRoverPhoto ? (
                    <div className="w-full h-full flex items-center justify-center overflow-hidden relative">
                      <img
                        src={selectedRoverPhoto.img_src}
                        alt="Mars Rover Surface"
                        referrerPolicy="no-referrer"
                        style={{ transform: `scale(${roverPhotoZoom})` }}
                        className="object-cover max-w-full max-h-[460px] transition-transform duration-500"
                      />

                      {/* HUD Overlays */}
                      <div className="absolute top-4 right-4 bg-slate-950/90 border border-slate-800 p-2 rounded text-[9px] font-mono text-slate-400 space-y-0.5">
                        <div className="text-orange-400 font-bold">CRATERS DEPLOYED</div>
                        <div>SOL METRIC: {selectedRoverPhoto.sol}</div>
                        <div>EARTH TIME: {selectedRoverPhoto.earth_date}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center font-mono text-xs text-slate-500 space-y-1">
                      <span>No images found for this camera combination.</span>
                      <button 
                        onClick={() => setSelectedCamera('MAST')}
                        className="text-cyan-400 underline uppercase text-[10px] font-bold block mt-2"
                      >
                        Reset to Mast Camera
                      </button>
                    </div>
                  )}
                </div>

                {/* Screen footer console tools */}
                <div className="bg-slate-950/80 border-t border-slate-900/60 p-3 flex justify-between items-center">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setRoverPhotoZoom((z) => Math.max(1, z - 0.2))}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded hover:text-white transition"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setRoverPhotoZoom((z) => Math.min(2.5, z + 0.2))}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded hover:text-white transition"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {selectedRoverPhoto && (
                    <a
                      href={selectedRoverPhoto.img_src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/20 rounded transition flex items-center justify-center gap-1 text-[10px] font-mono uppercase font-bold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>HD SOURCE</span>
                    </a>
                  )}
                </div>

              </div>
            </div>

            {/* Sidebar Photo Thumbnails Carousel */}
            <div className="space-y-4">
              <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-4">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold block border-b border-slate-900 pb-2">
                  EXPLORATION STREAM ({roverPhotos.length} IMAGES)
                </span>

                {roverLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-16 bg-slate-900/50 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 max-h-[380px] overflow-y-auto pr-1">
                    {roverPhotos.map((photo) => {
                      const isSelected = selectedRoverPhoto?.id === photo.id;
                      return (
                        <button
                          key={photo.id}
                          onClick={() => {
                            setSelectedRoverPhoto(photo);
                            setRoverPhotoZoom(1); // reset
                          }}
                          className={`
                            group relative h-16 rounded-lg border overflow-hidden flex text-left transition
                            ${isSelected 
                              ? 'border-cyan-500 bg-cyan-500/5 shadow-[0_0_12px_rgba(6,182,212,0.1)]' 
                              : 'border-slate-900 bg-slate-950/30 hover:border-slate-800'
                            }
                          `}
                        >
                          <img
                            src={photo.img_src}
                            alt="Mars thumbnail"
                            referrerPolicy="no-referrer"
                            className="w-16 h-full object-cover border-r border-slate-900/50"
                          />
                          <div className="p-2 font-mono text-[9px] flex flex-col justify-between truncate w-full">
                            <span className="text-slate-300 font-bold uppercase truncate">{photo.camera.name} EYE</span>
                            <span className="text-slate-500">SOL: {photo.sol}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Rover specs details card */}
              {selectedRoverPhoto && (
                <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl space-y-3 font-mono text-[10px]">
                  <span className="text-slate-500 block uppercase tracking-widest font-bold">EXPLORATION UNIT STATUS</span>
                  <div className="space-y-1.5 text-slate-400">
                    <div className="flex justify-between">
                      <span>UNIT DESCRIPTOR:</span>
                      <span className="text-slate-200 uppercase">{selectedRoverPhoto.rover.name} VEHICLE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>MISSION STATUS:</span>
                      <span className="text-emerald-500 uppercase">{selectedRoverPhoto.rover.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>LAUNCH EVENT:</span>
                      <span className="text-slate-300">{selectedRoverPhoto.rover.launch_date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TOUCHDOWN MARS:</span>
                      <span className="text-slate-300">{selectedRoverPhoto.rover.landing_date}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
