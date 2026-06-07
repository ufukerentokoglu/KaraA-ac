import { Radio, Calendar, Eye } from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { useApp } from '../context/AppContext';

/**
 * Tekil mekan hikaye sayfası: büyük arşiv/modern fotoğraf geçişi,
 * mekanın anlatısı ve ortam sesi notu.
 */
export default function StoryView({ activeStoryId }) {
  const { t, theme, showPast, setShowPast, getLocData } = useApp();
  const data = getLocData(activeStoryId);
  const loc = LOCATIONS.find((l) => l.id === activeStoryId) || LOCATIONS[0];
  const activeImg = showPast ? loc.archiveImg : loc.img;

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 md:px-12 relative">
      <div className="absolute inset-0 paper-grain z-0"></div>

      <div className="max-w-[1100px] mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Fotoğraf — arşiv 3D efektli */}
        <div className="archive-photo-container">
          <div className="archive-photo rounded-[32px] overflow-hidden shadow-2xl relative h-[460px]">
            <img src={activeImg} alt={data.title} className={`w-full h-full ${loc.imgClass}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <span className="absolute bottom-5 left-5 text-[10px] tracking-widest uppercase text-white/80 font-bold flex items-center gap-2">
              <Eye size={13} className="text-[#c39b56]" /> {showPast ? 'Arşiv Görüntüsü' : 'Güncel Görünüm'}
            </span>
          </div>
        </div>

        {/* Metin */}
        <div className="space-y-6">
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#c39b56] block">{data.sub}</span>
          <h1 className="font-playfair text-4xl md:text-6xl italic leading-tight">{data.title}</h1>
          <p className="text-lg font-light leading-relaxed opacity-90 italic">{data.desc}</p>

          <div className="p-4 bg-current/5 rounded-2xl border-l-4 border-[#8b1515] dark:border-[#a01c1c] text-sm flex items-start gap-3">
            <Radio size={18} className="text-[#c39b56] mt-0.5 shrink-0" />
            <div>
              <span className="font-bold block mb-1 text-xs tracking-widest uppercase">{t.ui.sfx}</span>
              <span className="opacity-80 italic">{data.sfx}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPast(!showPast)}
            className={`flex items-center gap-3 px-7 py-4 rounded-full text-xs font-bold tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl ${showPast ? 'bg-[#c39b56] text-black' : theme === 'dark' ? 'bg-[#a01c1c] text-white' : 'bg-[#8b1515] text-white'}`}
          >
            <Calendar size={16} /> {showPast ? t.ui.modernMode : t.ui.pastMode}
          </button>
        </div>
      </div>
    </section>
  );
}
