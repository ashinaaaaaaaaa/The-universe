import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Sparkles, 
  Rocket, 
  Copy, 
  Check, 
  HelpCircle, 
  Gift, 
  Play, 
  X, 
  Coins, 
  ArrowRight,
  Monitor,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SupportDeck() {
  const [selectedAmount, setSelectedAmount] = useState<string>('10');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [isDonatingSimulated, setIsDonatingSimulated] = useState(false);
  const [donationSuccess, setDonationSuccess] = useState(false);
  const [copiedBlogger, setCopiedBlogger] = useState(false);
  const [copiedAdCode, setCopiedAdCode] = useState(false);
  const [fuelBalance, setFuelBalance] = useState<number>(350);

  // Video ad simulation state
  const [isAdOpen, setIsAdOpen] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [isAdFinished, setIsAdFinished] = useState(false);
  const [adProgress, setAdProgress] = useState(0);

  // Particle explosion for donation success
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Blogger HTML/CSS code snippet
  const bloggerCode = `<!-- FUTURISTIC SPACE DONATION WIDGET FOR BLOGGER -->
<div class="space-donation-container">
  <div class="neon-glow-border">
    <div class="widget-header">
      <span class="sparkle-icon">✦</span>
      <h3>COSMIC HORIZONS FUND</h3>
      <span class="sparkle-icon">✦</span>
    </div>
    <p class="widget-desc">Fuel deep-space simulation algorithms and server telemetry. Keep our galaxy online.</p>
    
    <div class="amount-deck">
      <button class="amount-btn active" onclick="selectAmount(5, this)">$5</button>
      <button class="amount-btn" onclick="selectAmount(10, this)">$10</button>
      <div class="custom-amount-wrapper">
        <span class="currency-symbol">$</span>
        <input type="number" id="custom-amount" placeholder="Custom" oninput="onCustomInput(this)" />
      </div>
    </div>
    
    <button class="donate-launch-btn" onclick="launchPayment()">
      <span>INITIATE QUANTUM TRANSFER</span>
    </button>
  </div>
</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&family=JetBrains+Mono:wght@500&display=swap');

.space-donation-container {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  max-width: 380px;
  margin: 20px auto;
  background-color: #020617;
  color: #f1f5f9;
  border-radius: 16px;
  padding: 3px;
  box-sizing: border-box;
}

.neon-glow-border {
  background: radial-gradient(circle at top, #090d23 0%, #030712 100%);
  border: 1px solid rgba(168, 85, 247, 0.4);
  box-shadow: 0 0 25px rgba(168, 85, 247, 0.2), inset 0 0 15px rgba(168, 85, 247, 0.1);
  border-radius: 14px;
  padding: 24px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.neon-glow-border:hover {
  border-color: rgba(168, 85, 247, 0.7);
  box-shadow: 0 0 35px rgba(168, 85, 247, 0.35), inset 0 0 20px rgba(168, 85, 247, 0.15);
  transform: translateY(-2px);
}

.widget-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 12px;
}

.sparkle-icon {
  color: #c084fc;
  font-size: 16px;
  text-shadow: 0 0 8px #c084fc;
  animation: pulse 2s infinite ease-in-out;
}

.widget-header h3 {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.15em;
  color: #f8fafc;
  margin: 0;
}

.widget-desc {
  font-size: 11px;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0 0 20px 0;
}

.amount-deck {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.amount-btn {
  flex: 1;
  background-color: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.15);
  color: #94a3b8;
  padding: 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s;
}

.amount-btn:hover {
  background-color: rgba(168, 85, 247, 0.08);
  border-color: rgba(168, 85, 247, 0.3);
  color: #e9d5ff;
}

.amount-btn.active {
  background-color: rgba(168, 85, 247, 0.15);
  border-color: #a855f7;
  color: #e9d5ff;
  box-shadow: 0 0 10px rgba(168, 85, 247, 0.2);
}

.custom-amount-wrapper {
  flex: 2;
  position: relative;
  display: flex;
  align-items: center;
}

.currency-symbol {
  position: absolute;
  left: 10px;
  font-size: 12px;
  color: #64748b;
  font-weight: bold;
}

#custom-amount {
  width: 100%;
  background-color: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.15);
  border-radius: 8px;
  color: #f1f5f9;
  padding: 10px 10px 10px 22px;
  font-size: 12px;
  font-family: 'Space Grotesk', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: all 0.25s;
}

#custom-amount:focus {
  border-color: rgba(168, 85, 247, 0.5);
  background-color: rgba(168, 85, 247, 0.05);
}

.donate-launch-btn {
  width: 100%;
  background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%);
  border: none;
  border-radius: 8px;
  color: #ffffff;
  font-weight: 700;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.1em;
  padding: 12px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
  transition: all 0.25s;
}

.donate-launch-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.45);
  filter: brightness(1.1);
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.15); }
}
</style>

<script>
let currentAmount = 5;

function selectAmount(val, btnEl) {
  currentAmount = val;
  document.getElementById('custom-amount').value = '';
  document.querySelectorAll('.amount-btn').forEach(el => el.classList.remove('active'));
  btnEl.classList.add('active');
}

function onCustomInput(inputEl) {
  currentAmount = parseFloat(inputEl.value) || 0;
  document.querySelectorAll('.amount-btn').forEach(el => el.classList.remove('active'));
}

function launchPayment() {
  if (currentAmount <= 0) {
    alert("Please select or enter a valid donation amount.");
    return;
  }
  // Change to your real Stripe, BuyMeACoffee, or Paypal URL
  const paymentUrl = "https://www.buymeacoffee.com/yourusername?amount=" + currentAmount;
  window.open(paymentUrl, '_blank');
}
<\/script>`;

  const adCode = `<!-- INTERACTIVE RADAR AD SUPPORT BUTTON -->
<div class="radar-container">
  <button class="radar-ad-btn" onclick="triggerAdVideo()">
    <div class="radar-sweep"></div>
    <div class="radar-dots"></div>
    <span class="rocket-icon">🚀</span>
    <span class="radar-text font-mono">ENGAGE SUPPORT BEACON</span>
  </button>
</div>

<style>
.radar-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 30px auto;
}

.radar-ad-btn {
  position: relative;
  width: 140px;
  height: 140px;
  background-color: #020617;
  border: 2px solid #22d3ee;
  border-radius: 50%;
  color: #22d3ee;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.15), inset 0 0 15px rgba(34, 211, 238, 0.1);
  overflow: hidden;
  outline: none;
  transition: all 0.3s;
}

.radar-ad-btn:hover {
  border-color: #ffffff;
  box-shadow: 0 0 25px rgba(34, 211, 238, 0.35), inset 0 0 25px rgba(34, 211, 238, 0.2);
  transform: scale(1.03);
}

.radar-sweep {
  position: absolute;
  inset: 0;
  background: conic-gradient(from 0deg, rgba(34, 211, 238, 0.15) 0deg, rgba(34, 211, 238, 0) 90deg);
  border-radius: 50%;
  animation: sweep-spin 4s linear infinite;
  pointer-events: none;
}

.rocket-icon {
  font-size: 28px;
  margin-bottom: 6px;
  animation: pulse-float 3s infinite ease-in-out;
  position: relative;
  z-index: 5;
}

.radar-text {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-align: center;
  width: 90px;
  color: #cbd5e1;
  text-transform: uppercase;
  position: relative;
  z-index: 5;
}

@keyframes sweep-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse-float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-4px) scale(1.08); }
}
</style>

<script>
function triggerAdVideo() {
  console.log("Ad script triggered. Open your ad provider modal here.");
  // Example:
  // if (window.adNetworkInstance) { window.adNetworkInstance.showRewardVideo(); }
}
<\/script>`;

  const copyToClipboard = (text: string, type: 'blogger' | 'ad') => {
    navigator.clipboard.writeText(text);
    if (type === 'blogger') {
      setCopiedBlogger(true);
      setTimeout(() => setCopiedBlogger(false), 2000);
    } else {
      setCopiedAdCode(true);
      setTimeout(() => setCopiedAdCode(false), 2000);
    }
  };

  const handleStartSimulation = () => {
    setIsDonatingSimulated(true);
    setDonationSuccess(false);
    
    setTimeout(() => {
      setIsDonatingSimulated(false);
      setDonationSuccess(true);
      setFuelBalance(prev => prev + (parseFloat(selectedAmount === 'custom' ? customAmount : selectedAmount) || 10) * 10);
    }, 1800);
  };

  // Video Ad simulation controller
  const startAdSimulation = () => {
    setIsAdOpen(true);
    setAdCountdown(5);
    setIsAdFinished(false);
    setAdProgress(0);
  };

  useEffect(() => {
    let timer: any;
    if (isAdOpen && adCountdown > 0) {
      timer = setInterval(() => {
        setAdCountdown(prev => {
          const nextVal = prev - 1;
          setAdProgress(((5 - nextVal) / 5) * 100);
          if (nextVal <= 0) {
            clearInterval(timer);
            setIsAdFinished(true);
          }
          return nextVal;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAdOpen, adCountdown]);

  const claimAdReward = () => {
    setFuelBalance(prev => prev + 100);
    setIsAdOpen(false);
    setIsAdFinished(false);
  };

  // Canvas particle explosion effect
  useEffect(() => {
    if (!donationSuccess || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 400;
    canvas.height = 240;

    let particles: { x: number; y: number; vx: number; vy: number; color: string; size: number; alpha: number }[] = [];
    const colors = ['#a855f7', '#ec4899', '#3b82f6', '#22d3ee', '#fbbf24'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 3.5 + 1.5,
        alpha: 1
      });
    }

    let animationId: number;
    const run = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravity
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      if (alive) {
        animationId = requestAnimationFrame(run);
      }
    };
    run();

    return () => cancelAnimationFrame(animationId);
  }, [donationSuccess]);

  return (
    <div className="space-y-8 p-6 max-w-5xl mx-auto">
      
      {/* Intro Header */}
      <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-purple-500/10 border border-purple-500/20 px-3 py-0.5 rounded-full font-mono text-[9px] text-purple-400 tracking-wider">
            <Heart className="h-3 w-3 text-purple-400 fill-purple-400/20" />
            STATION MAINTENANCE
          </div>
          <h2 className="text-xl font-mono font-bold tracking-widest text-slate-100 uppercase">
            Galaxy Support Deck
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Maintain the stellar servers, calculate deep space telemetry, and expand exoplanet star systems. We rely purely on voluntary support from cosmic citizens to keep our universe simulation active and ad-free!
          </p>
        </div>
        
        {/* State panel showing rewards */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 w-full md:w-52 text-center relative flex flex-col items-center justify-center font-mono">
          <div className="absolute top-2 right-2 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </div>
          <Coins className="h-6 w-6 text-cyan-400 mb-1" />
          <span className="text-[10px] text-slate-500">GALACTIC REWARD BALANCE</span>
          <span className="text-xl font-bold text-white tracking-wider mt-1">{fuelBalance} GW</span>
          <span className="text-[8px] text-cyan-400 mt-1">1 GW = 1 Lightyear Distance Travel Fuel</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Interactive Space-Themed Donation Widget (glowing purple neon border) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative group">
            {/* Pulsing purple glow backdrop */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative bg-[#020512] border-2 border-purple-500/40 p-6 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.15)] hover:shadow-[0_0_35px_rgba(168,85,247,0.3)] transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-1 bg-purple-500/10 px-2 py-0.5 rounded font-mono text-[9px] text-purple-300 tracking-widest uppercase border border-purple-500/20">
                  ✦ QUANTUM CORE FUNDING ✦
                </div>
                
                <h3 className="text-md font-mono font-black text-slate-100 tracking-wider">COSMIC HORIZONS FUND</h3>
                <p className="text-[10px] font-sans text-slate-400 max-w-xs mx-auto leading-relaxed">
                  Initiate a support transfer to unlock cosmic travel coordinates and boost simulation calculations.
                </p>

                {/* Amount selection deck */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <button 
                    onClick={() => { setSelectedAmount('5'); setCustomAmount(''); }}
                    className={`py-2 rounded-lg font-mono text-xs font-bold transition-all duration-300 ${
                      selectedAmount === '5' 
                        ? 'bg-purple-600 border border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    $5
                  </button>
                  <button 
                    onClick={() => { setSelectedAmount('10'); setCustomAmount(''); }}
                    className={`py-2 rounded-lg font-mono text-xs font-bold transition-all duration-300 ${
                      selectedAmount === '10' 
                        ? 'bg-purple-600 border border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    $10
                  </button>
                  <button 
                    onClick={() => setSelectedAmount('custom')}
                    className={`py-2 rounded-lg font-mono text-xs font-bold transition-all duration-300 ${
                      selectedAmount === 'custom' 
                        ? 'bg-purple-600 border border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {/* Custom amount text input */}
                {selectedAmount === 'custom' && (
                  <div className="relative flex items-center bg-slate-950 border border-purple-500/30 rounded-lg overflow-hidden h-9">
                    <span className="pl-3 text-slate-500 font-mono text-xs">$</span>
                    <input 
                      type="number" 
                      placeholder="Enter USD Amount..."
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="bg-transparent text-xs text-white font-mono w-full px-2 focus:outline-none placeholder-slate-600"
                    />
                  </div>
                )}

                {/* Optional Donor Name input */}
                <div className="bg-slate-950/60 border border-slate-900 rounded-lg px-2.5 py-1 text-left">
                  <label className="text-[8px] font-mono text-slate-500 uppercase tracking-wider block">Cosmic Donor Alias (Optional):</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Captain Nemo"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="bg-transparent text-xs text-slate-300 font-mono w-full focus:outline-none mt-0.5 placeholder-slate-700"
                  />
                </div>

                {/* Action Launch Button */}
                <button 
                  onClick={handleStartSimulation}
                  disabled={isDonatingSimulated || (selectedAmount === 'custom' && !customAmount)}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-[10px] font-bold tracking-widest uppercase py-3 rounded-lg flex items-center justify-center gap-1.5 shadow-lg active:scale-98 transition disabled:opacity-45 cursor-pointer border border-purple-400/20"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>{isDonatingSimulated ? 'SECURE QUANTUM CONNECTING...' : 'INITIATE QUANTUM TRANSFER'}</span>
                </button>

                {/* Small disclaimer */}
                <div className="text-[8px] text-slate-500 font-mono flex items-center justify-center gap-1 pt-1">
                  <span>SECURED BY SSL</span>
                  <span>•</span>
                  <span>SUPPORTS ALL SYSTEMS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Simulation Response Block */}
          <AnimatePresence mode="wait">
            {isDonatingSimulated && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-slate-950 border border-purple-500/20 rounded-xl p-4 text-center space-y-3 font-mono text-xs"
              >
                <div className="flex justify-center">
                  <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="text-purple-300 animate-pulse uppercase text-[10px] font-bold">Connecting Quantum Gateway...</p>
                <div className="text-[9px] text-slate-500 space-y-0.5">
                  <div>• Resolving coordinate routes</div>
                  <div>• Verifying secure token transfer handshakes</div>
                </div>
              </motion.div>
            )}

            {donationSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 relative overflow-hidden"
              >
                <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10 w-full h-full" />
                
                <div className="relative z-20 text-center space-y-3 font-mono">
                  <div className="mx-auto bg-cyan-500/10 text-cyan-400 w-10 h-10 rounded-full flex items-center justify-center border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                    <Check className="h-5 w-5" />
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">TRANSACTION TRANSMITTED</h4>
                    <p className="text-[9px] text-slate-400 mt-0.5">Thank you, {donorName || 'Cosmic Pioneer'}!</p>
                  </div>

                  <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 text-[10px] space-y-1.5 text-left max-w-xs mx-auto">
                    <div className="text-slate-500">QUANTUM RECEIPT CERTIFICATE:</div>
                    <div className="flex justify-between text-slate-300">
                      <span>Value:</span>
                      <span className="text-cyan-400 font-bold">${selectedAmount === 'custom' ? customAmount : selectedAmount}.00 USD</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Gateway Reward:</span>
                      <span className="text-purple-400 font-bold">+{(parseFloat(selectedAmount === 'custom' ? customAmount : selectedAmount) || 10) * 10} Fuel Units</span>
                    </div>
                    <div className="text-[8px] text-slate-500 border-t border-slate-950 pt-1.5 text-center leading-normal">
                      ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}-{Date.now().toString().slice(-4)}
                    </div>
                  </div>

                  <button 
                    onClick={() => setDonationSuccess(false)}
                    className="text-[9px] bg-slate-900 border border-slate-800 hover:bg-slate-850 px-2.5 py-1 rounded text-slate-400 hover:text-white transition uppercase font-bold"
                  >
                    Clear Certificate
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Glowing Radar ad support button */}
          <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl text-center space-y-3.5">
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider text-slate-300">SUPPORT FOR FREE BY BEACON AD</h4>
              <p className="text-[10px] font-sans text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                No funds? Emit a deep space subwave communication beacon. Support us by watching a simulated 5-second cosmic ad transmission.
              </p>
            </div>

            {/* Glowing radar pulses */}
            <div className="flex justify-center py-2">
              <button 
                onClick={startAdSimulation}
                className="relative group w-24 h-24 rounded-full bg-slate-950 border border-cyan-400/80 hover:border-white text-cyan-400 hover:text-white flex flex-col justify-center items-center cursor-pointer transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
              >
                {/* Conic radar sweep */}
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,rgba(34,211,238,0.25)_0deg,transparent_120deg)] rounded-full animate-[spin_3s_linear_infinite] pointer-events-none" />
                <div className="absolute -inset-1.5 bg-cyan-400/10 rounded-full blur animate-ping pointer-events-none group-hover:bg-cyan-400/15" />
                
                <Rocket className="h-6 w-6 text-cyan-400 group-hover:-translate-y-1 transition-all duration-500 z-10" />
                <span className="text-[8px] font-mono tracking-widest mt-1 font-bold z-10">BEACON AD</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Blogger HTML Gadget Code Exporters & Previews */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Blogger Gadget Code */}
          <div className="bg-slate-950/60 border border-slate-900 p-5 rounded-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-purple-400">BLOGGER GADGET EXPORT CODE</h3>
                <p className="text-[9px] text-slate-500 font-mono">100% responsive futuristic neon layout code</p>
              </div>
              <button 
                onClick={() => copyToClipboard(bloggerCode, 'blogger')}
                className="px-2.5 py-1 text-[10px] font-mono font-bold bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/30 rounded text-purple-300 flex items-center gap-1 transition self-start cursor-pointer"
              >
                {copiedBlogger ? (
                  <>
                    <Check className="h-3 w-3 text-cyan-400" />
                    <span className="text-cyan-400">COPIED Snip!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>COPY WIDGET CODE</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
              Copy this ready-to-use HTML/CSS block. Go to your **Blogger Dashboard → Layout → Add a Gadget → Choose HTML/JavaScript**, paste it there, and save! It renders a beautifully styled, purple neon glowing sidebar card that fits perfectly.
            </p>

            {/* Code Box */}
            <div className="relative">
              <pre className="bg-slate-950 border border-slate-900 text-[10px] text-slate-300 font-mono p-4 rounded-xl max-h-48 overflow-y-auto overflow-x-auto select-text leading-relaxed">
                {bloggerCode}
              </pre>
              <div className="absolute bottom-2.5 right-2.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono text-slate-500 px-1.5 py-0.5 rounded pointer-events-none">
                UTF-8 COMPACT Snip
              </div>
            </div>
          </div>

          {/* Section 2: Ad Beacon Popup Code */}
          <div className="bg-slate-950/60 border border-slate-900 p-5 rounded-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">BEACON AD RADAR EXPORT CODE</h3>
                <p className="text-[9px] text-slate-500 font-mono">Radar pulsing vector CSS & JS trigger script</p>
              </div>
              <button 
                onClick={() => copyToClipboard(adCode, 'ad')}
                className="px-2.5 py-1 text-[10px] font-mono font-bold bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/30 rounded text-cyan-300 flex items-center gap-1 transition self-start cursor-pointer"
              >
                {copiedAdCode ? (
                  <>
                    <Check className="h-3 w-3 text-cyan-400" />
                    <span className="text-cyan-400">COPIED Snip!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>COPY RADAR CODE</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] font-sans text-slate-400 leading-relaxed">
              Need to integrate ad networks like Adsterra, PropellerAds, or Google AdSense? Place this glowing interactive button on your Blogger pages to trigger pop-unders or full-screen reward videos.
            </p>

            {/* Code Box */}
            <div className="relative">
              <pre className="bg-slate-950 border border-slate-900 text-[10px] text-slate-300 font-mono p-4 rounded-xl max-h-48 overflow-y-auto overflow-x-auto select-text leading-relaxed">
                {adCode}
              </pre>
              <div className="absolute bottom-2.5 right-2.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono text-slate-500 px-1.5 py-0.5 rounded pointer-events-none">
                HTML + STYLES Snip
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* AD NETWORK VIDEO SIMULATION POPUP */}
      <AnimatePresence>
        {isAdOpen && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-950 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-lg relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.25)] space-y-6"
            >
              {/* Star noise on active ad screen */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06)_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
              
              {/* Ad Header */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-3 relative z-10 font-mono">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>TRANSMITTING AD TELEMETRY</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  {isAdFinished ? (
                    <span className="text-cyan-400 font-bold">TRANSMISSION COMPLETED</span>
                  ) : (
                    <span>ESTIMATED REMAINING: {adCountdown}s</span>
                  )}
                </div>
              </div>

              {/* Simulated video playback screen */}
              <div className="relative h-48 rounded-xl bg-[#010308] border border-slate-900 overflow-hidden flex flex-col items-center justify-center text-center space-y-3 z-10 font-mono">
                {/* Simulated video graphics */}
                <div className="absolute inset-0 pointer-events-none opacity-40 flex items-center justify-center">
                  <div className="w-36 h-36 border-4 border-dashed border-cyan-500/20 rounded-full animate-spin" />
                  <div className="absolute w-24 h-24 border border-purple-500/10 rounded-full animate-ping" />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                  <Terminal className="h-8 w-8 text-cyan-400 animate-pulse mb-2" />
                  <span className="text-xs font-bold text-slate-200">COSMIC SIMULATION CLOUD NETWORK</span>
                  <p className="text-[10px] text-slate-400 max-w-xs mt-1 leading-relaxed">
                    "Expanding server clusters across Sagittarius Arms. Unlock infinite exoplanet coordinates on further releases!"
                  </p>
                </div>

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-950">
                  <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${adProgress}%` }} />
                </div>
              </div>

              {/* Reward/Action Buttons */}
              <div className="flex justify-end gap-3 font-mono text-xs relative z-10 pt-2 border-t border-slate-900">
                {!isAdFinished && (
                  <button 
                    disabled 
                    className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded text-slate-500 font-bold uppercase cursor-not-allowed text-[10px]"
                  >
                    Transmit is complete in {adCountdown}s
                  </button>
                )}

                {isAdFinished && (
                  <button 
                    onClick={claimAdReward}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 rounded font-bold uppercase hover:brightness-110 active:scale-95 transition text-[10px] shadow-[0_0_15px_rgba(34,211,238,0.3)] cursor-pointer"
                  >
                    🎁 Claim +100 Fuel reward & Close
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
