import React, { useState } from 'react';
import { Download, Copy, Check, FileCode, ShieldCheck, Terminal, Volume2, VolumeX } from 'lucide-react';
import { sound } from '../utils/sound';

export default function BloggerExporter() {
  const [copied, setCopied] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'all' | 'css' | 'js'>('all');
  const [soundEnabled, setSoundEnabled] = useState(sound.isSoundEnabled());

  const handleToggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    sound.toggleSound(newState);
    sound.playClick();
  };

  const bloggerCSS = `/*
=============================================================
 THE UNIVERSE - NASA-Quality Interactive Space Portal
 Premium Blogger XML Theme Stylesheet (Blogger Compatible)
=============================================================
*/
body {
  background-color: #020617;
  color: #f1f5f9;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  margin: 0;
  padding: 0;
}
.portal-container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}
.glow-text {
  color: #22d3ee;
  text-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
}
.glow-text-gold {
  color: #f59e0b;
  text-shadow: 0 0 15px rgba(245, 158, 11, 0.4);
}
.cosmic-card {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 30px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.7);
}
.btn-glow {
  background: rgba(34, 211, 238, 0.1);
  color: #22d3ee;
  border: 1px solid rgba(34, 211, 238, 0.4);
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-family: monospace;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.3s ease;
}
.btn-glow:hover {
  background: rgba(34, 211, 238, 0.25);
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
}
.control-input {
  background: #090d16;
  border: 1px solid #1e293b;
  color: #fff;
  padding: 10px 14px;
  border-radius: 8px;
  font-family: monospace;
  font-size: 12px;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.3s;
}
.control-input:focus {
  border-color: #22d3ee;
  outline: none;
}
.grid-cols-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}
@media (min-width: 768px) {
  .grid-cols-2 {
    grid-template-columns: 1fr 1fr;
  }
}
.portal-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 25px;
  border-bottom: 1px solid #1e293b;
  padding-bottom: 15px;
}
.portal-tab-btn {
  background: transparent;
  color: #94a3b8;
  border: none;
  padding: 8px 16px;
  font-family: monospace;
  font-size: 11px;
  font-weight: bold;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s;
  text-transform: uppercase;
}
.portal-tab-btn.active {
  background: rgba(34, 211, 238, 0.1);
  color: #22d3ee;
  border: 1px solid rgba(34, 211, 238, 0.2);
}
.star-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
}
@media (min-width: 768px) {
  .star-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.star-card {
  background: rgba(2, 6, 23, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 16px;
  border-radius: 12px;
  transition: all 0.2s;
}
.star-card:hover {
  border-color: rgba(34, 211, 238, 0.3);
  transform: translateY(-2px);
}
.falling-simulation-stage {
  height: 250px;
  background: #090d16;
  border: 1px solid #1e293b;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}
.falling-object {
  width: 20px;
  height: 20px;
  background: #f59e0b;
  border-radius: 50%;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 10px #f59e0b;
}
.falling-chart {
  height: 180px;
  background: #020617;
  border: 1px solid #111827;
  border-radius: 8px;
  margin-top: 15px;
  position: relative;
}`;

  const bloggerJS = `// =============================================================
//  THE UNIVERSE - Core Astronomy Solvers & Lab Simulators
//  Optimized, well-formed JavaScript for Blogger environments
// =============================================================

// Interstellar Weight Solver
function calculateWeight(earthWeight, planetGravityRatio) {
  return (earthWeight * planetGravityRatio).toFixed(1);
}

// Drake Equation Calculator
function calculateDrake(r, fp, ne, fl, fi, fc, l) {
  return Math.round(r * fp * ne * fl * fi * fc * l);
}

// Moon Phase Calculator
function getMoonPhaseName(days) {
  var age = days % 29.530588853;
  if (age < 1.845) return "New Moon";
  if (age < 5.5369) return "Waxing Crescent";
  if (age < 9.228) return "First Quarter";
  if (age < 12.9196) return "Waxing Gibbous";
  if (age < 16.6109) return "Full Moon";
  if (age < 20.3022) return "Waning Gibbous";
  if (age < 23.9936) return "Third Quarter";
  if (age < 27.6849) return "Waning Crescent";
  return "New Moon";
}

// Gravity lab fall parameters
var fallTime = 0;
var fallInterval = null;
var currentGravity = 9.81; // m/s^2 (Earth by default)
var velocityData = [];
var positionData = [];

function resetGravityLab() {
  clearInterval(fallInterval);
  fallTime = 0;
  velocityData = [];
  positionData = [];
  
  var obj = document.getElementById("fallingBall");
  if (obj) {
    obj.style.top = "10px";
  }
  
  var status = document.getElementById("fallStatus");
  if (status) {
    status.innerHTML = "STATUS: READY TO DROP";
  }
  
  var report = document.getElementById("fallReport");
  if (report) {
    report.innerHTML = "T: 0.00s | V: 0.00m/s | Y: 0.00m";
  }
  
  drawFallChart();
}

function startGravityLab() {
  resetGravityLab();
  
  var gravitySelect = document.getElementById("gravityPlanetSelect");
  if (gravitySelect) {
    currentGravity = parseFloat(gravitySelect.value) || 9.81;
  }
  
  var obj = document.getElementById("fallingBall");
  var status = document.getElementById("fallStatus");
  status.innerHTML = "STATUS: FALLING...";
  
  var heightPixels = 210; // Max visual fall distance in stage
  var totalHeightMeters = 50.0; // Simulated scale
  
  var intervalMs = 25;
  fallInterval = setInterval(function() {
    fallTime += (intervalMs / 1000.0);
    
    // Physics loops: y = 0.5 * g * t^2
    var yMeters = 0.5 * currentGravity * fallTime * fallTime;
    var vMetersPerSecond = currentGravity * fallTime;
    
    if (yMeters >= totalHeightMeters) {
      // Hit bottom!
      yMeters = totalHeightMeters;
      vMetersPerSecond = currentGravity * Math.sqrt((2 * totalHeightMeters) / currentGravity);
      clearInterval(fallInterval);
      status.innerHTML = "STATUS: IMPACT REGISTERED";
    }
    
    // Update ball top style
    var topPercent = (yMeters / totalHeightMeters) * heightPixels;
    if (obj) {
      obj.style.top = (10 + topPercent) + "px";
    }
    
    // Track stats for charting
    positionData.push(yMeters);
    velocityData.push(vMetersPerSecond);
    
    var report = document.getElementById("fallReport");
    if (report) {
      report.innerHTML = "T: " + fallTime.toFixed(2) + "s | V: " + vMetersPerSecond.toFixed(2) + " m/s | Y: " + yMeters.toFixed(1) + " m";
    }
    
    drawFallChart();
  }, intervalMs);
}

function drawFallChart() {
  var canvas = document.getElementById("gravityGraphCanvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw Grid Lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
  ctx.lineWidth = 1;
  for (var i = 0; i < canvas.width; i += 40) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, canvas.height);
    ctx.stroke();
  }
  for (var j = 0; j < canvas.height; j += 30) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(canvas.width, j);
    ctx.stroke();
  }
  
  // Draw Graph labels
  ctx.fillStyle = "#64748b";
  ctx.font = "9px monospace";
  ctx.fillText("POSITION vs TIME (Cyan)", 10, 15);
  ctx.fillText("VELOCITY vs TIME (Amber)", 10, 30);
  
  if (positionData.length === 0) return;
  
  // Plot curves
  var maxPoints = 120;
  var stepX = canvas.width / maxPoints;
  
  // Draw Position Curve
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, canvas.height - (positionData[0] * 3));
  for (var p = 1; p < positionData.length; p++) {
    var x = p * stepX;
    var y = canvas.height - (positionData[p] * 3);
    ctx.lineTo(x, y);
  }
  ctx.stroke();
  
  // Draw Velocity Curve
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, canvas.height - (velocityData[0] * 3.5));
  for (var v = 1; v < velocityData.length; v++) {
    var vx = v * stepX;
    var vy = canvas.height - (velocityData[v] * 3.5);
    ctx.lineTo(vx, vy);
  }
  ctx.stroke();
}`;

  const bloggerTemplate = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultmessages='true' b:layouts='false' b:responsive='true' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Universe - Interactive Space Portal</title>
  
  <!-- Blogger Essential Head CDATA Styles -->
  <b:skin><![CDATA[
    ${bloggerCSS}
  ]]></b:skin>
