import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sneaker, PreOrderInput } from '../types';
import { Trash2, Edit2, Send, CheckCircle, Shield, Calendar, Sparkles } from 'lucide-react';

interface PreOrderFormProps {
  sneakers: Sneaker[];
  selectedShoeId: string;
  selectedColorHex: string;
  onSuccess?: () => void;
}

interface SavedPreOrder extends PreOrderInput {
  id: string;
  submittedAt: string;
}

export function PreOrderForm({ sneakers, selectedShoeId, selectedColorHex, onSuccess }: PreOrderFormProps) {
  const [shoeId, setShoeId] = useState(selectedShoeId);
  const [customColor, setCustomColor] = useState(selectedColorHex);
  const [shoeSize, setShoeSize] = useState(42);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [notes, setNotes] = useState('');

  const [savedOrders, setSavedOrders] = useState<SavedPreOrder[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);

  // Load selected Shoe and Color changes from parent
  useEffect(() => {
    setShoeId(selectedShoeId);
  }, [selectedShoeId]);

  useEffect(() => {
    setCustomColor(selectedColorHex);
  }, [selectedColorHex]);

  // Load existing submissions from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('nexus_cyber_pre_orders');
      if (saved) {
        setSavedOrders(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load pre-orders', e);
    }
  }, []);

  const activeShoe = sneakers.find(s => s.id === shoeId) || sneakers[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const updatedOrders = [...savedOrders];

      if (editingOrderId) {
        // Edit existing
        const idx = updatedOrders.findIndex(o => o.id === editingOrderId);
        if (idx !== -1) {
          updatedOrders[idx] = {
            ...updatedOrders[idx],
            fullName,
            email,
            shoeId,
            shoeSize,
            customColor,
            deliveryMethod,
            notes,
          };
        }
        setEditingOrderId(null);
      } else {
        // Create new
        const newOrder: SavedPreOrder = {
          id: `order_${Date.now()}`,
          fullName,
          email,
          shoeId,
          shoeSize,
          customColor,
          deliveryMethod,
          notes,
          submittedAt: new Date().toLocaleDateString('id-ID', {
            hour: '2-digit', minute: '2-digit'
          }),
        };
        updatedOrders.push(newOrder);
      }

      localStorage.setItem('nexus_cyber_pre_orders', JSON.stringify(updatedOrders));
      setSavedOrders(updatedOrders);
      
      setIsSubmitting(false);
      setShowSuccess(true);

      // Clean form parameters
      setFullName('');
      setEmail('');
      setNotes('');
      if (onSuccess) onSuccess();
    }, 800);
  };

  const handleEdit = (order: SavedPreOrder) => {
    setEditingOrderId(order.id);
    setFullName(order.fullName);
    setEmail(order.email);
    setShoeId(order.shoeId);
    setShoeSize(order.shoeSize);
    setCustomColor(order.customColor);
    setDeliveryMethod(order.deliveryMethod);
    setNotes(order.notes || '');
    
    // Smooth scroll to form element
    document.getElementById('pre-order-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (!confirm('Apakah koleksi pre-order ini ingin Anda batalkan?')) return;
    const updated = savedOrders.filter(o => o.id !== id);
    localStorage.setItem('nexus_cyber_pre_orders', JSON.stringify(updated));
    setSavedOrders(updated);
    if (editingOrderId === id) {
      setEditingOrderId(null);
      setFullName('');
      setEmail('');
      setNotes('');
    }
  };

  return (
    <div id="pre-order-form-anchor" className="space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Input Form Control */}
        <div className="lg:col-span-7 bg-[#0b0f0c] border border-emerald-500/10 rounded-[32px] p-6 lg:p-8 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] pointer-events-none"></div>

          <div className="mb-6">
            <span className="text-[11px] text-[#22c55e] font-mono tracking-widest uppercase block">// PRE-ORDER REGISTRY</span>
            <h3 className="text-2xl font-bold font-display text-white mt-1">
              {editingOrderId ? 'Edit Amandemen Reservasi' : 'Pemesanan Reserved Edisi Terbatas'}
            </h3>
            <p className="text-zinc-400 text-xs mt-1.5">
              Amankan pasang sepatu Anda sekarang. Tim manufaktur silikon kami akan mulai meraba dan merakit sasis cetak 3D Anda sesuai ukuran dan LED kustom Anda.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Smith"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full bg-black/40 border border-[#1a291f] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-600 font-medium"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold font-mono">Email Aktif</label>
                <input
                  type="email"
                  required
                  placeholder="alex.smith@cyber.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-[#1a291f] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-600 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Product selection */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Model Sepatu</label>
                <select
                  value={shoeId}
                  onChange={e => setShoeId(e.target.value)}
                  className="w-full bg-[#070b08] border border-[#1a291f] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  {sneakers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} - ${s.price}</option>
                  ))}
                </select>
              </div>

              {/* Physical Size Selection */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Ukuran Kaki (EU)</label>
                <div className="flex gap-1.5 overflow-x-auto py-1 no-scrollbar">
                  {activeShoe.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setShoeSize(sz)}
                      className={`px-3 py-2 rounded-lg text-[11px] font-mono font-bold shrink-0 transition-colors border cursor-pointer ${shoeSize === sz ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'bg-black/30 text-zinc-400 border-zinc-800 hover:border-zinc-700'}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Custom hex led color picker from the active colors of the shoe */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Pilihan Warna LED</label>
                <div className="flex gap-2 items-center">
                  <div className="flex gap-1.5">
                    {activeShoe.colors.map((col, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setCustomColor(col.hex)}
                        title={col.name}
                        className={`w-7 h-7 rounded-lg border transition-all flex items-center justify-center cursor-pointer ${customColor === col.hex ? 'border-white scale-110' : 'border-transparent'}`}
                        style={{ backgroundColor: col.hex }}
                      >
                        {customColor === col.hex && (
                          <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                        )}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-semibold font-mono ml-1 uppercase">
                    ({activeShoe.colors.find(c => c.hex === customColor)?.name || 'Kustom'})
                  </span>
                </div>
              </div>

              {/* Delivery method buttons */}
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Pengiriman</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    key="std"
                    type="button"
                    onClick={() => setDeliveryMethod('standard')}
                    className={`py-2 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${deliveryMethod === 'standard' ? 'bg-[#152019] text-[#22c55e] border-[#22c55e]/20' : 'bg-black/40 text-zinc-500 border-transparent hover:border-zinc-800'}`}
                  >
                    Darat (Gratis)
                  </button>
                  <button
                    key="exp"
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`py-2 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${deliveryMethod === 'express' ? 'bg-[#152019] text-cyan-400 border-cyan-400/20' : 'bg-black/40 text-zinc-500 border-transparent hover:border-zinc-800'}`}
                  >
                    Kargo Udara (+$15)
                  </button>
                </div>
              </div>
            </div>

            {/* Custom specification wishes notes section */}
            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">Catatan Kustomisasi (Instruksi Gravir Inisial, dll.)</label>
              <textarea
                rows={2}
                placeholder="Ukir nama inisial 'A.S' di sasis resin tumit sepatu..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="w-full bg-black/40 border border-[#1a291f] rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-650 resize-none font-medium h-16"
              />
            </div>

            {/* Submit layout */}
            <div className="pt-2 flex gap-3">
              {editingOrderId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingOrderId(null);
                    setFullName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-[#22c55e] hover:bg-emerald-400 disabled:opacity-50 text-black font-black text-xs uppercase tracking-wider rounded-xl transition-all font-display duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? 'Mengirim Data sasis...' : editingOrderId ? 'Amandemeni Reservasi' : 'Daftarkan Amankan Pre-Order'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

          </form>

          {/* Success Dialog Modal inside container */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-50"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-display text-white">Pre-Order Sukses Disimpan!</h4>
                <p className="text-zinc-400 text-xs mt-2 max-w-[340px] leading-relaxed">
                  Sasis untuk sneaker idaman Anda ({activeShoe.name} ukuran {shoeSize}) dengan LED warna <span className="font-bold text-white uppercase">{activeShoe.colors.find(c => c.hex === customColor)?.name}</span> telah terdaftar.
                </p>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    Mantap, Tutup
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right: Submitted pre-order list manager */}
        <div className="lg:col-span-5 bg-[#0b0f0c]/60 border border-emerald-500/10 rounded-[32px] p-6 lg:p-8 flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#22c55e]" /> Daftar List Reservasi Anda ({savedOrders.length})
              </h4>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            <p className="text-zinc-500 text-[11px] leading-relaxed mb-4">
              Setiap entri di bawah disimpan di penyimpanan browser lokal Anda. Anda dapat mengedit ukuran atau membatalkan reservasi kapan saja sebelum sasis masuk departemen vulkanisir.
            </p>

            <div className="space-y-3.5 max-h-[320px] overflow-y-auto pr-1">
              {savedOrders.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-[#1a291f] rounded-2xl flex flex-col items-center justify-center p-4">
                  <Calendar className="w-10 h-10 text-zinc-700 mb-2" />
                  <p className="text-xs text-zinc-500 font-mono font-medium">Brosur Kosong</p>
                  <p className="text-[10px] text-zinc-650 mt-1">Belum ada sasis terdaftar. Amankan kuota pasang sepatu Anda dengan mengisi form di samping.</p>
                </div>
              ) : (
                savedOrders.map((ord) => {
                  const sModel = sneakers.find(s => s.id === ord.shoeId) || sneakers[0];
                  return (
                    <div 
                      key={ord.id}
                      className="p-3.5 bg-black/40 rounded-2xl border border-[#1a291f] flex flex-col justify-between hover:border-emerald-500/20 transition-all font-mono text-[11px]"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="font-bold text-white text-xs">{ord.fullName}</span>
                          <span className="text-zinc-500 text-[9px] block">Disimpan pada {ord.submittedAt}</span>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button
                            onClick={() => handleEdit(ord)}
                            className="p-1.5 rounded-lg bg-[#22c55e]/10 text-[#22c55e] hover:bg-white hover:text-black transition-all cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDelete(ord.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                            title="Batalkan"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-zinc-900 flex justify-between gap-2 items-center text-[10px]">
                        <div>
                          <span className="text-zinc-500 block">SNEAKER</span>
                          <span className="text-white font-bold">{sModel.name}</span>
                        </div>

                        <div>
                          <span className="text-zinc-500 block">UKURAN</span>
                          <span className="text-emerald-400 font-bold">{ord.shoeSize} (EU)</span>
                        </div>

                        <div className="flex flex-col items-end">
                          <span className="text-zinc-500 block">WARNA LED</span>
                          <div className="flex items-center gap-1 mt-0.5">
                            <span className="w-2.5 h-2.5 rounded-full border border-black/10" style={{ backgroundColor: ord.customColor }}></span>
                            <span className="text-white text-[9px]">
                              {sModel.colors.find(c => c.hex === ord.customColor)?.name || 'Kustom'}
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#1a291f] flex items-center justify-between text-[10px]">
            <span className="text-zinc-500 flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" /> SISA SLOT MANUFAKTUR HARI INI:
            </span>
            <span className="bg-emerald-500/20 text-[#22c55e] font-bold py-0.5 px-2 rounded font-mono text-xs">
              08 UNIT
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
