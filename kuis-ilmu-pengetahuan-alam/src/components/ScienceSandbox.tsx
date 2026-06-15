import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, 
  Droplet, 
  Wind, 
  Play, 
  Pause, 
  Thermometer, 
  Sparkles, 
  Compass, 
  HelpCircle,
  Maximize2,
  Atom,
  RefreshCw,
  Info
} from 'lucide-react';

interface SimulationProps {
  onExplore: () => void;
}

export default function ScienceSandbox({ onExplore }: SimulationProps) {
  const [activeTab, setActiveTab] = useState<'matter' | 'photo' | 'solar'>('matter');

  useEffect(() => {
    // Record that user explored the sandbox
    onExplore();
  }, [onExplore]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6" id="sandbox-wrapper">
      {/* Simulation Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Atom className="w-48 h-48 animate-spin" style={{ animationDuration: '30s' }} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/10 text-violet-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Laboratorium Mini Interaktif
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Miniatur Laboratorium Sains</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Eksplorasi fenomena alam secara langsung dengan menyetel tombol-tombol fisis dan mengamati reaksinya secara real-time.
            </p>
          </div>

          {/* Navigation Tab */}
          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-850 self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('matter')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'matter'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Thermometer className="w-4 h-4" /> Zat & Suhu
            </button>
            <button
              onClick={() => setActiveTab('photo')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'photo'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4" /> Fotosintesis
            </button>
            <button
              onClick={() => setActiveTab('solar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'solar'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" /> Orbit Planet
            </button>
          </div>
        </div>
      </div>

      {/* Main Simulation Area */}
      <AnimatePresence mode="wait">
        {activeTab === 'matter' && (
          <motion.div
            key="matter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <MatterSimulator />
          </motion.div>
        )}

        {activeTab === 'photo' && (
          <motion.div
            key="photo"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <PhotosynthesisSimulator />
          </motion.div>
        )}

        {activeTab === 'solar' && (
          <motion.div
            key="solar"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <SolarSystemSimulator />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   1. MATTER SIMULATOR (STATES OF MATTER)
   ========================================== */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

type Substance = 'water' | 'neon' | 'argon';

function MatterSimulator() {
  const [substance, setSubstance] = useState<Substance>('water');
  const [temp, setTemp] = useState<number>(25); // Celsius
  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number | null>(null);

  // Constants mapping based on substance
  const substanceConfig = {
    water: {
      name: 'Air (H₂O)',
      freeze: 0,
      boil: 100,
      color: '#38bdf8',
      info: 'Molekul air tersusun dari dua atom hidrogen dan satu oksigen. Memiliki karakteristik anomali air saat membeku.'
    },
    neon: {
      name: 'Neon (Ne)',
      freeze: -248,
      boil: -246,
      color: '#fb7185',
      info: 'Gas mulia monoatomik. Titik bekunya sangat mendekati nol mutlak, membuat jarak fasenya sangat sempit di bumi.'
    },
    argon: {
      name: 'Argon (Ar)',
      freeze: -189,
      boil: -186,
      color: '#c084fc',
      info: 'Gas lembap golongan VIIIA yang berwujud gas di suhu normal bumi. Sering digunakan dalam lampu pijar.'
    }
  };

  // Determine current state based on temperature
  const config = substanceConfig[substance];
  let stateLabel = 'Cair';
  let stateDesc = 'Molekul bebas meluncur berdekatan satu sama lain, mempertahankan volume stabil.';
  let stateColor = 'text-blue-400 bg-blue-500/10 border-blue-500/20';

  if (temp <= config.freeze) {
    stateLabel = 'Padat (Beku)';
    stateDesc = 'Molekul terikat kuat dalam kisi rasi bergetar lembut di posisinya.';
    stateColor = 'text-sky-400 bg-sky-500/10 border-sky-500/20';
  } else if (temp >= config.boil) {
    stateLabel = 'Gas (Uap)';
    stateDesc = 'Molekul terbang bebas menyebar ke seluruh ruang wadah dengan energi kinetik tinggi.';
    stateColor = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  }

  // Initialize Particles (36 molecules inside safety box)
  useEffect(() => {
    const particles: Particle[] = [];
    const count = 48;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: 40 + Math.random() * 220,
        y: 80 + Math.random() * 140,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2
      });
    }
    particlesRef.current = particles;
  }, [substance]);

  // Main canvas rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Heat and speed logic multiplier
    // Higher temp = faster movement. Cryogenic temperatures = slow/no movement.
    const tempK = temp + 273; // Kelvin approx
    const speedMultiplier = Math.max(0.02, Math.min(6, (tempK) / 298));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Beaker container border
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(30, 40);
      ctx.lineTo(30, height - 30);
      ctx.lineTo(width - 30, height - 30);
      ctx.lineTo(width - 30, 40);
      ctx.stroke();

      // Inside boundaries
      const left = 32;
      const right = width - 32;
      const bottom = height - 32;
      const top = 35;

      const particles = particlesRef.current;

      // Update positions
      if (isPlaying) {
        particles.forEach((p, idx) => {
          let speedFactor = speedMultiplier;
          // Water solid structure behaves different from normal gas
          const isSolid = temp <= config.freeze;
          const isLiquid = temp > config.freeze && temp < config.boil;

          if (isSolid) {
            // solid lattices: pull towards localized grid nodes
            const gridCols = 8;
            const row = Math.floor(idx / gridCols);
            const col = idx % gridCols;
            const targetX = 60 + col * 26 + (row % 2) * 12;
            const targetY = height - 50 - row * 22;

            // gentle vibrate
            const vibrateAmp = 0.5 + (temp + 273) * 0.003;
            p.x += (targetX - p.x) * 0.1 + (Math.random() - 0.5) * vibrateAmp;
            p.y += (targetY - p.y) * 0.1 + (Math.random() - 0.5) * vibrateAmp;
          } else if (isLiquid) {
            // liquid: float to bottom, crawl on each other
            p.vx += (Math.random() - 0.5) * 0.2;
            p.vy += 0.15; // light gravity pull down
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;

            // bound check
            if (p.x < left + 10) { p.x = left + 10; p.vx *= -0.5; }
            if (p.x > right - 10) { p.x = right - 10; p.vx *= -0.5; }
            if (p.y > bottom - 10) { p.y = bottom - 10; p.vy *= -0.3; }
            // prevent overflow at normal states
            if (p.y < height - 120) { p.vy += 0.25; }
          } else {
            // gas: high dispersion speed, bounces everywhere
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;

            if (p.x < left + 10) { p.x = left + 10; p.vx *= -1; }
            if (p.x > right - 10) { p.x = right - 10; p.vx *= -1; }
            if (p.y < top + 10) { p.y = top + 10; p.vy *= -1; }
            if (p.y > bottom - 10) { p.y = bottom - 10; p.vy *= -1; }
          }
        });
      }

      // Draw particles
      particles.forEach((p, idx) => {
        ctx.fillStyle = config.color;
        ctx.shadowColor = config.color;
        
        ctx.beginPath();
        // Water is special (V shaped H2O graphic with tiny arms)
        if (substance === 'water') {
          // Inner main oxygen ball
          ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
          ctx.fill();
          // Two tiny hydrogen lobes
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x - 5, p.y - 5, 4, 0, Math.PI * 2);
          ctx.arc(p.x + 5, p.y - 5, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Gas atom ball
          ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      requestRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [substance, temp, isPlaying, config.freeze, config.boil]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="matter-simulator-container">
      {/* Simulation Controls Panel */}
      <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-violet-400" /> Pengatur Kalor & Fase Zat
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              Atur suhu laboratorium untuk melihat bagaimana molekul atom beralih fase dari beku hingga menguap berkobar.
            </p>
          </div>

          {/* Substance selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pilih Zat Kimia</label>
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-xl">
              {(['water', 'neon', 'argon'] as Substance[]).map((sub) => (
                <button
                  key={sub}
                  onClick={() => {
                    setSubstance(sub);
                    if (sub === 'water') setTemp(25);
                    else if (sub === 'neon') setTemp(-247);
                    else setTemp(-187);
                  }}
                  className={`py-2 px-1 rounded-lg text-xs font-medium text-center transition-all ${
                    substance === sub 
                      ? 'bg-slate-800 text-white font-semibold border border-slate-700' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {substanceConfig[sub].name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="space-y-3 bg-slate-950/50 p-4 rounded-xl border border-slate-850">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-400 uppercase">Suhu Ruang</span>
              <span className="text-sm font-mono font-bold text-violet-400 bg-violet-950/50 px-2 py-0.5 rounded border border-violet-800/30">
                {temp} °C
              </span>
            </div>
            
            <input 
              type="range"
              min={substance === 'water' ? -50 : substance === 'neon' ? -270 : -220}
              max={substance === 'water' ? 150 : substance === 'neon' ? -210 : -150}
              value={temp}
              onChange={(e) => setTemp(parseInt(e.target.value))}
              className="w-full accent-violet-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />

            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>{substance === 'water' ? '-50 °C' : substance === 'neon' ? '-270 °C' : '-220 °C'}</span>
              <span>{substance === 'water' ? '150 °C' : substance === 'neon' ? '-210 °C' : '-150 °C'}</span>
            </div>

            {/* Quick calibration buttons */}
            <div className="flex justify-between gap-2 pt-2 border-t border-slate-900">
              <button 
                onClick={() => setTemp(substance === 'water' ? -25 : substance === 'neon' ? -260 : -200)}
                className="flex-1 py-1 px-2 border border-sky-500/10 text-sky-400 bg-sky-950/20 hover:bg-sky-900/30 text-[10px] font-semibold rounded-lg transition-all"
              >
                Dinginkan (Padat)
              </button>
              <button 
                onClick={() => setTemp(substance === 'water' ? 50 : substance === 'neon' ? -247 : -1875)}
                className="flex-1 py-1 px-2 border border-blue-500/10 text-blue-400 bg-blue-950/20 hover:bg-blue-900/30 text-[10px] font-semibold rounded-lg transition-all"
              >
                Suhu Kamar (Cair)
              </button>
              <button 
                onClick={() => setTemp(substance === 'water' ? 120 : substance === 'neon' ? -220 : -160)}
                className="flex-1 py-1 px-2 border border-amber-500/10 text-amber-400 bg-amber-950/20 hover:bg-amber-900/30 text-[10px] font-semibold rounded-lg transition-all"
              >
                Panaskan (Gas)
              </button>
            </div>
          </div>

          {/* Current State Indicator */}
          <div className={`p-4 rounded-xl border ${stateColor} transition-all`}>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Fase: {stateLabel}</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">{stateDesc}</p>
          </div>
        </div>

        {/* Informative Science Fact Footer */}
        <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl mt-6 lg:mt-0 flex gap-3 text-slate-400">
          <Info className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong className="text-slate-200">Fakta Unik:</strong> {config.info}
          </p>
        </div>
      </div>

      {/* Simulator Canvas View */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-between min-h-[440px] relative overflow-hidden">
        {/* Play/Pause control */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all"
            title={isPlaying ? "Jeda Simulasi" : "Mulai Simulasi"}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>

        {/* Science beaker label */}
        <div className="self-start text-xs font-mono text-slate-500 select-none">
          LAB_CHAMBER_01_A // {config.name.toUpperCase()}
        </div>

        {/* Actual beaker element rendering on HTML Canvas */}
        <div className="my-auto relative max-w-[340px] w-full">
          <canvas 
            ref={canvasRef} 
            width={320} 
            height={280} 
            className="mx-auto rounded-xl drop-shadow-2xl" 
          />
          {/* Flame element inside canvas wrapper */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none">
            {temp >= config.boil && (
              <motion.div 
                animate={{ scale: [1, 1.1, 1], y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 0.6 }}
                className="w-16 h-12 bg-amber-500/30 blur-md rounded-full"
              />
            )}
            {temp <= config.freeze && (
              <motion.div 
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-16 bg-sky-400/10 blur-lg rounded-full"
              />
            )}
          </div>
        </div>

        {/* Phase Scale visualizer */}
        <div className="w-full mt-4 flex items-center justify-between border-t border-slate-900 pt-4 text-xs select-none">
          <div className="flex items-center gap-1.5 font-semibold text-sky-400">
            <span className="w-2 h-2 rounded-full bg-sky-500" /> Padat (Beku)
          </div>
          <div className="h-1 flex-1 mx-3 bg-gradient-to-r from-sky-500 via-blue-500 to-amber-500 rounded-full" />
          <div className="flex items-center gap-1.5 font-semibold text-amber-500">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> Gas (Menguap)
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   2. PHOTOSYNTHESIS SIMULATOR (FOOD CREATOR)
   ========================================== */
function PhotosynthesisSimulator() {
  const [sunlight, setSunlight] = useState<boolean>(true);
  const [water, setWater] = useState<boolean>(true);
  const [co2, setCo2] = useState<boolean>(true);
  
  // React to change, calculating efficiency
  const allIngredients = sunlight && water && co2;
  const growthPercent = allIngredients ? 100 : sunlight || water || co2 ? 40 : 10;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="photosynthesis-simulator">
      {/* Simulation Dashboard */}
      <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sun className="w-5 h-5 text-emerald-400" /> Lab Mandiri Fotosintesis
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              Aktifkan ketiga komponen dasar untuk membantu tanaman memproduksi makanan dan bertumbuh dengan lebat.
            </p>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-3 pt-2">
            {/* sunlight */}
            <button
              onClick={() => setSunlight(!sunlight)}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                sunlight 
                  ? 'bg-amber-950/40 border-amber-700/40 text-amber-300' 
                  : 'bg-slate-950/60 border-slate-900 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sun className={`w-5 h-5 ${sunlight ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
                <div className="text-left">
                  <div className="text-xs font-bold leading-none">Energi Cahaya (Fotolistrik)</div>
                  <div className="text-[10px] opacity-75 mt-0.5">Sinar matahari memicu reaksi terang kimia</div>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${sunlight ? 'bg-amber-500/20' : 'bg-slate-850'}`}>
                {sunlight ? 'AKTIF' : 'MATIKAN'}
              </span>
            </button>

            {/* water */}
            <button
              onClick={() => setWater(!water)}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                water 
                  ? 'bg-blue-950/40 border-blue-700/40 text-blue-300' 
                  : 'bg-slate-950/60 border-slate-900 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Droplet className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs font-bold leading-none">Air Tanah (H₂O)</div>
                  <div className="text-[10px] opacity-75 mt-0.5">Diserap rambut akar membawa hara mineral</div>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${water ? 'bg-blue-500/20' : 'bg-slate-850'}`}>
                {water ? 'TERSEDIA' : 'HABIS'}
              </span>
            </button>

            {/* carbon dioxide */}
            <button
              onClick={() => setCo2(!co2)}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                co2 
                  ? 'bg-emerald-950/40 border-emerald-700/40 text-emerald-300' 
                  : 'bg-slate-950/60 border-slate-900 text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Wind className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs font-bold leading-none">Karbon Dioksida (CO₂)</div>
                  <div className="text-[10px] opacity-75 mt-0.5">Diserap daun lewat celah stomata udara</div>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${co2 ? 'bg-emerald-500/20' : 'bg-slate-850'}`}>
                {co2 ? 'BANYAK' : 'SEDIKIT'}
              </span>
            </button>
          </div>

          {/* Efficiency status */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850">
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <span className="font-semibold text-slate-400">Laju Fotosintesis Tanaman</span>
              <span className={`font-bold ${allIngredients ? 'text-emerald-400' : 'text-amber-500'}`}>
                {growthPercent}%
              </span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  allIngredients ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${growthPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-2">
              {allIngredients 
                ? 'Sangat Sempurna! Tanaman membakar CO2 + H2O menjadi Oksigen (O2) segar dan molekul glukosa bergizi.' 
                : 'Laju lambat atau terhenti. Tanaman membutuhkan ketiganya sekaligus untuk memicu fotosintesis.'}
            </p>
          </div>
        </div>

        {/* Reaction Formula Box */}
        <div className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl text-center select-none mt-6 lg:mt-0">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Persamaan Kimia Fotosintesis</div>
          <div className="font-mono text-xs text-white bg-slate-900 border border-slate-800 p-2.5 rounded-lg flex justify-center items-center gap-1.5 flex-wrap">
            <span className={co2 ? 'text-emerald-400 font-bold' : 'text-slate-600'}>6CO₂</span>
            <span className="text-slate-500">+</span>
            <span className={water ? 'text-blue-400 font-bold' : 'text-slate-600'}>6H₂O</span>
            <span className={`text-slate-400 border border-dashed px-1 rounded-md ${sunlight ? 'border-amber-500 text-amber-400' : 'border-slate-800'}`}>
              Energi Cahaya
            </span>
            <span className="text-slate-500">→</span>
            <span className={allIngredients ? 'text-yellow-400 font-bold' : 'text-slate-600'}>C₆H₁₂O₆ (Glukosa)</span>
            <span className="text-slate-500">+</span>
            <span className={allIngredients ? 'text-sky-400 font-bold' : 'text-slate-600'}>6O₂</span>
          </div>
        </div>
      </div>

      {/* Visual representation */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 min-h-[440px] flex flex-col items-center justify-between relative overflow-hidden">
        {/* Sky gradient driven by sunlight toggle */}
        <div className={`absolute inset-x-0 top-0 h-48 transition-all duration-1000 ${
          sunlight ? 'bg-gradient-to-b from-amber-950/20 to-transparent' : 'bg-gradient-to-b from-slate-950 to-transparent'
        }`} />

        {/* Floating atmospheric elements */}
        {allIngredients && (
          <>
            {/* O2 oxygen elements rising */}
            <motion.div 
              animate={{ y: [260, 40], x: [100, 80, 110], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeOut' }}
              className="absolute left-1/4 text-sky-400 text-[10px] font-mono border border-sky-500/20 bg-sky-950/40 px-1.5 py-0.5 rounded-full"
            >
              +6O₂ (Oksigen)
            </motion.div>
            <motion.div 
              animate={{ y: [280, 60], x: [200, 220, 190], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeOut' }}
              className="absolute right-1/4 text-sky-400 text-[10px] font-mono border border-sky-500/20 bg-sky-950/40 px-1.5 py-0.5 rounded-full"
            >
              +6O₂
            </motion.div>
          </>
        )}

        {/* Sun source element */}
        {sunlight && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-6 left-6 flex flex-col items-center gap-1 text-amber-400 text-xs font-mono"
          >
            <Sun className="w-8 h-8 animate-spin" style={{ animationDuration: '24s' }} />
            <span>Foton Sinar</span>
          </motion.div>
        )}

        {/* Cloud/Rain source element if water on */}
        {water && (
          <motion.div 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute top-6 right-6 flex flex-col items-center gap-1 text-blue-400 text-xs font-mono"
          >
            <Droplet className="w-6 h-6 animate-bounce" />
            <span>Air Tanah</span>
          </motion.div>
        )}

        <div className="self-start text-xs font-mono text-slate-500 select-none z-10">
          CHAMBER_PHOTOSYNTHESIS_LIVE
        </div>

        {/* Drawing of plant and pot */}
        <div className="relative w-full max-w-[280px] h-[240px] flex items-end justify-center z-10 mt-6">
          {/* Plant pot */}
          <div className="w-24 h-16 bg-amber-850 border border-amber-700/40 rounded-b-xl relative z-10">
            <div className="w-26 h-3 bg-amber-800 border border-amber-600/30 -mx-1 rounded-full" />
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-amber-400">TANAH</div>
          </div>

          {/* Plant Stem */}
          <motion.div 
            animate={{ height: growthPercent === 100 ? 110 : growthPercent === 40 ? 60 : 30 }}
            className="absolute bottom-16 w-3.5 bg-emerald-600 origin-bottom rounded-t"
            style={{ height: '30px' }}
          >
            {/* Leaves popping up with conditions */}
            {growthPercent >= 40 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -left-12 top-2 w-12 h-6 bg-emerald-500 rounded-l-full rounded-tr-full origin-right rotate-[20deg] border border-emerald-400/25 flex items-center justify-center text-[8px] text-white font-mono"
              >
                Daun
              </motion.div>
            )}

            {growthPercent === 100 && (
              <>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-12 top-6 w-12 h-6 bg-emerald-500 rounded-r-full rounded-tl-full origin-left -rotate-[20deg] border border-emerald-400/25 flex items-center justify-center text-[8px] text-white font-mono"
                >
                  Stomata
                </motion.div>
                {/* Beautiful flower blooming */}
                <motion.div 
                  initial={{ scale: 0, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  className="absolute -top-10 -left-3.5 w-10.5 h-10.5 flex items-center justify-center"
                >
                  <span className="absolute w-8 h-8 bg-pink-500 rounded-full mix-blend-screen opacity-90 animate-pulse" />
                  <span className="absolute w-5 h-5 bg-yellow-400 rounded-full" />
                  <span className="absolute text-[8px] font-bold text-pink-900 leading-none">MEKAR</span>
                </motion.div>
              </>
            )}
          </motion.div>

          {/* ROOTS showing absorb water */}
          {water && (
            <div className="absolute -bottom-1 w-20 flex justify-between px-2 text-[10px] select-none text-blue-400">
              <span className="animate-pulse">↑ H₂O</span>
              <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>↑ H₂O</span>
            </div>
          )}
        </div>

        {/* Footer label */}
        <div className="text-[10px] text-slate-500">
          Tips: Aktifkan ketiganya untuk mekar secara penuh!
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   3. SOLAR SYSTEM SIMULATOR (PLANETS)
   ========================================== */
interface PlanetInfo {
  name: string;
  color: string;
  size: number;
  orbitRadius: number;
  period: string;
  characteristic: string;
}

function SolarSystemSimulator() {
  const [speed, setSpeed] = useState<number>(1); // Orbits velocity
  const [selectedPlanet, setSelectedPlanet] = useState<number>(2); // Default Earth
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  const planets: PlanetInfo[] = [
    { name: 'Merkurius', color: '#94a3b8', size: 5, orbitRadius: 40, period: '88 hari', characteristic: 'Planet terkecil dan terdekat. Suhu ekstrim ekstrem karena tak ber-atmosfer.' },
    { name: 'Venus', color: '#f59e0b', size: 10, orbitRadius: 65, period: '225 hari', characteristic: 'Planet terpanas karena dilapisi awan gas CO2 efek rumah kaca ekstrem.' },
    { name: 'Bumi', color: '#3b82f6', size: 11, orbitRadius: 95, period: '365 hari', characteristic: 'Satu-satunya pelindung kehidupan dengan air cair melimpah dan atmosfer kaya oksigen.' },
    { name: 'Mars', color: '#ef4444', size: 8, orbitRadius: 125, period: '687 hari', characteristic: 'Planet merah berdebu besi oksida berkarat. Memiliki gunung berapi rahasia tertinggi.' }
  ];

  // Rotate planets automatically
  useEffect(() => {
    if (!isRotating) return;
    const interval = setInterval(() => {
      setTime(prev => prev + speed * 1.5);
    }, 40);
    return () => clearInterval(interval);
  }, [isRotating, speed]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="solar-system-simulator">
      {/* Simulation Controls */}
      <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-sky-400" /> Pengatur Orbit Planet
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              Atur kecepatan orbit planet dalam mengelilingi matahari fiktif kita dan klik planet untuk membaca informasi karakteristik fisisnya.
            </p>
          </div>

          {/* Speed slider */}
          <div className="space-y-3 bg-slate-950/50 p-4 rounded-xl border border-slate-850">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-400">Kecepatan Orbital</span>
              <span className="font-mono text-xs font-bold text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-850">
                {speed}x Laju
              </span>
            </div>
            <input 
              type="range"
              min="0"
              max="4"
              step="0.5"
              value={speed}
              disabled={!isRotating}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full accent-sky-500 h-2 bg-slate-800 rounded-lg cursor-pointer disabled:opacity-40"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>Diam</span>
              <span>Sangat Cepat</span>
            </div>
          </div>

          {/* Planet Selector list */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Karakteristik Fisik</label>
            <div className="grid grid-cols-2 gap-2">
              {planets.map((p, idx) => (
                <button
                  key={p.name}
                  onClick={() => setSelectedPlanet(idx)}
                  className={`flex items-center gap-2 p-3 text-xs text-left rounded-xl border transition-all ${
                    selectedPlanet === idx 
                      ? 'bg-sky-950/40 border-sky-500/35 text-white font-semibold' 
                      : 'bg-slate-950/45 border-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <div>
                    <div className="font-bold leading-none">{p.name}</div>
                    <div className="text-[10px] opacity-75 mt-0.5">Orbit: {p.period}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Planet Fact sheet */}
          <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: planets[selectedPlanet].color }} />
              <span className="text-xs font-bold text-white uppercase">{planets[selectedPlanet].name}</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">{planets[selectedPlanet].characteristic}</p>
          </div>
        </div>

        {/* Orbital info */}
        <div className="bg-slate-950 p-3.5 rounded-xl text-center select-none mt-6 lg:mt-0 text-[10px] text-slate-500 leading-relaxed">
          Semakin dekat sebuah planet ke Bintang Tata Surya (Sun), periode rotasi orbitnya menjadi jauh lebih kencang (Hukum Kepler III).
        </div>
      </div>

      {/* Galaxy viewer map */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 min-h-[440px] flex flex-col items-center justify-between relative overflow-hidden select-none">
        {/* Play/Pause Control */}
        <button
          onClick={() => setIsRotating(!isRotating)}
          className="absolute top-4 right-4 p-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all"
        >
          {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        <div className="self-start text-xs font-mono text-slate-500 select-none">
          SYSTEM_ORBIT_ASTRONOMY_3D
        </div>

        {/* Orbit container */}
        <div className="relative w-full aspect-square max-w-[340px] flex items-center justify-center my-auto">
          {/* Main SUN central */}
          <div className="w-14 h-14 bg-amber-500 rounded-full border border-orange-500 flex items-center justify-center shadow-[0_0_30px_#f97316] relative z-20">
            <span className="text-[10px] font-extrabold text-orange-950">SOLAR</span>
          </div>

          {/* Orbits lines and planet balls */}
          {planets.map((p, idx) => {
            // Speed scaling of orbits (Kepler: closer travels faster)
            const speedModifier = 1 / (idx + 1);
            // math coordinate
            const angle = (time * speedModifier * (Math.PI / 180));
            const posX = Math.cos(angle) * p.orbitRadius;
            const posY = Math.sin(angle) * p.orbitRadius;

            return (
              <React.Fragment key={p.name}>
                {/* Ring Orbit */}
                <div 
                  className={`absolute border border-dashed rounded-full pointer-events-none transition-colors ${
                    selectedPlanet === idx ? 'border-sky-500/40' : 'border-slate-800'
                  }`}
                  style={{ 
                    width: `${p.orbitRadius * 2}px`, 
                    height: `${p.orbitRadius * 2}px` 
                  }}
                />

                {/* Planet ball on orbit */}
                <button
                  onClick={() => setSelectedPlanet(idx)}
                  className={`absolute rounded-full flex flex-col items-center group z-30 transition-shadow ${
                    selectedPlanet === idx ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-slate-950' : 'hover:ring-1 hover:ring-slate-700'
                  }`}
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    transform: `translate(${posX}px, ${posY}px)`,
                    boxShadow: `0 0 10px ${p.color}`
                  }}
                  title={p.name}
                >
                  {/* Hover visual label tag */}
                  <span className="hidden group-hover:block absolute -top-6 bg-slate-900 text-slate-300 text-[8px] font-mono whitespace-nowrap py-0.5 px-1.5 rounded border border-slate-700">
                    {p.name}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Interactive Tip bar */}
        <div className="text-[10px] text-slate-500 flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-sky-500" /> Klik titik planet pada cakram orbit untuk detail lengkap.
        </div>
      </div>
    </div>
  );
}
