import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  SNEAKERS, 
  TESTIMONIALS 
} from './data';
import { Sneaker } from './types';
import { PhoneMockup } from './components/PhoneMockup';
import { SneakerCustomizer } from './components/SneakerCustomizer';
import { ShoeScanner } from './components/ShoeScanner';
import { PreOrderForm } from './components/PreOrderForm';
import { SneakerCatalog } from './components/SneakerCatalog';
import { 
  Sparkles, Zap, Cpu, Compass, PhoneCall, ShieldCheck, 
  MessageSquare, Star, ArrowRight, ArrowDown, ChevronRight, Check, Play
} from 'lucide-react';

export default function App() {
  const [activeSneakerId, setActiveSneakerId] = useState<string>('air-max-comfort');
  
  // Selected sneaker object
  const activeSneaker = SNEAKERS.find(s => s.id === activeSneakerId) || SNEAKERS[0];
  
  // Selected color state, defaulting to first item
  const [selectedColor, setSelectedColor] = useState(activeSneaker.colors[0]);

  // Handle active sneaker change and sync color
  const handleActiveSneakerChange = (id: string) => {
    setActiveSneakerId(id);
    const shoe = SNEAKERS.find(s => s.id === id);
    if (shoe) {
      setSelectedColor(shoe.colors[0]);
    }
  };

  // Interactive phone screen active selector state
  const [phoneScreen, setPhoneScreen] = useState<'home' | 'detail' | 'scanner'>('detail');

  // Trigger from catalog card button
  const handleCustomizeTrigger = (shoe: Sneaker) => {
    setActiveSneakerId(shoe.id);
    setSelectedColor(shoe.colors[0]);
    setPhoneScreen('detail');
    
    // Smooth scroll down to workshop segment
    document.getElementById('customizer-laboratory')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Pre-order trigger action
  const handlePreOrderTrigger = (colorHex: string) => {
    setSelectedColor(activeSneaker.colors.find(c => c.hex === colorHex) || activeSneaker.colors[0]);
    
    // Smooth scroll to pre-order form
    document.getElementById('order-registry-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#030704] text-slate-100 overflow-x-hidden font-sans">
      
      {/* Immersive Glowing Backdrop blobs (exact reference theme) */}
      <div className="absolute top-[8%] left-[2%] w-[25vw] h-[25vw] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute top-[35%] right-[2%] w-[33vw] h-[33vw] rounded-full bg-green-500/5 blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[8%] w-[28vw] h-[28vw] rounded-full bg-[#06b6d4]/8 blur-[140px] pointer-events-none"></div>

      {/* ================= HEADER NAVIGATION ================= */}
      <header className="sticky top-0 z-50 bg-[#030704]/80 backdrop-blur-md border-b border-[#121c15]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center text-black font-black font-display text-sm tracking-tighter shadow-[0_0_15px_rgba(34,197,94,0.4)]">
              N
            </div>
            <div>
              <span className="text-[#fafafa] font-extrabold font-display text-sm tracking-wide block">NEXUS // STEP</span>
              <span className="text-[9px] text-emerald-400 font-mono tracking-widest leading-none block uppercase">VIRTUAL LABS</span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold font-display uppercase tracking-wider text-zinc-400">
            <a href="#catalog-showcase" className="hover:text-white transition-colors">Katalog</a>
            <a href="#customizer-laboratory" className="hover:text-white transition-colors">Kustomizer LED</a>
            <a href="#sensor-scanner-section" className="hover:text-white transition-colors">Optik Pindai</a>
            <a href="#order-registry-section" className="hover:text-white transition-colors">Pre-Order</a>
            <a href="#client-testimonials" className="hover:text-white transition-colors">Ulasan</a>
          </nav>

          {/* Header Action CTA button */}
          <div className="flex items-center gap-3">
            <a 
              href="#order-registry-section"
              className="px-4.5 py-2.5 bg-[#152019] border border-[#22c55e]/30 text-emerald-400 font-bold hover:bg-emerald-500 hover:text-black transition-all rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-indigo-10"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Amankan Slot</span>
            </a>
          </div>

        </div>
      </header>

      {/* ================= HERO SECTION / SPLIT SCREEN PREVIEW ================= */}
      <section className="relative pt-10 pb-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content Info */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#152019] text-[#22c55e] border border-emerald-500/10 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Teknologi Sepatu Berlampu LED Kinetik</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white leading-[1.05]">
                MELANGKAH KE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] via-emerald-400 to-cyan-400 drop-shadow-sm">
                  ERA NEON DISKRET
                </span>
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-[580px]">
                Sambungkan gerakan Anda dengan cahaya. Memperkenalkan sasis lari dengan sistem tabung LED pintar yang diaktifkan secara kinetik dan dikendalikan langsung melalui aplikasi seluler nirkabel Anda. Eksplorasi gaya fungsional masa depan hari ini.
              </p>
            </div>

            {/* Core Stats overview row */}
            <div className="grid grid-cols-3 gap-4 border-y border-[#121c15] py-5 max-w-[540px]">
              <div>
                <span className="text-2xl font-black font-display text-white tracking-tight">100%</span>
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider block uppercase mt-1">Daya Kinetik</span>
              </div>
              <div>
                <span className="text-2xl font-black font-display text-[#22c55e] tracking-tight">1 UTAMA</span>
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider block uppercase mt-1">Seri Limited</span>
              </div>
              <div>
                <span className="text-2xl font-black font-display text-white tracking-tight">98.4%</span>
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider block uppercase mt-1">Ulasan Kepuasan</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#customizer-laboratory"
                className="px-6 py-4 bg-[#22c55e] hover:bg-emerald-400 text-[#070b09] font-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 font-display"
              >
                <span>Coba Customizer Kawat LED</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#catalog-showcase"
                className="px-6 py-4 bg-[#121513] hover:bg-zinc-800 border-zinc-850 hover:border-zinc-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border flex items-center justify-center gap-2 cursor-pointer font-display"
              >
                <span>Lihat Koleksi Sepatu</span>
                <ArrowDown className="w-4 h-4 text-[#22c55e]" />
              </a>
            </div>

            {/* Quality badge pointers */}
            <div className="flex flex-wrap items-center gap-6 mt-4 text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-2 text-[10px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> GARANSI RESMI AUTHENTIC 2 TAHUN
              </span>
              <span className="flex items-center gap-2 text-[10px]">
                <Cpu className="w-4 h-4 text-emerald-400" /> SENSOR ENERGI DETAK JANTUNG BLUETOOTH
              </span>
            </div>

          </div>

          {/* Right Hero: High Fidelity Interactive Mobile Simulator (Representing the reference mockup) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            <div className="mb-4 text-center">
              <span className="text-[11px] text-emerald-500 font-mono tracking-widest font-bold block uppercase">
                // SIMULATOR HANDPHONE AKTIF
              </span>
              <p className="text-xs text-zinc-400 mt-1">Klik menu remote di bawah untuk menguji tiap status layar aplikasi</p>
            </div>

            {/* The actual phone display wrapper */}
            <PhoneMockup 
              activeScreen={phoneScreen}
              setActiveScreen={setPhoneScreen}
              selectedColor={selectedColor}
              shoeImage={activeSneaker.image}
            />

            {/* Remote Simulator Controller buttons underneath */}
            <div className="flex gap-2.5 mt-6 p-2 bg-[#0b0f0c] border border-emerald-500/10 rounded-2xl shadow-md w-full max-w-[340px]">
              {[
                { id: 'home', title: 'Layar Utama' },
                { id: 'detail', title: 'Detail Card' },
                { id: 'scanner', title: 'Kamera Pindai' }
              ].map((scr) => (
                <button
                  key={scr.id}
                  onClick={() => setPhoneScreen(scr.id as any)}
                  className={`flex-1 py-2 text-[11px] font-bold font-display rounded-xl transition-all cursor-pointer ${phoneScreen === scr.id ? 'bg-[#22c55e] text-[#070b09] font-black' : 'bg-transparent text-zinc-500 hover:text-white'}`}
                >
                  {scr.title}
                </button>
              ))}
            </div>

          </div>

        </div>
      </section>



      {/* ================= SNEAKER CATALOG SHOWCASE ================= */}
      <section id="catalog-showcase" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SneakerCatalog 
          sneakers={SNEAKERS}
          activeSneakerId={activeSneakerId}
          setActiveSneakerId={handleActiveSneakerChange}
          onCustomizeTrigger={handleCustomizeTrigger}
        />
      </section>

      {/* ================= SNEAKER CUSTOMIZER LABORATORY ================= */}
      <section id="customizer-laboratory" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-emerald-950/5 to-transparent rounded-4xl">
        <SneakerCustomizer 
          sneaker={activeSneaker}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          onPreOrder={handlePreOrderTrigger}
        />
      </section>

      {/* ================= SENSOR OPTIC SNEAKER SCANNER ================= */}
      <section id="sensor-scanner-section" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ShoeScanner 
          sneaker={activeSneaker}
          selectedColor={selectedColor}
        />
      </section>

      {/* ================= REGISTRY PRE-ORDER / CONTACT FORM ================= */}
      <section id="order-registry-section" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PreOrderForm 
          sneakers={SNEAKERS}
          selectedShoeId={activeSneakerId}
          selectedColorHex={selectedColor.hex}
        />
      </section>

      {/* ================= CLIENT TESTIMONIALS ================= */}
      <section id="client-testimonials" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#121c15]/40">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs text-[#22c55e] font-mono tracking-widest font-bold uppercase">// ATHLETE TESTIMONIALS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">Apa Kata Pengguna Kami</h2>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-[580px] mx-auto leading-relaxed">
            Dari pelari malam kasual hingga pelari maraton siber profesional, rasakan perbedaan melangkah dengan akurasi telemetry LED kinetik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id}
              className="bg-[#0b0f0c]/60 border border-[#1a291f] p-6 rounded-3xl flex flex-col justify-between hover:border-emerald-500/20 transition-all font-sans relative group"
            >
              {/* Floating quote design background */}
              <div className="absolute top-4 right-6 text-emerald-500/10 text-6xl font-serif select-none pointer-events-none transition-transform group-hover:scale-110">“</div>

              <div className="space-y-4">
                {/* Score */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-currentColor" />
                  ))}
                </div>
                {/* Feedback text */}
                <p className="text-zinc-350 text-xs leading-relaxed font-medium">"{t.text}"</p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#121c15]/50">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#22c55e]/30">
                  <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold leading-none">{t.author}</h4>
                  <span className="text-[10px] text-zinc-500 font-mono mt-1 block uppercase font-bold tracking-wider">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black/80 border-t border-[#121c15] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Logo description */}
            <div className="space-y-4 col-span-1 md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center text-black font-black font-display text-sm tracking-tighter">
                  N
                </div>
                <span className="text-[#fafafa] font-extrabold font-display text-sm tracking-wide">NEXUS // STEP</span>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                Sistem sasis lari fungsional masa depan bersertifikasi smart led, didukung oleh transduser kinetik ramah lingkungan. Eksplorasi gaya fungsional masa depan hari ini.
              </p>
            </div>

            {/* Hyperlinks column 1 */}
            <div>
              <h5 className="text-xs font-extrabold text-white font-display tracking-widest uppercase mb-4">// QUICK LINKS</h5>
              <ul className="space-y-2.5 text-xs text-zinc-400 font-medium">
                <li><a href="#catalog-showcase" className="hover:text-emerald-400 transition-colors">Daftar Seri Core</a></li>
                <li><a href="#customizer-laboratory" className="hover:text-emerald-400 transition-colors">Glow Customizer</a></li>
                <li><a href="#sensor-scanner-section" className="hover:text-emerald-400 transition-colors">Sensor Pindai</a></li>
                <li><a href="#order-registry-section" className="hover:text-emerald-400 transition-colors font-semibold text-emerald-400">Pre-Order Registri</a></li>
              </ul>
            </div>

            {/* Specifications indicators Column 2 */}
            <div>
              <h5 className="text-xs font-extrabold text-white font-display tracking-widest uppercase mb-4">// TECH METRIC KEYS</h5>
              <ul className="space-y-2 font-mono text-[10px] text-zinc-500">
                <li>BLUETOOTH CHIP: <span className="text-emerald-400 font-bold">NS-BLE-5.3</span></li>
                <li>SOL ENERGI: <span className="text-emerald-400 font-bold">PIEZO-KINETIC</span></li>
                <li>LED CORD: <span className="text-emerald-400 font-bold">POLY-THERMIC WIRE</span></li>
                <li>LED VOLTAGE: <span className="text-emerald-400 font-bold">4.6V - 5.2V ACTIVE</span></li>
              </ul>
            </div>

          </div>

          {/* Copyright section */}
          <div className="mt-12 pt-8 border-t border-[#121c15] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
            <p>© {new Date().getFullYear()} NEXUS STEP Labs. Seluruh hak cipta dilindungi.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
