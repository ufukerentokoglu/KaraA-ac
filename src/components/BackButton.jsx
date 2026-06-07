import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Hero dışındaki tüm görünümlerde sol üstte beliren global geri butonu.
 * Etiketi mevcut görünüme ve nereden gelindiğine göre değişir.
 */
export default function BackButton({ view, navSource, onBack }) {
  const { t, theme } = useApp();

  const label =
    view === 'map'
      ? t.ui.back
      : view === 'exhibition_room'
        ? 'Geri Dön'
        : navSource === 'hero'
          ? 'Koleksiyona Dön'
          : t.map.back;

  return (
    <div className="fixed top-28 left-6 md:left-10 z-[400] animate-in fade-in slide-in-from-left-4 duration-500">
      <button
        type="button"
        onClick={onBack}
        className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold text-[10px] tracking-widest shadow-xl border backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${
          theme === 'dark'
            ? 'bg-[#151515]/90 border-white/10 text-[#fdfaf6] hover:bg-[#a01c1c] hover:border-[#a01c1c] hover:text-white'
            : 'bg-white/90 border-[#911e1e]/20 text-[#8b1515] hover:bg-[#8b1515] hover:text-white'
        }`}
      >
        <ArrowLeft size={16} /> {label}
      </button>
    </div>
  );
}
