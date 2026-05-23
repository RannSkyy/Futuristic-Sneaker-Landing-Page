import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Heart, Search, ArrowLeft, Grid as GridIcon, 
  ShoppingBag, ScanLine, Compass, User, Sparkles, Check, ArrowRight
} from 'lucide-react';

interface PhoneMockupProps {
  activeScreen: 'home' | 'detail' | 'scanner';
  setActiveScreen: (screen: 'home' | 'detail' | 'scanner') => void;
  selectedColor: { name: string; hex: string; filterClass?: string };
  shoeImage: string;
}

export function PhoneMockup({ activeScreen, setActiveScreen, selectedColor, shoeImage }: PhoneMockupProps) {
  const [favorite, setFavorite] = useState(false);
  const [cartCount, setCartCount] = useState(1);
  const [scanPulse, setScanPulse] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState('Initializing scan sensors...');

  // Simple scan simulator
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeScreen === 'scanner') {
      setScanProgress(0);
      setScanStatus('Initializing scan sensors...');
      
      interval = setInterval(() => {
        setScanProgress((prev) => {
          const next = prev + 5;
          if (next >= 100) {
            setScanStatus('Analysis Complete: 98.4% Material Integrity verified.');
            clearInterval(interval);
            return 100;
          }
          if (next > 75) {
            setScanStatus('Analyzing polymer spring tension...');
          } else if (next > 50) {
            setScanStatus('Registering custom LED active grids...');
          } else if (next > 25) {
            setScanStatus('Destructuring molecular air pocket matrix...');
          }
          return next;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [activeScreen]);

  return (
    <div className="relative mx-auto w-full max-w-[340px] aspect-[9/19.5] rounded-[48px] border-[10px] border-[#152019] bg-[#030604] p-3 shadow-[0_25px_60px_-15px_rgba(34,197,94,0.3)] overflow-hidden scale-100 transition-all duration-500 hover:shadow-[0_25px_70px_rgba(34,197,94,0.45)]">
      {/* Ear Speaker & Camera Notch (Dynamic Island Capsule Style) */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-3">
        <div className="w-1.5 h-1.5 rounded-full bg-[#111] border border-zinc-900"></div>
        <div className="w-8 h-1 rounded-full bg-[#1e293b]"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-[#1e293b]/50"></div>
      </div>

      {/* Screen Container */}
      <div className="w-full h-full rounded-[38px] bg-[#070b09] relative flex flex-col justify-between overflow-hidden pt-6">
        {/* Glow Element in Background corresponding to the reference green glow */}
        <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-emerald-500/20 blur-[60px] pointer-events-none z-0"></div>
        <div className="absolute bottom-20 left-0 w-36 h-36 rounded-full bg-green-500/10 blur-[50px] pointer-events-none z-0"></div>

        <AnimatePresence mode="wait">
          {/* ======================= SCREEN 1: HOME SCREEN ======================= */}
          {activeScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col justify-between p-4 z-10 overflow-y-auto no-scrollbar pb-16"
            >
              {/* Header Profile Row */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-emerald-500/30">
                    <img 
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" 
                      alt="Alex Smith" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-500 font-mono tracking-wider">ATHLETE</p>
                    <h4 className="text-xs font-semibold text-white">Alex Smith</h4>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full bg-[#152019] border border-emerald-500/20 flex items-center justify-center text-white hover:bg-emerald-500/20 transition-all cursor-pointer">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Promo Callout Card */}
              <div className="bg-white rounded-3xl p-4 mb-5 shadow-[0_12px_24px_rgba(0,0,0,0.15)] relative overflow-hidden flex flex-col justify-between min-h-[125px] hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-100/40 rounded-full blur-[20px] pointer-events-none"></div>
                
                <div className="z-10 max-w-[55%]">
                  <h3 className="text-[#070b09] text-base font-bold font-display leading-[1.2] tracking-tight">
                    Explore New Collection
                  </h3>
                  <button 
                    onClick={() => setActiveScreen('detail')}
                    className="mt-3 px-3.5 py-1.5 bg-black text-white text-[9px] font-bold rounded-full flex items-center gap-1 hover:bg-emerald-600 transition-colors"
                  >
                    <span>Explore Now</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>

                {/* Sneaker floating cutout inside Promo */}
                <img 
                  src={shoeImage}
                  alt="Sneaker cutout" 
                  className={`absolute bottom-1 -right-3 w-36 h-24 object-contain filter ${selectedColor.filterClass || 'hue-rotate-0'} drop-shadow-[0_10px_15px_rgba(34,197,94,0.25)]`}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Brand-Neutral Key Features Row */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider">Spesifikasi Utama</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">Status: Aktif</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { name: 'Kinetik', label: '98.4%', logo: '⚡', bg: 'bg-[#152019] text-[#22c55e]' },
                    { name: 'Sensor', label: 'Smart IoT', logo: '📶', bg: 'bg-[#121413] text-zinc-400' },
                    { name: 'Lekuk', label: 'Adaptive', logo: '👣', bg: 'bg-[#121413] text-zinc-400' },
                    { name: 'Karbon', label: 'Eco Mesh', logo: '🌱', bg: 'bg-[#121413] text-zinc-400' },
                  ].map((spec, i) => (
                    <div 
                      key={i} 
                      className={`flex flex-col items-center justify-center p-2 rounded-2xl ${spec.bg} border border-[#22c55e]/10 transition-all hover:border-[#22c55e]/30`}
                    >
                      <span className="text-sm mb-0.5">{spec.logo}</span>
                      <span className="text-[8px] font-bold font-sans truncate w-full text-center block leading-tight text-white mb-0.5">{spec.name}</span>
                      <span className="text-[7px] text-zinc-500 font-mono truncate w-full text-center block">{spec.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Minimized Item Cards */}
              <div className="flex-1">
                <div className="grid grid-cols-2 gap-3 pb-4">
                  {[
                    { name: 'Max Pro Volt', price: '$175', hot: true },
                    { name: 'Grid Chrono', price: '$189', hot: false }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      onClick={() => setActiveScreen('detail')}
                      className="bg-[#121513] rounded-2xl p-2.5 border border-[#1e2b21] hover:border-emerald-500/30 transition-all cursor-pointer relative group flex flex-col justify-between"
                    >
                      <div className="absolute top-1 right-1">
                        <Heart className="w-3.5 h-3.5 text-zinc-500 hover:text-rose-500 transition-colors" />
                      </div>
                      
                      {/* Product display */}
                      <div className="relative aspect-square w-full mb-1 flex items-center justify-center bg-[#070b09] rounded-xl overflow-hidden">
                        <img 
                          src={shoeImage} 
                          alt="Shoe small" 
                          className={`w-[90%] h-[90%] object-contain filter group-hover:scale-105 duration-300 transition-transform ${index === 1 ? 'hue-rotate-90' : 'hue-rotate-0'}`}
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div>
                        <h5 className="text-[10px] text-white font-semibold truncate">{item.name}</h5>
                        <p className="text-[10px] text-emerald-400 font-bold mt-0.5">{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================= SCREEN 2: DETAIL SCREEN ======================= */}
          {activeScreen === 'detail' && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col justify-between p-4 z-10"
            >
              {/* Header Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={() => setActiveScreen('home')}
                  className="w-8 h-8 rounded-full bg-[#152019] flex items-center justify-center text-white hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="w-8 h-8 rounded-full bg-[#152019] flex items-center justify-center text-white hover:bg-emerald-500/20 transition-colors cursor-pointer">
                  <GridIcon className="w-4 h-4" />
                </div>
              </div>

              {/* Headline */}
              <div className="mb-4">
                <h2 className="text-xl font-extrabold text-white leading-tight font-display">
                  Your the best<br />collection
                </h2>
              </div>

              {/* Main Sneaker Presentation Card (Matches reference middle card exactly) */}
              <div className="flex-1 bg-white rounded-[32px] p-5 shadow-[0_15px_30px_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col justify-between min-h-[240px]">
                {/* Custom Color Background Accents */}
                <div 
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 blur-xl transition-colors duration-500"
                  style={{ backgroundColor: selectedColor.hex }}
                ></div>
                
                {/* Title & Favorite Circle */}
                <div className="flex justify-between items-start z-10">
                  <div>
                    <h3 className="text-[#070b09] text-base font-extrabold font-display leading-[1.2]">
                      Air Max Plus<br />Comfort
                    </h3>
                    <p className="text-[9px] text-[#4d514f] font-mono tracking-wider font-semibold mt-1">LTD EDITION SNEAKER</p>
                  </div>
                  <button 
                    onClick={() => setFavorite(!favorite)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all border ${favorite ? 'bg-rose-50 border-rose-100 text-rose-500 shadow-sm' : 'bg-[#e7e8e7] border-black/5 text-[#4d514f] hover:bg-[#d5d7d5]'}`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={favorite ? "currentColor" : "none"} />
                  </button>
                </div>

                {/* Main Shoe High Fidelity Float */}
                <div className="h-40 my-1 relative flex items-center justify-center">
                  <motion.img 
                    src={shoeImage} 
                    alt="Active Sneaker" 
                    key={selectedColor.hex}
                    initial={{ scale: 0.9, rotate: -5, opacity: 0 }}
                    animate={{ scale: 1.05, rotate: -2, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 12 }}
                    className={`w-[105%] h-[105%] object-contain filter ${selectedColor.filterClass || 'hue-rotate-0'} drop-shadow-[0_15px_20px_rgba(0,0,0,0.25)]`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Footer specs - Price & Purchase */}
                <div className="flex justify-between items-center z-10 mt-1">
                  <div>
                    <span className="text-[9px] text-[#717371] font-semibold tracking-wide uppercase">PRICE</span>
                    <p className="text-[#070b09] text-lg font-black font-display tracking-tight leading-none">$175</p>
                  </div>
                  
                  <button 
                    onClick={() => setActiveScreen('scanner')}
                    className="px-5 py-2.5 bg-black hover:bg-emerald-600 text-white text-[10px] font-bold rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Buy Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================= SCREEN 3: SCANNER / CART SCREEN ======================= */}
          {activeScreen === 'scanner' && (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col justify-between p-4 z-10"
            >
              {/* Top Row with Close/Cross Button */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-white font-display tracking-wide uppercase opacity-75">Shopping cart</span>
                <button 
                  onClick={() => setActiveScreen('detail')}
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4 rotate-45" />
                </button>
              </div>

              {/* Scanning Laser Screen Module */}
              <div className="flex-1 border-2 border-[#1f2d23] rounded-[32px] p-4 bg-[#0a0f0c]/60 relative flex flex-col items-center justify-center overflow-hidden">
                {/* 4 Corner Bounding Box indicators like in reference image */}
                <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-slate-300 rounded-tl-md"></div>
                <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-slate-300 rounded-tr-md"></div>
                <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-slate-300 rounded-bl-md"></div>
                <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-slate-300 rounded-br-md"></div>

                {/* Neon scanning laser lines (Moves vertically) */}
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t border-emerald-500/50 h-[2px] bg-gradient-to-r from-transparent via-[#22c55e] to-transparent shadow-[0_0_12px_#22c55e] animate-bounce z-20 pointer-events-none"></div>

                {/* Product display under analysis */}
                <div className="w-[85%] h-[85%] flex items-center justify-center relative">
                  <img 
                    src={shoeImage} 
                    alt="Scanning Sneaker" 
                    className={`max-w-[105%] max-h-[105%] object-contain filter ${selectedColor.filterClass || 'hue-rotate-0'} brightness-90 saturate-125 z-10`}
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Digital Pulse ring block */}
                  <span className="absolute inset-0 border border-emerald-500/20 rounded-full scale-75 animate-ping opacity-25"></span>
                </div>

                {/* Progress Circle bar (minimal design) */}
                {scanProgress < 100 && (
                  <div className="w-full h-[3px] bg-zinc-800 rounded-full overflow-hidden absolute bottom-4 px-4 inset-x-4">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-150"
                      style={{ width: `${scanProgress}%` }}
                    ></div>
                  </div>
                )}
              </div>

              {/* Status block text */}
              <div className="my-3 text-center px-2">
                <p className="text-[10px] text-zinc-400 font-mono leading-relaxed h-10 flex items-center justify-center">
                  {scanProgress < 100 ? (
                    <span className="animate-pulse text-emerald-400">⚡ {scanStatus}</span>
                  ) : (
                    <span className="text-zinc-300">{scanStatus}</span>
                  )}
                </p>
                <p className="text-[9px] text-[#4d514f] mt-1 font-semibold">
                  Please wait a few seconds, we are analyzing the product.
                </p>
              </div>

              {/* Floating scanner page icons action bottom bar */}
              <div className="flex items-center justify-center gap-4 py-2">
                <button 
                  onClick={() => {
                    setCartCount(prev => prev + 1);
                    setActiveScreen('home');
                  }}
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#e1e2e1] transition-all cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    setScanProgress(0);
                    setActiveScreen('scanner');
                  }}
                  className="w-10 h-10 rounded-full bg-[#22c55e] text-[#070b09] flex items-center justify-center hover:bg-emerald-400 font-bold transition-all cursor-pointer shadow-[0_4px_12px_rgba(34,197,94,0.4)]"
                >
                  <ScanLine className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Floating App Tab Nav Bar (Matches bottom of Screen 1 on Home) */}
        {activeScreen !== 'scanner' && (
          <div className="absolute bottom-3 inset-x-3 h-12 bg-white rounded-full flex items-center justify-between px-2.5 z-40 shadow-[0_8px_16px_rgba(0,0,0,0.15)]">
            <button 
              onClick={() => setActiveScreen('home')}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${activeScreen === 'home' ? 'bg-[#22c55e]/10 text-[#22c55e]' : 'text-zinc-500 hover:text-black'}`}
            >
              <Compass className="w-4 h-4" />
            </button>
            
            <button 
              onClick={() => setActiveScreen('detail')}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${activeScreen === 'detail' ? 'bg-[#22c55e]/10 text-[#22c55e]' : 'text-zinc-500 hover:text-black'}`}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Custom 4-dot rounded button from reference image */}
            <button 
              onClick={() => setActiveScreen('scanner')}
              className="w-9 h-9 rounded-full bg-[#22c55e] text-white flex items-center justify-center shadow-md shadow-[#22c55e]/30 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              <div className="grid grid-cols-2 gap-[2px]">
                <span className="w-1 h-1 rounded-sm bg-black"></span>
                <span className="w-1 h-1 rounded-sm bg-black"></span>
                <span className="w-1 h-1 rounded-sm bg-black"></span>
                <span className="w-1 h-1 rounded-sm bg-black"></span>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
