import { useState } from 'react';
import { Award, X } from 'lucide-react';
import { GUIDES } from '../data/guides';
import { useApp } from '../context/AppContext';

// Rozet kimliklerini görünen etiketlere çevirir
const STATIC_BADGES = {
  past_revealer: { label: 'Zaman Kâşifi', icon: '⏳' },
  exhibition_explorer: { label: 'Sergi Fatihi', icon: '🏛' },
  memory_contributor: { label: 'Hafıza Elçisi', icon: '✍️' },
  nature_discoverer: { label: 'Doğa Müfettişi', icon: '🌿' },
};

/**
 * Toplanan rozetleri gösteren koleksiyon defteri — sağ alttaki yüzen
 * buton ve açılan modal. Açılma durumunu kendi içinde tutar.
 */
export default function CollectorBook() {
  const { theme, collectedBadges, getLocData } = useApp();
  const [open, setOpen] = useState(false);

  const resolveBadge = (id) => {
    if (STATIC_BADGES[id]) return STATIC_BADGES[id];
    if (id.startsWith('guide_')) {
      const g = GUIDES[id.replace('guide_', '')];
      return { label: g ? `${g.name} Yoldaşı` : 'Rehber Yoldaşı', icon: g?.avatar || '🧭' };
    }
    // Mekan rozetleri
    const loc = getLocData(id);
    return { label: loc?.title || 'Keşif Rozeti', icon: '📍' };
  };

  return (
    <>
      {/* Yüzen rozet butonu */}
      <div className="fixed bottom-10 right-10 z-[400]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative p-5 bg-[#8b1515] dark:bg-[#a01c1c] text-white rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        >
          <Award size={24} />
          {collectedBadges.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#c39b56] text-black font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
              {collectedBadges.length}
            </span>
          )}
        </button>
      </div>

      {/* Koleksiyon modalı */}
      {open && (
        <div className="fixed inset-0 z-[700] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300" onClick={() => setOpen(false)}>
          <div
            className={`relative max-w-lg w-full rounded-[32px] p-8 md:p-10 border shadow-2xl ${theme === 'dark' ? 'bg-[#0b0c10] border-white/10' : 'bg-white border-[#911e1e]/10'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(false)} className="absolute top-5 right-5 p-2 rounded-full bg-current/10 hover:bg-current/20 transition-colors">
              <X size={18} />
            </button>

            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#c39b56]">Sarkaç Koleksiyonu</span>
            <h3 className="font-playfair text-3xl italic mt-1 mb-2">Hafıza Rozetlerin</h3>
            <p className="text-xs opacity-60 mb-6">Yerleşkeyi keşfettikçe topladığın anılar — {collectedBadges.length} rozet.</p>

            {collectedBadges.length === 0 ? (
              <div className="py-12 text-center opacity-50 text-sm italic">
                Henüz rozet yok. Mekanları, sergiyi ve rehberleri keşfederek rozet topla!
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto hide-scrollbar">
                {collectedBadges.map((id) => {
                  const b = resolveBadge(id);
                  return (
                    <div key={id} className="p-4 bg-current/5 rounded-2xl border border-current/10 flex items-center gap-3">
                      <span className="text-2xl shrink-0">{b.icon}</span>
                      <span className="text-xs font-bold leading-tight">{b.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
