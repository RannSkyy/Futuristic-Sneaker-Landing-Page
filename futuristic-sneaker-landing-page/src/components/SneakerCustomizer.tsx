import { useState } from 'react';
import { motion } from 'motion/react';
import { Sneaker } from '../types';
import { Zap, Cpu, ShieldCheck, HelpCircle, Activity, Sparkles, Sliders } from 'lucide-react';

interface SneakerCustomizerProps {
  sneaker: Sneaker;
  selectedColor: { name: string; hex: string; filterClass?: string };
  setSelectedColor: (color: { name: string; hex: string; filterClass?: string }) => void;
  onPreOrder: (colorHex: string) => void;
}

export function SneakerCustomizer({ sneaker, selectedColor, setSelectedColor, onPreOrder }: SneakerCustomizerProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'led' | 'eco'>('specs');
  const [rotationDeg, setRotationDeg] = useState(-3);

  // Dynamic telemetry calculations based on selected color hue
  const getTelemetry = () => {
    switch (selectedColor.hex) {
      case '#06b6d4': // cyan
        return { voltage: '4.8V', frequency: '340Hz', heat: '24°C', efficiency: '99.1%', spectral: 'CYAN_LASER' };
      case '#ef4444': // red
        return { voltage: '5.2V', frequency: '400Hz', heat: '29°C', efficiency: '96.4%', spectral: 'THERMO_RED' };
      case '#a855f7': // purple
        return { voltage: '5.0V', frequency: '380Hz', heat: '26°C', efficiency: '98.2%', spectral: 'PLASMA_VIOLET' };
      case '#a3e635': // lime
        return { voltage: '4.6V', frequency: '320Hz', heat: '23°C', efficiency: '99.5%', spectral: 'ECO_LIME' };
      default: // green
        return { voltage: '4.7V', frequency: '350Hz', heat: '22°C', efficiency: '98.8%', spectral: 'BIOMETRIC_GREEN' };
    }
  };

  const telemetry = getTelemetry();

  return (
    <div className="bg-[#0b0f0c] border border-emerald-500/10 rounded-[32px] p-6 lg:p-8 relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
      {/* Decorative cyber grids in backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#152019_1px,transparent_1px),linear-gradient(to_bottom,#152019_1px,transparent_1px)] bg-[size:24px_24px] opacity-10 pointer-events-none"></div>
      
      {/* Immersive glow background */}
      <div 
        className="absolute -top-40 -left-40 w-80 h-80 rounded-full blur-[100px] opacity-20 transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: selectedColor.hex }}
      ></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Visual Sneaker Preview Stage */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="mb-2 text-center">
            <span className="px-3 py-1 bg-[#152019] text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest rounded-full border border-emerald-500/20">
              LED Active Customizer Labs
            </span>
            <h3 className="text-2xl font-bold font-display text-white mt-2">Personalize Your Pulse</h3>
          </div>

          {/* Interactive display Stage with a glowing orb background */}
          <div className="w-full aspect-[4/3] max-w-[450px] relative flex items-center justify-center p-6 bg-[#070b08]/80 rounded-[28px] border border-[#1a291f] shadow-inner mt-4 overflow-hidden group">
            
            {/* Glowing backdrop matching chosen LED color */}
            <div 
              className="absolute w-[220px] h-[220px] rounded-full blur-[50px] transition-all duration-700 opacity-25"
              style={{ backgroundColor: selectedColor.hex }}
            ></div>

            {/* Stage Rings */}
            <div className="absolute w-[280px] h-[280px] border border-[#1b2b20]/40 rounded-full"></div>
            <div className="absolute w-[180px] h-[180px] border border-[#225030]/20 rounded-full animate-spin-slow"></div>

            {/* Interactive Sneaker floating */}
            <motion.div
              animate={{ 
                y: [0, -8, 0],
                rotate: [rotationDeg, rotationDeg + 1, rotationDeg]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="z-10 cursor-pointer relative"
              onClick={() => setRotationDeg((prev) => (prev === -3 ? 2 : -3))}
            >
              <img 
                src={sneaker.image} 
                alt={sneaker.name} 
                className={`max-w-[105%] h-auto object-contain transition-all duration-700 filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.65)] ${selectedColor.filterClass || 'hue-rotate-0'}`}
                referrerPolicy="no-referrer"
              />
              
              {/* LED glow overlay coordinates matching sole design lines */}
              <div 
                className="absolute inset-0 mask-image opacity-30 mix-blend-screen pointer-events-none blur-sm animate-pulse"
                style={{ backgroundColor: selectedColor.hex }}
              ></div>
            </motion.div>

            {/* Floating click prompt */}
            <span className="absolute bottom-3 text-[10px] text-zinc-500 font-mono group-hover:text-zinc-300 transition-colors flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#22c55e]" /> Klik sepatu untuk toggle sudut kemiringan
            </span>
          </div>

          {/* Tech Data Readout Grid */}
          <div className="grid grid-cols-5 gap-2 w-full mt-4 bg-black/40 p-3 rounded-2xl border border-emerald-500/5 font-mono text-[10px]">
            <div className="text-center border-r border-[#152019] py-1">
              <p className="text-[#4d514f] uppercase font-bold text-[8px]">Spectral ID</p>
              <p className="font-bold text-white mt-1 truncate px-1" style={{ color: selectedColor.hex }}>{telemetry.spectral}</p>
            </div>
            <div className="text-center border-r border-[#152019] py-1">
              <p className="text-[#4d514f] uppercase font-bold text-[8px]">CORE VOLT</p>
              <p className="font-bold text-[#fafafa] mt-1">{telemetry.voltage}</p>
            </div>
            <div className="text-center border-r border-[#152019] py-1">
              <p className="text-[#4d514f] uppercase font-bold text-[8px]">PULSE FREQ</p>
              <p className="font-bold text-[#fafafa] mt-1">{telemetry.frequency}</p>
            </div>
            <div className="text-center border-r border-[#152019] py-1">
              <p className="text-[#4d514f] uppercase font-bold text-[8px]">TEMP CELS</p>
              <p className="font-bold text-emerald-400 mt-1">{telemetry.heat}</p>
            </div>
            <div className="text-center py-1">
              <p className="text-[#4d514f] uppercase font-bold text-[8px]">EFFICIENCY</p>
              <p className="font-bold text-green-400 mt-1">{telemetry.efficiency}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Options and Customizer controls */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header Info */}
          <div>
            <span className="text-[11px] text-[#22c55e] font-bold font-mono tracking-widest uppercase">
              // ACTIVE SNEAKER: {sneaker.name}
            </span>
            <h2 className="text-3xl font-extrabold font-display text-white mt-1 leading-tight">
              Aksesori LED Terintegrasi
            </h2>
            <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
              Dilengkapi dengan modul daya polimer yang fleksibel, atur palet warna LED Anda langsung dari ponsel Anda. Desain tabung termoplastik pintar ini mengubah energi kinetik langkah Anda menjadi daya sirkuit yang konstan.
            </p>
          </div>

          {/* Active Colors selector block (Indonesian: "gunakan icon cdm untuk icon" - standard icons used) */}
          <div className="p-4 bg-[#070b08] rounded-2xl border border-[#1a291f]">
            <p className="text-xs font-bold text-zinc-300 font-display mb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-500" /> PILIH WARNA LED AKTIF
            </p>
            <div className="flex flex-wrap gap-3">
              {sneaker.colors.map((color, idx) => {
                const isSelected = selectedColor.hex === color.hex;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border transition-all text-xs font-semibold cursor-pointer ${isSelected ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'bg-black/40 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:bg-black/60'}`}
                  >
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    ></span>
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tabbed Interactive Feature Panel */}
          <div className="space-y-3">
            <div className="flex border-b border-[#152019] gap-4">
              {[
                { id: 'specs', name: 'Fitur Pintar' },
                { id: 'led', name: 'Sistem Kabel LED' },
                { id: 'eco', name: 'Komponen Eco' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-2.5 text-xs font-bold transition-all relative cursor-pointer ${activeTab === tab.id ? 'text-white font-semibold' : 'text-zinc-500 hover:text-white'}`}
                >
                  {tab.name}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#22c55e]"></span>
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[140px] text-zinc-400 text-xs py-2 leading-relaxed">
              {activeTab === 'specs' && (
                <ul className="space-y-2.5">
                  {sneaker.features.map((feature, i) => (
                    <li key={i} className="flex gap-2.5 items-start">
                      <span className="w-5 h-5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-[10px] shrink-0 font-mono">
                        0{i + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'led' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p><strong>Daya Kinetik Berkelanjutan:</strong> Menggunakan sirkuit transduser piezoelektrik mini di tumit sepatu. Setiap ketukan di aspal memanen sirkuit daya mikro.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Cpu className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p><strong>Aplikasi Bluetooth Companion:</strong> Sinkronkan dengan detak jantung Anda untuk menciptakan denyut cahaya dinamis saat berlari malam.</p>
                  </div>
                </div>
              )}

              {activeTab === 'eco' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                    <p><strong>Bahan Ramah Lingkungan:</strong> 72% poliuretan termoplastik didaur ulang dari sampah kaca mobil, dan sol karet yang terbuat dari resin nabati alami bersertifikat.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Activity className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <p><strong>Daya Tahan Tinggi:</strong> Dirancang untuk menempuh jarak lebih dari 2.200 kilometer tanpa degradasi performa atau keausan sol dalam.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Pre-order trigger action button */}
          <button
            onClick={() => onPreOrder(selectedColor.hex)}
            className="w-full py-4 bg-[#22c55e] hover:bg-emerald-400 active:scale-[0.99] text-[#070b09] font-black text-sm uppercase rounded-2xl transition-all shadow-lg shadow-emerald-500/10 cursor-pointer flex items-center justify-center gap-2 font-display"
          >
            <span>Pesan Pre-Order Warna Ini</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
