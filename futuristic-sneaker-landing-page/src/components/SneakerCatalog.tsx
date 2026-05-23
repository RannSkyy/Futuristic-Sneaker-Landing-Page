import { useState, MouseEvent } from 'react';
import { Sneaker } from '../types';
import { Heart, Star, SlidersHorizontal, ArrowRight, ShieldCheck } from 'lucide-react';

interface SneakerCatalogProps {
  sneakers: Sneaker[];
  activeSneakerId: string;
  setActiveSneakerId: (id: string) => void;
  onCustomizeTrigger: (shoe: Sneaker) => void;
}

export function SneakerCatalog({ sneakers, activeSneakerId, setActiveSneakerId, onCustomizeTrigger }: SneakerCatalogProps) {
  const [selectedBrand, setSelectedBrand] = useState<'all' | 'nike' | 'puma' | 'adidas' | 'fila'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredSneakers = selectedBrand === 'all' 
    ? sneakers 
    : sneakers.filter(s => s.brand === selectedBrand);

  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#1c2a1f]/40 pb-5">
        <div>
          <span className="text-xs text-[#22c55e] font-mono tracking-widest font-bold uppercase">// SELEKSI KATALOG MODEL</span>
          <h2 className="text-3xl font-extrabold font-display text-white mt-1">Daftar Seri Core Teratas</h2>
        </div>

        {/* Brand selection filter pills */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="mr-2 text-zinc-500 text-xs font-bold font-mono uppercase flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" /> Filter:
          </div>
          {[
            { id: 'all', name: 'Semua Seri' }
          ].map(br => (
            <button
              key={br.id}
              onClick={() => setSelectedBrand(br.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer ${selectedBrand === br.id ? 'bg-[#22c55e] border-[#22c55e] text-[#070b09] shadow-md shadow-emerald-500/10' : 'bg-[#121513] text-zinc-400 border border-[#1e2d21] hover:border-zinc-700'}`}
            >
              {br.name}
            </button>
          ))}
        </div>
      </div>

      {/* Focused Layout for Single Flagship Sneaker */}
      <div className="max-w-2xl mx-auto">
        {filteredSneakers.map((shoe) => {
          const isActive = activeSneakerId === shoe.id;
          const isFav = favorites.includes(shoe.id);
          return (
            <div
              key={shoe.id}
              onClick={() => setActiveSneakerId(shoe.id)}
              className="bg-[#0b0f0c]/80 rounded-[32px] border border-[#22c55e] p-6 sm:p-8 transition-all duration-300 relative group flex flex-col md:flex-row gap-6 items-center cursor-pointer shadow-[0_15px_45px_rgba(34,197,94,0.06)]"
            >
              {/* Floating badges & Heart */}
              <div className="absolute top-5 left-5 z-10">
                {shoe.originalPrice && (
                  <span className="bg-emerald-500 text-black text-[9px] font-black uppercase tracking-wider py-1 px-2.5 rounded-full font-mono">
                    DISKON HINGGA 20%
                  </span>
                )}
              </div>

              <div className="absolute top-5 right-5 z-10">
                <button
                  onClick={(e) => toggleFavorite(shoe.id, e)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all bg-[#121513]/80 border border-zinc-800 ${isFav ? 'text-rose-500 hover:text-rose-400' : 'text-zinc-500 hover:text-white'}`}
                >
                  <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Shoe container box */}
              <div className="relative aspect-[4/3] w-full md:w-1/2 bg-black/45 rounded-2xl overflow-hidden flex items-center justify-center border border-[#1a291f]/40 p-5 shrink-0">
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/20 pointer-events-none"></div>
                
                {/* Stage glow aura */}
                <div 
                  className="absolute w-36 h-36 rounded-full blur-3xl opacity-20 transition-all duration-500"
                  style={{ backgroundColor: shoe.primaryColor }}
                ></div>

                <img
                  src={shoe.image}
                  alt={shoe.name}
                  className="max-w-[100%] max-h-[100%] object-contain transition-transform duration-500 ease-out filter group-hover:scale-110 group-hover:-rotate-3"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Title & info footer footer */}
              <div className="flex-1 space-y-3 py-2 text-left w-full">
                <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono tracking-wider font-semibold uppercase">
                  <span>{shoe.brand} // FLAGSHIP</span>
                  <span className="flex items-center gap-0.5 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-currentColor" /> {shoe.rating}
                  </span>
                </div>

                <h3 className="text-white text-xl font-extrabold font-display">{shoe.name}</h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed">{shoe.description}</p>
                
                {/* Price and customize buttons */}
                <div className="pt-4 border-t border-[#131d16] flex justify-between items-center gap-4">
                  <div>
                    {shoe.originalPrice && (
                      <span className="text-zinc-550 text-[11px] line-through font-mono font-medium block">
                        ${shoe.originalPrice}
                      </span>
                    )}
                    <span className="text-[#22c55e] text-xl font-black font-mono leading-none">
                      ${shoe.price}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCustomizeTrigger(shoe);
                    }}
                    className="py-3 px-5 bg-zinc-900 border border-zinc-800 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Kustomisasi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