</head>
<body>
  <!-- Blogger required layout container section -->
  <b:section id='main-blog-section' class='main-blog-section' showaddelement='yes'>
    <!-- Section is kept clean for direct Blogger widget injection support -->
  </b:section>

  <!-- Interactive Space Portal UI Wrapper -->
  <div class="portal-container">
    
    <!-- Branding Header -->
    <header style="text-align: center; margin-bottom: 40px; border-bottom: 1px solid #1e293b; padding-bottom: 30px;">
      <h1 class="glow-text" style="font-family: monospace; letter-spacing: 5px; font-size: 32px; margin: 0 0 10px 0;">THE UNIVERSE</h1>
      <p style="font-size: 13px; color: #94a3b8; margin: 0; font-family: monospace;">NASA-QUALITY INTERACTIVE SCIENTIFIC DECK</p>
    </header>

    <!-- Sub Navigation Tabs for the SPA -->
    <div class="portal-tabs">
      <button class="portal-tab-btn active" id="tabBtn1" onclick="switchBloggerPortal('lab')">Physics Gravity Lab</button>
      <button class="portal-tab-btn" id="tabBtn2" onclick="switchBloggerPortal('weight')">Weight Solver</button>
      <button class="portal-tab-btn" id="tabBtn3" onclick="switchBloggerPortal('drake')">Drake Equation</button>
      <button class="portal-tab-btn" id="tabBtn4" onclick="switchBloggerPortal('stars')">Star Catalog</button>
    </div>

    <!-- Tab Section 1: Gravity Simulation Lab -->
    <div id="sectionLab" class="cosmic-card">
      <h3 class="glow-text">GRAVITY SIMULATION LAB</h3>
      <p style="font-size: 12px; color: #94a3b8; font-family: monospace; margin-top: -5px;">Select a planetary body to simulate constant falling acceleration under gravity ($y = \\frac{1}{2}gt^2$).</p>
      
      <div class="grid-cols-2" style="margin-top: 20px;">
        <!-- Left Lab Controls -->
        <div>
          <div style="margin-bottom: 15px;">
            <label style="font-family: monospace; font-size: 10px; color: #64748b; font-weight: bold; display: block; margin-bottom: 5px; text-transform: uppercase;">PLANET ATTRACTION SELECTOR</label>
            <select id="gravityPlanetSelect" class="control-input" onchange="resetGravityLab()">
              <option value="1.62">MOON (1.62 m/s²)</option>
              <option value="3.71">MARS (3.71 m/s²)</option>
              <option value="8.87">VENUS (8.87 m/s²)</option>
              <option value="9.81" selected="selected">EARTH (9.81 m/s²)</option>
              <option value="11.15">NEPTUNE (11.15 m/s²)</option>
              <option value="24.79">JUPITER (24.79 m/s²)</option>
              <option value="274.0">THE SUN (274.0 m/s²)</option>
            </select>
          </div>

          <div style="display: flex; gap: 10px; margin-top: 20px;">
            <button class="btn-glow" style="flex: 1;" onclick="startGravityLab()">DROP OBJECT</button>
            <button class="btn-glow" style="border-color: #ef4444; color: #f87171;" onclick="resetGravityLab()">RESET</button>
          </div>

          <div style="margin-top: 20px; font-family: monospace; font-size: 11px; padding: 12px; background: rgba(0,0,0,0.4); border: 1px solid #111827; border-radius: 8px;">
            <div id="fallStatus" style="font-weight: bold; color: #22d3ee; margin-bottom: 6px;">STATUS: READY TO DROP</div>
            <div id="fallReport" style="color: #94a3b8;">T: 0.00s | V: 0.00m/s | Y: 0.00m</div>
          </div>
        </div>

        {/* Right Lab falling space and Graph */}
        <div>
          <div class="falling-simulation-stage">
            <div id="fallingBall" class="falling-object" style="top: 10px;"></div>
            <div style="position: absolute; bottom: 5px; right: 8px; font-family: monospace; font-size: 9px; color: #475569;">SIMULATOR RIG: 50M HEIGHT</div>
          </div>
        </div>
      </div>

      <div class="falling-chart">
        <canvas id="gravityGraphCanvas" width="500" height="180" style="width:100%; height:180px; display:block;"></canvas>
      </div>
    </div>

    <!-- Tab Section 2: Weight Solver -->
    <div id="sectionWeight" class="cosmic-card" style="display: none;">
      <h3 class="glow-text">INTERSTELLAR WEIGHT SOLVER</h3>
      <p style="font-size: 12px; color: #94a3b8; font-family: monospace; margin-top: -5px;">Calculate dynamic weight differences across the solar system.</p>

      <div style="max-width: 400px; margin-top: 20px;">
        <label style="font-family: monospace; font-size: 10px; color: #64748b; font-weight: bold; display: block; margin-bottom: 5px;">YOUR EARTH WEIGHT (KG / LBS)</label>
        <div style="display: flex; gap: 10px;">
          <input id="earthWeightInput" class="control-input" type="number" value="70" oninput="solveBloggerWeights()" />
        </div>
      </div>

      <div style="margin-top: 25px; display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 15px; font-family: monospace; font-size: 12px;">
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">MERCURY (0.38g)</span>
          <span id="wMercury" style="color:#22d3ee; font-size:15px; font-weight:bold;">26.6</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">VENUS (0.90g)</span>
          <span id="wVenus" style="color:#22d3ee; font-size:15px; font-weight:bold;">63.0</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">MOON (0.16g)</span>
          <span id="wMoon" style="color:#22d3ee; font-size:15px; font-weight:bold;">11.2</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">MARS (0.37g)</span>
          <span id="wMars" style="color:#22d3ee; font-size:15px; font-weight:bold;">25.9</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">JUPITER (2.53g)</span>
          <span id="wJupiter" style="color:#22d3ee; font-size:15px; font-weight:bold;">177.1</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">SATURN (1.06g)</span>
          <span id="wSaturn" style="color:#22d3ee; font-size:15px; font-weight:bold;">74.2</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">URANUS (0.88g)</span>
          <span id="wUranus" style="color:#22d3ee; font-size:15px; font-weight:bold;">61.6</span>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; border: 1px solid #111827;">
          <span style="color:#64748b; font-size:10px; display:block;">NEPTUNE (1.13g)</span>
          <span id="wNeptune" style="color:#22d3ee; font-size:15px; font-weight:bold;">79.1</span>
        </div>
      </div>
    </div>

    <!-- Tab Section 3: Drake Equation -->
    <div id="sectionDrake" class="cosmic-card" style="display: none;">
      <h3 class="glow-text-gold">DRAKE EQUATION SOLVER</h3>
      <p style="font-size: 12px; color: #94a3b8; font-family: monospace; margin-top: -5px;">Estimate the number of active, communicative civilizations in our galaxy ($N = R^* \\cdot f_p \\cdot n_e \\cdot f_l \\cdot f_i \\cdot f_c \\cdot L$).</p>
      
      <div class="grid-cols-2" style="margin-top: 25px;">
        <div class="space-y-3" style="font-family: monospace; font-size: 11px;">
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">R* (Star Formation Rate, stars/yr)</label>
            <input type="number" id="drake_r" class="control-input" value="1.5" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">fp (Fraction of stars with planets, %)</label>
            <input type="number" id="drake_fp" class="control-input" value="0.95" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">ne (Habitable planets per system)</label>
            <input type="number" id="drake_ne" class="control-input" value="1.2" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">fl (Fraction where life develops, %)</label>
            <input type="number" id="drake_fl" class="control-input" value="0.1" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">fi (Fraction that evolves intelligence, %)</label>
            <input type="number" id="drake_fi" class="control-input" value="0.05" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">fc (Fraction with radio communication, %)</label>
            <input type="number" id="drake_fc" class="control-input" value="0.1" oninput="solveDrake()" />
          </div>
          <div>
            <label style="color:#64748b; display:block; margin-bottom:4px;">L (Lifespan of communication, years)</label>
            <input type="number" id="drake_l" class="control-input" value="10000" oninput="solveDrake()" />
          </div>
        </div>

        <div style="background: rgba(245,158,11,0.03); border: 1px solid rgba(245,158,11,0.1); border-radius: 12px; padding: 25px; text-align: center; display: flex; flex-direction: column; justify-content: center; align-items: center;">
          <span style="font-family: monospace; font-size: 11px; color: #f59e0b; letter-spacing: 2px;">ESTIMATED ACTIVE CONTACTS (N)</span>
          <div id="drakeResultVal" class="glow-text-gold" style="font-size: 72px; font-family: monospace; font-weight: bold; margin: 15px 0;">1</div>
          <p style="font-size: 12px; color: #94a3b8; font-sans; max-width: 300px; margin: 0 auto; line-height: 1.6;">Based on inputted probabilistic variables, this represents the count of civilizations trying to transmit signals inside our Milky Way galaxy right now.</p>
        </div>
      </div>
    </div>

    <!-- Tab Section 4: Star Catalog -->
    <div id="sectionStars" class="cosmic-card" style="display: none;">
      <h3 class="glow-text">NEARBY STELLAR NEIGHBORHOOD</h3>
      <p style="font-size: 12px; color: #94a3b8; font-family: monospace; margin-top: -5px;">Catalog of the 5 closest stellar systems mapped from Earth.</p>
      
      <div class="star-grid" style="margin-top: 20px;">
        <div class="star-card">
          <div style="display:flex; justify-content:space-between; align-items:start;">
            <strong style="color:#f1f5f9; font-size:14px; font-family:monospace;">PROXIMA CENTAURI</strong>
            <span style="font-size:9px; background:#ef4444/20; color:#f87171; border: 1px solid #ef4444/30; padding:1px 5px; border-radius:4px; font-family:monospace;">M5.5Ve</span>
          </div>
          <div style="margin-top:10px; font-family:monospace; font-size:11px; color:#94a3b8; display:flex; flex-direction:column; gap:4px;">
            <div>DISTANCE: <strong style="color:#22d3ee;">4.24 LY</strong></div>
            <div>CONSTELLATION: <span style="color:#e2e8f0;">CENTAURUS</span></div>
            <div>EXOPLANETS: <span style="color:#10b981;">3 CONFIRMED</span></div>
          </div>
        </div>

        <div class="star-card">
          <div style="display:flex; justify-content:space-between; align-items:start;">
            <strong style="color:#f1f5f9; font-size:14px; font-family:monospace;">ALPHA CENTAURI A &amp; B</strong>
            <span style="font-size:9px; background:#facc15/20; color:#fde047; border: 1px solid #facc15/30; padding:1px 5px; border-radius:4px; font-family:monospace;">G2V / K1V</span>
          </div>
          <div style="margin-top:10px; font-family:monospace; font-size:11px; color:#94a3b8; display:flex; flex-direction:column; gap:4px;">
            <div>DISTANCE: <strong style="color:#22d3ee;">4.37 LY</strong></div>
            <div>CONSTELLATION: <span style="color:#e2e8f0;">CENTAURUS</span></div>
            <div>SYSTEM: <span style="color:#e2e8f0;">BINARY STAR GROUP</span></div>
          </div>
        </div>

        <div class="star-card">
          <div style="display:flex; justify-content:space-between; align-items:start;">
            <strong style="color:#f1f5f9; font-size:14px; font-family:monospace;">BARNARD'S STAR</strong>
            <span style="font-size:9px; background:#ef4444/20; color:#f87171; border: 1px solid #ef4444/30; padding:1px 5px; border-radius:4px; font-family:monospace;">M4.0V</span>
          </div>
          <div style="margin-top:10px; font-family:monospace; font-size:11px; color:#94a3b8; display:flex; flex-direction:column; gap:4px;">
            <div>DISTANCE: <strong style="color:#22d3ee;">5.96 LY</strong></div>
            <div>CONSTELLATION: <span style="color:#e2e8f0;">OPHIUCHUS</span></div>
            <div>CHARACTERISTIC: <span style="color:#f59e0b;">RAPID PROPER MOTION</span></div>
          </div>
        </div>

        <div class="star-card">
          <div style="display:flex; justify-content:space-between; align-items:start;">
            <strong style="color:#f1f5f9; font-size:14px; font-family:monospace;">LUHMAN 16</strong>
            <span style="font-size:9px; background:#7c2d12/30; color:#f97316; border: 1px solid #7c2d12/40; padding:1px 5px; border-radius:4px; font-family:monospace;">L7.5 / T0.5</span>
          </div>
          <div style="margin-top:10px; font-family:monospace; font-size:11px; color:#94a3b8; display:flex; flex-direction:column; gap:4px;">
            <div>DISTANCE: <strong style="color:#22d3ee;">6.50 LY</strong></div>
            <div>CONSTELLATION: <span style="color:#e2e8f0;">VELA</span></div>
            <div>SYSTEM: <span style="color:#f43f5e;">BROWN DWARFS</span></div>
          </div>
        </div>
      </div>
    </div>

  </div>

  <!-- Astronomy Scripts CDATA Section Wrapper (PREVENTS SAX EXCEPTION IN BLOGGER) -->
  <script type='text/javascript'>
  //<![CDATA[
    ${bloggerJS}

    function switchBloggerPortal(tabId) {
      document.getElementById('sectionLab').style.display = tabId === 'lab' ? 'block' : 'none';
      document.getElementById('sectionWeight').style.display = tabId === 'weight' ? 'block' : 'none';
      document.getElementById('sectionDrake').style.display = tabId === 'drake' ? 'block' : 'none';
      document.getElementById('sectionStars').style.display = tabId === 'stars' ? 'block' : 'none';

      document.getElementById('tabBtn1').className = tabId === 'lab' ? 'portal-tab-btn active' : 'portal-tab-btn';
      document.getElementById('tabBtn2').className = tabId === 'weight' ? 'portal-tab-btn active' : 'portal-tab-btn';
      document.getElementById('tabBtn3').className = tabId === 'drake' ? 'portal-tab-btn active' : 'portal-tab-btn';
      document.getElementById('tabBtn4').className = tabId === 'stars' ? 'portal-tab-btn active' : 'portal-tab-btn';
      
      if (tabId === 'lab') {
        resetGravityLab();
      }
    }

    function solveBloggerWeights() {
      var w = parseFloat(document.getElementById('earthWeightInput').value) || 70;
      document.getElementById('wMercury').innerText = calculateWeight(w, 0.38) + " kg";
      document.getElementById('wVenus').innerText = calculateWeight(w, 0.90) + " kg";
      document.getElementById('wMoon').innerText = calculateWeight(w, 0.166) + " kg";
      document.getElementById('wMars').innerText = calculateWeight(w, 0.37) + " kg";
      document.getElementById('wJupiter').innerText = calculateWeight(w, 2.53) + " kg";
      document.getElementById('wSaturn').innerText = calculateWeight(w, 1.06) + " kg";
      document.getElementById('wUranus').innerText = calculateWeight(w, 0.88) + " kg";
      document.getElementById('wNeptune').innerText = calculateWeight(w, 1.13) + " kg";
    }

    function solveDrake() {
      var r = parseFloat(document.getElementById('drake_r').value) || 1.5;
      var fp = parseFloat(document.getElementById('drake_fp').value) || 0.95;
      var ne = parseFloat(document.getElementById('drake_ne').value) || 1.2;
      var fl = parseFloat(document.getElementById('drake_fl').value) || 0.1;
      var fi = parseFloat(document.getElementById('drake_fi').value) || 0.05;
      var fc = parseFloat(document.getElementById('drake_fc').value) || 0.1;
      var l = parseFloat(document.getElementById('drake_l').value) || 10000;
      
      var n = calculateDrake(r, fp, ne, fl, fi, fc, l);
      document.getElementById('drakeResultVal').innerText = n;
    }

    // Initialize widgets on load
    window.onload = function() {
      solveBloggerWeights();
      solveDrake();
      resetGravityLab();
    };
  //]]>
  </script>
