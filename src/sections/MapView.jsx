import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Move, MapPin, ChevronRight } from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { useApp } from '../context/AppContext';

/**
 * Hafıza Haritası: yerleşkenin stilize planı üzerinde konumlandırılmış
 * tarihi nokta hotspot'ları, pan/zoom kontrolleriyle gezilir.
 */
export default function MapView({ mapControls, openStoryFromMap }) {
  const { t, theme, getLocData } = useApp();
  const [hoveredLoc, setHoveredLoc] = useState(null);
  const { mapScale, mapPan, isDragging, startDrag, doDrag, endDrag, handleWheel, zoomIn, zoomOut, resetMap } = mapControls;

  const mapBgColor = theme === 'dark' ? '#0d0d11' : '#f7f4ec';
  const roadColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(139, 21, 21, 0.05)';

  return (
    <section className="fixed inset-0 pt-24 overflow-hidden" style={{ background: mapBgColor }}>
      <div className="absolute top-24 left-0 right-0 text-center z-30 pointer-events-none px-6">
        <h2 className="font-playfair text-3xl md:text-4xl italic mb-1">{t.map.title}</h2>
        <p className="text-xs opacity-60 max-w-md mx-auto">{t.map.sub}</p>
      </div>

      {/* Zoom kontrolleri */}
      <div className="absolute bottom-32 right-10 z-30 flex flex-col gap-2">
        <button type="button" onClick={zoomIn} className={`p-3 rounded-full border backdrop-blur-md shadow-lg transition-all hover:scale-110 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/80 border-[#911e1e]/20'}`}><ZoomIn size={18} /></button>
        <button type="button" onClick={zoomOut} className={`p-3 rounded-full border backdrop-blur-md shadow-lg transition-all hover:scale-110 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/80 border-[#911e1e]/20'}`}><ZoomOut size={18} /></button>
        <button type="button" onClick={resetMap} className={`p-3 rounded-full border backdrop-blur-md shadow-lg transition-all hover:scale-110 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/80 border-[#911e1e]/20'}`}><RotateCcw size={18} /></button>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 text-[10px] tracking-widest uppercase opacity-50 pointer-events-none">
        <Move size={14} /> Haritayı sürükle • Tekerlekle yakınlaş
      </div>

      {/* Pan & zoom edilebilir harita yüzeyi */}
      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onMouseDown={startDrag}
        onMouseMove={doDrag}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onWheel={handleWheel}
        style={{ touchAction: 'none' }}
      >
        <div
          className="absolute top-1/2 left-1/2 w-[800px] h-[600px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
          style={{ transform: `translate(calc(-50% + ${mapPan.x}px), calc(-50% + ${mapPan.y}px)) scale(${mapScale})` }}
        >
          {/* Stilize zemin */}
          <div className="absolute inset-0 rounded-[40px] border border-current/10 overflow-hidden" style={{ background: roadColor }}>
            <div className="absolute top-1/4 left-0 right-0 h-1 bg-current/5"></div>
            <div className="absolute top-2/3 left-0 right-0 h-1 bg-current/5"></div>
            <div className="absolute left-1/3 top-0 bottom-0 w-1 bg-current/5"></div>
            {/* Demiryolu hattı */}
            <div className="absolute top-[38%] left-0 right-0 h-2 border-y-2 border-dashed border-[#c39b56]/30"></div>
          </div>

          {/* Hotspot'lar */}
          {LOCATIONS.map((loc) => {
            const data = getLocData(loc.id);
            const isHovered = hoveredLoc === loc.id;
            return (
              <div
                key={loc.id}
                className="absolute hotspot-anim"
                style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: 'translate(-50%, -50%)' }}
                onMouseEnter={() => setHoveredLoc(loc.id)}
                onMouseLeave={() => setHoveredLoc(null)}
                onClick={() => openStoryFromMap(loc.id)}
              >
                <button type="button" className="relative flex flex-col items-center group">
                  <span className="absolute inline-flex h-10 w-10 rounded-full bg-[#c39b56]/40 animate-ping"></span>
                  <span className={`relative flex items-center justify-center w-10 h-10 rounded-full shadow-xl border-2 border-white/40 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}>
                    <MapPin size={18} className="text-white" />
                  </span>
                </button>

                {/* Hover kartı */}
                {isHovered && (
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 w-56 p-4 rounded-2xl bg-black/95 border border-white/10 text-white shadow-2xl backdrop-blur-xl z-40 animate-in fade-in zoom-in duration-200">
                    <div className="h-24 rounded-xl overflow-hidden mb-2">
                      <img src={loc.img} alt={data.title} className={`w-full h-full ${loc.imgClass}`} />
                    </div>
                    <span className="text-[9px] font-bold tracking-widest text-[#c39b56] uppercase block">{data.sub}</span>
                    <h4 className="font-bold text-sm mb-1">{data.title}</h4>
                    <span className="text-[10px] text-[#c39b56] flex items-center gap-1 font-bold">{t.ui.explore} <ChevronRight size={12} /></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
