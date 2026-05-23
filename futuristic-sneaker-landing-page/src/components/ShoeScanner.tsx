import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sneaker } from '../types';
import { Scan, ShieldCheck, Cpu, Database, Eye, Activity, RefreshCw } from 'lucide-react';

interface ShoeScannerProps {
  sneaker: Sneaker;
  selectedColor: { name: string; hex: string; filterClass?: string };
}

export function ShoeScanner({ sneaker, selectedColor }: ShoeScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [scanStep, setScanStep] = useState('');
  const [progress, setProgress] = useState(0);

  // Simulated scan process
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isScanning) {
      setProgress(0);
      setScanState('scanning');
      setScanStep('Mengarahkan sensor optik laser...');
      
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 4;
          if (next >= 100) {
            clearInterval(interval);
            setScanState('success');
            setIsScanning(false);
            setScanStep('Analisis Selesai: Sepatu Asli Terverifikasi.');
            return 100;
          }
          if (next > 80) {
            setScanStep('Mengevaluasi kepadatan tapak karet...');
          } else if (next > 60) {
            setScanStep('Sinkronisasi chip akselerometer terintegrasi...');
          } else if (next > 40) {
            setScanStep('Menganalisis resistensi kawat LED...');
          } else if (next > 20) {
            setScanStep('Memetakan kantong udara polimer...');
          }
          return next;
        });
      }, 120);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleStartScan = () => {
    setIsScanning(true);
  };

  return (
    <div className="bg-[#0b0f0c] border border-emerald-500/10 rounded-[32px] p-6 lg:p-8 relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
      {/* Immersive glow background */}
      <div 
        className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full blur-[100px] opacity-15 transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: selectedColor.hex }}
      ></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left: Info Text & Control Bar */}
        <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <div>
            <span className="text-[11px] text-[#22c55e] font-bold font-mono tracking-widest uppercase block">
              // TEKNOLOGI SCANNER OPTIK SENSOR
            </span>
            <h2 className="text-3xl font-extrabold font-display text-white mt-2 leading-tight">
              Pindai & Analisis Autentisitas Sol
            </h2>
            <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
              Teknologi pemindai optik cerdas kami terintegrasi di dalam aplikasi seluler. Sistem ini dapat mengenali kawat polimer termostatik dan chip internal sepatu untuk memverifikasi autentisitas produk secara instan, mengukur efisiensi bantalan, serta memberikan saran penyetelan lacing kawat dinamis.
            </p>
          </div>

          {/* Interactive features display list */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex gap-3 p-3 bg-black/40 rounded-xl border border-[#152019]">
              <Cpu className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white block mb-0.5">Membaca Telemetry Chip</span>
                <span className="text-zinc-500 text-[11px]">Mendeteksi sirkuit micro-sensor nirkabel di sol sepatu.</span>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-black/40 rounded-xl border border-[#152019]">
              <Database className="w-5 h-5 text-[#06b6d4] shrink-0" />
              <div>
                <span className="font-bold text-white block mb-0.5">Verifikasi Hash NFC Blokchain</span>
                <span className="text-zinc-500 text-[11px]">Mengaitkan sepatu fisik dengan sertifikat unik hash digital NFT kepemilikan.</span>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-black/40 rounded-xl border border-[#152019]">
              <Activity className="w-5 h-5 text-lime-400 shrink-0" />
              <div>
                <span className="font-bold text-white block mb-0.5">Sensor Keregangan & Ketahanan</span>
                <span className="text-zinc-500 text-[11px]">Memprediksi masa pakai elastis kawat penahan upper berdasarkan data berjalan.</span>
              </div>
            </div>
          </div>

          {/* Scan Action triggers */}
          <div className="flex gap-3">
            {scanState === 'idle' || scanState === 'success' ? (
              <button
                onClick={handleStartScan}
                className="flex-1 py-3.5 bg-white text-black font-bold rounded-xl hover:bg-[#e1e2e1] active:translate-y-[1px] transition-all text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-white/5 font-display"
              >
                <Scan className="w-4 h-4 text-[#22c55e]" />
                <span>{scanState === 'success' ? 'Mulai Ulang Pindai' : 'Pindai Sepatu Sekarang'}</span>
              </button>
            ) : (
              <div className="flex-1 py-3.5 bg-[#152019] border border-emerald-500/20 text-emerald-400 font-bold rounded-xl flex items-center justify-center gap-2 text-sm">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Sedang Memindai {progress}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Immersive Holographic Scanner Frame Layout */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative w-full aspect-[4/3] max-w-[460px] bg-black/80 rounded-3xl border border-[#1c2d22] overflow-hidden flex items-center justify-center p-6 shadow-inner">
            
            {/* Ambient Scanning grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#152019_1px,transparent_1px),linear-gradient(to_bottom,#152019_1px,transparent_1px)] bg-[size:16px_16px] opacity-15 pointer-events-none"></div>

            {/* Simulated target box lines */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-slate-500 rounded-tl-lg"></div>
            <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-slate-500 rounded-tr-lg"></div>
            <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-slate-500 rounded-bl-lg"></div>
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-slate-500 rounded-br-lg"></div>

            {/* Horizontal Emerald Pulse Laser sweeps during scan state */}
            {isScanning && (
              <motion.div 
                className="absolute inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#22c55e] to-transparent shadow-[0_0_15px_#22c55e] z-30"
                animate={{ 
                  top: ["10%", "90%", "10%"]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            )}

            {/* Radar scanner visual circular ring */}
            <div className={`absolute w-[240px] h-[240px] border border-emerald-500/10 rounded-full ${isScanning ? 'animate-ping opacity-15' : 'opacity-10'}`}></div>
            <div className={`absolute w-[140px] h-[140px] border border-emerald-500/10 rounded-full ${isScanning ? 'animate-pulse opacity-15' : 'opacity-10'}`}></div>

            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
              <img 
                src={sneaker.image} 
                alt="Scanning analysis preview" 
                className={`max-w-[85%] max-h-[85%] object-contain transition-all duration-500 filter ${selectedColor.filterClass || 'hue-rotate-0'} ${isScanning ? 'brightness-125 saturate-150 animate-pulse' : ''}`}
                referrerPolicy="no-referrer"
              />

              {/* Success metadata boxes (Overlaying the image after scan completion) */}
              <AnimatePresence>
                {scanState === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-black/75 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center rounded-2xl z-40 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-emerald-400 font-mono text-xs uppercase font-bold tracking-widest">// HASIL PINDAI SENSORS //</h4>
                      <h5 className="text-white text-lg font-bold mt-1">Air Max Plus Comfort</h5>
                      <p className="text-zinc-400 text-xs mt-1 px-4 leading-relaxed">
                        Sertifikasi NFT Hash terdaftar pada Smart Contract ERC-721 ledger olahraga. Integritas bahan upper tahan gesek kawat LED berada di level: <strong>99.4% Prima</strong>.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-[280px] font-mono text-[10px] bg-[#121513] p-2.5 rounded-xl border border-emerald-500/10 text-left">
                      <div>
                        <span className="text-zinc-500 block">NOMOR SERI</span>
                        <span className="text-white font-bold">NS-9812-C772</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">KONEKSI BLUETOOTH</span>
                        <span className="text-emerald-400 font-bold">TERPASANG</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Floating scanning statuses */}
            <div className="absolute bottom-4 inset-x-4 bg-black/60 backdrop-blur-md py-2 px-3.5 rounded-xl border border-[#1c2d22] text-center">
              <p className="text-[11px] font-mono text-zinc-400">
                {isScanning ? (
                  <span className="text-emerald-400 animate-pulse">⚡ {scanStep}</span>
                ) : scanState === 'success' ? (
                  <span className="text-emerald-400">✔ Pemindaian Berhasil</span>
                ) : (
                  <span>Sistem Siap. Tempatkan sepatu di dalam bingkai pindaian target.</span>
                )}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