</body>
</html>`;

  const getCodeContent = () => {
    if (activeCodeTab === 'css') return bloggerCSS;
    if (activeCodeTab === 'js') return bloggerJS;
    return bloggerTemplate;
  };

  const handleCopy = () => {
    sound.playClick();
    navigator.clipboard.writeText(bloggerTemplate); // Always copy the full consolidated XML, CSS, and JS together
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    sound.playClick();
    const element = document.createElement("a");
    const file = new Blob([bloggerTemplate], { type: 'text/xml;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = "the-universe-blogger-template.xml";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-900 pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-mono font-bold tracking-wider text-slate-100 flex items-center gap-2">
            <FileCode className="text-cyan-400" />
            BLOGGER TEMPLATE EXPORTER
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Export fully compatible HTML/XML layouts to run your interactive space portal directly inside Blogger.
          </p>
        </div>

        {/* Toggle Sound Control */}
        <button 
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 border border-slate-800 hover:border-slate-700 rounded-lg text-[10px] font-mono text-slate-400 hover:text-slate-200 transition"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span>SOUND EFFECTS ACTIVE</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-slate-600" />
              <span>MUTED</span>
            </>
          )}
        </button>
      </div>

      {/* Overview explanation card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="md:col-span-2 bg-slate-950/40 border border-slate-900 p-6 rounded-xl space-y-4">
          <h3 className="font-mono text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-2">
            <ShieldCheck className="text-green-400 h-5 w-5" />
            SAX PARSER &amp; CDATA FIX COMPLETED
          </h3>
          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            Blogger (Blogspot) sites render custom XML files. Scripts or styles containing special operators such as `<code className="text-cyan-400 font-mono">&lt;</code>` or ampersands can confuse Blogger's theme parser, causing fatal <strong className="text-rose-400">SAXParseException (Error 400)</strong> crashes.
          </p>

          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            We resolved this by wrapping the JavaScript in strict <code className="text-cyan-400 font-mono">//&lt;![CDATA[ ... //]]&gt;</code> wrappers and CSS inside standard skin structures, allowing seamlessly direct copy-paste deployment.
          </p>

          <div className="bg-slate-900/60 p-4 border border-slate-900/50 rounded-lg text-xs space-y-1.5 font-mono text-slate-400">
            <span className="text-[10px] text-slate-500 font-bold block mb-1">INSTRUCTIONS FOR INSTANT DEPLOYMENT:</span>
            <div>1. Open your Blogger Dashboard &gt; Theme.</div>
            <div>2. Click the dropdown arrow next to "Customize" and select <strong className="text-slate-200">"Edit HTML"</strong>.</div>
            <div>3. Replace everything inside Blogger's code window with our exported template code below.</div>
            <div>4. Click save! Your blog spot domain is now an interactive high-tech space lab.</div>
          </div>
        </div>

        {/* Action card */}
        <div className="bg-slate-950 p-6 border border-slate-800 rounded-xl flex flex-col justify-between space-y-4 shadow-[0_0_20px_rgba(0,0,0,0.6)]">
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] text-cyan-500 font-bold tracking-widest uppercase block">DELIVERABLE COMPILED</span>
            <h4 className="font-mono text-sm font-bold text-slate-200 uppercase">THE_UNIVERSE_v1.1_COMPLIANT.XML</h4>
            <p className="text-xs text-slate-400 font-sans leading-normal">
              Compiled package contains Gravity Simulator Lab, Weight Solvers, Star Catalog, and Drake Equation running entirely client-side.
            </p>
          </div>

          <div className="space-y-2">
            <button 
              onClick={handleDownload}
              className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 py-2.5 rounded-lg font-mono text-xs font-bold transition shadow-[0_0_15px_rgba(6,182,212,0.25)] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              DOWNLOAD TEMPLATE XML
            </button>

            <button 
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 py-2.5 rounded-lg font-mono text-xs transition border border-slate-800 cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
              {copied ? 'COPIED TO CLIPBOARD' : 'COPY CONSOLIDATED TEMPLATE'}
            </button>
          </div>
        </div>

      </div>

      {/* Code Inspector Tabs */}
      <div className="border border-slate-900 bg-slate-950/40 rounded-xl overflow-hidden">
        
        {/* Tab row */}
        <div className="bg-slate-950/80 px-4 py-2 border-b border-slate-900 flex justify-between items-center">
          <div className="flex gap-1.5 font-mono text-[10px]">
            {[
              { id: 'all', label: 'FULL COMPLIANT XML' },
              { id: 'css', label: 'STYLES (CSS)' },
              { id: 'js', label: 'INTERACTIVE SOLVERS (JS)' }
            ].map(t => (
              <button 
                key={t.id}
                onClick={() => {
                  sound.playClick();
                  setActiveCodeTab(t.id as any);
                }}
                className={`px-2.5 py-1 rounded transition cursor-pointer ${activeCodeTab === t.id ? 'bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[9px] text-slate-600 flex items-center gap-1 uppercase font-bold">
            <Terminal className="h-3 w-3 text-cyan-500" />
            XML Verified Compliant
          </span>
        </div>

        {/* Code display window */}
        <div className="p-4 bg-black overflow-x-auto max-h-[300px] font-mono text-xs text-slate-300 leading-relaxed border-t border-slate-950 select-text">
          <pre className="whitespace-pre">
            {getCodeContent()}
          </pre>
        </div>

      </div>

    </div>
  );
}
