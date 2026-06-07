import { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, Info, ArrowUp, ArrowDown } from 'lucide-react';
import { EXHIBITION_OBJECTS } from '../data/exhibitionObjects';
import { useApp } from '../context/AppContext';

// Dikdörtgen salon geometrisi
const ROOM_W = 560; // merkezden yan duvara (yarı genişlik)
const ROOM_D = 1150; // merkezden ön/arka duvara (yarı derinlik)
const WALL_H = 640;
const MARGIN = 170; // duvara minimum mesafe
const CAM_MIN = -(ROOM_D - MARGIN); // en ileri (ön duvara yakın)
const CAM_MAX = ROOM_D - MARGIN; // en geri (giriş kapısına yakın)
const STEP = 130;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

// Eserlerin yerleşimi — yan duvarlar boyunca + en uçtaki ön duvar
const PLACEMENTS = [
  { wall: 'left', z: 520 },
  { wall: 'right', z: 520 },
  { wall: 'left', z: -250 },
  { wall: 'right', z: -250 },
  { wall: 'front', off: -360 }, // İlhan Koman
  { wall: 'front', off: 360 }, // Milli Mücadele ve Lozan Müzesi (yanında)
];

const wallTf = {
  front: `translateZ(-${ROOM_D}px)`,
  back: `translateZ(${ROOM_D}px) rotateY(180deg)`,
  left: `translateX(-${ROOM_W}px) rotateY(90deg)`,
  right: `translateX(${ROOM_W}px) rotateY(-90deg)`,
};
const paintingTf = (wall, p) => {
  switch (wall) {
    case 'front': return `translateZ(-${ROOM_D - 4}px) translateX(${p.off}px)`;
    case 'left': return `translateX(-${ROOM_W - 4}px) translateZ(${p.z}px) rotateY(90deg)`;
    case 'right': return `translateX(${ROOM_W - 4}px) translateZ(${p.z}px) rotateY(-90deg)`;
    default: return '';
  }
};

// --- Yüzey desenleri ---
const WALL_SURFACE = {
  backgroundColor: '#c9963f',
  backgroundImage: `
    repeating-linear-gradient(45deg, rgba(94,58,24,0.20) 0 14px, transparent 14px 36px),
    repeating-linear-gradient(-45deg, rgba(94,58,24,0.20) 0 14px, transparent 14px 36px),
    linear-gradient(180deg, rgba(255,225,160,0.10), rgba(60,38,16,0.30))
  `,
};
const FRIEZE = { backgroundImage: 'repeating-linear-gradient(135deg, #8a5a24 0 12px, #5e3a18 12px 24px)' };
const CEILING_SURFACE = {
  backgroundColor: '#efe6cf',
  backgroundImage: `
    radial-gradient(ellipse at 50% 50%, rgba(255,248,224,0.7), rgba(239,230,207,0.05) 62%),
    repeating-linear-gradient(0deg, rgba(120,95,55,0.06) 0 2px, transparent 2px 90px),
    repeating-linear-gradient(90deg, rgba(120,95,55,0.06) 0 2px, transparent 2px 90px)
  `,
};
const KILIM_SURFACE = {
  backgroundColor: '#e7dcc0',
  backgroundImage: `
    repeating-linear-gradient(45deg, rgba(150,55,38,0.28) 0 16px, transparent 16px 48px),
    repeating-linear-gradient(-45deg, rgba(150,55,38,0.28) 0 16px, transparent 16px 48px),
    repeating-linear-gradient(0deg, rgba(70,46,22,0.18) 0 5px, transparent 5px 60px),
    repeating-linear-gradient(90deg, rgba(70,46,22,0.18) 0 5px, transparent 5px 60px),
    repeating-linear-gradient(45deg, rgba(40,90,110,0.16) 0 6px, transparent 6px 96px)
  `,
  boxShadow: 'inset 0 0 0 18px rgba(120,40,28,0.35), inset 0 0 0 26px #e7dcc0, inset 0 0 0 36px rgba(70,46,22,0.30)',
};

/**
 * Dikdörtgen 3 boyutlu Sergi Salonu. Girişten (arkanda kapı) içeri girersin;
 * fareyle sürükleyerek 360° bakar, tekerlekle ileri/geri yürürsün.
 * Bir esere tıklayınca 360° döndürülebilen inceleme paneli açılır.
 */
export default function ExhibitionRoom({ selectedObj, setSelectedObj, rotation, onExit }) {
  const { theme, triggerObjectSfx } = useApp();
  const canvasRef = useRef(null);
  const { objRotation, setObjRotation, startRotateObj, doRotateObj, endRotateObj } = rotation;

  // Bakış + konum (girişte başla)
  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [camPos, setCamPos] = useState(CAM_MAX); // +z girişte
  const [doorHover, setDoorHover] = useState(false);
  const dragRef = useRef({ active: false, x: 0, y: 0, dist: 0 });

  const resetView = () => { setYaw(0); setPitch(0); };
  const walkForward = () => setCamPos((c) => clamp(c - STEP, CAM_MIN, CAM_MAX));
  const walkBack = () => setCamPos((c) => clamp(c + STEP, CAM_MIN, CAM_MAX));

  const onDragStart = (e) => {
    if (selectedObj) return;
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, dist: 0 };
  };
  const onDragMove = (e) => {
    const d = dragRef.current;
    if (!d.active || selectedObj) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.dist += Math.abs(dx) + Math.abs(dy);
    setYaw((y) => y + dx * 0.3);
    setPitch((p) => clamp(p + dy * 0.2, -32, 32));
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const onDragEnd = () => { dragRef.current.active = false; };

  // Tekerlek → yakınlaş/uzaklaş (ileri/geri)
  const onWheel = (e) => {
    if (selectedObj) return;
    if (e.deltaY < 0) walkForward();
    else walkBack();
  };

  // Klavye: W/S veya ok yukarı-aşağı → yürü, A/D veya sağ-sol → dön
  useEffect(() => {
    const onKey = (e) => {
      if (selectedObj) return;
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'arrowup') { e.preventDefault(); walkForward(); }
      else if (k === 's' || k === 'arrowdown') { e.preventDefault(); walkBack(); }
      else if (k === 'a' || k === 'arrowleft') { e.preventDefault(); setYaw((y) => y - 18); }
      else if (k === 'd' || k === 'arrowright') { e.preventDefault(); setYaw((y) => y + 18); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedObj]);

  // Atmosfer toz parçacıkları
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 2 + 0.5, vy: Math.random() * 0.4 + 0.1,
      vx: Math.random() * 0.2 - 0.1, opacity: Math.random() * 0.4 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255, 230, 170, 0.45)';
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        p.y += p.vy; p.x += p.vx;
        if (p.y > height) { p.y = -10; p.x = Math.random() * width; }
        if (p.x > width || p.x < 0) p.vx = -p.vx;
      });
      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    const handleResize = () => {
      if (!canvasRef.current) return;
      width = canvas.width = canvasRef.current.offsetWidth;
      height = canvas.height = canvasRef.current.offsetHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSelect = (obj) => {
    if (dragRef.current.dist > 8) return;
    setSelectedObj(obj);
    setObjRotation({ x: 0, y: 0 });
    triggerObjectSfx(obj.sfxType);
  };

  const isDark = theme === 'dark';

  const Wall = ({ wall, width, children }) => (
    <div
      className="absolute overflow-hidden"
      style={{ width, height: WALL_H, left: -width / 2, top: -WALL_H / 2, transform: wallTf[wall], backfaceVisibility: 'hidden', ...WALL_SURFACE }}
    >
      <div className="absolute top-0 left-0 right-0 h-9" style={FRIEZE} />
      <div className="absolute bottom-0 left-0 right-0 h-9" style={FRIEZE} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(20,12,4,0.45), rgba(20,12,4,0.12) 30%, rgba(20,12,4,0.12) 70%, rgba(20,12,4,0.55))' }} />
      {children}
    </div>
  );

  return (
    <section className="fixed inset-0 pt-24 overflow-hidden select-none" style={{ background: '#0b0805' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[16]" />

      {/* Başlık */}
      <div className="absolute top-24 left-0 right-0 text-center z-20 pointer-events-none px-6">
        <h2 className="font-playfair text-3xl md:text-4xl italic mb-1 text-[#f3e6c8]">Dijital Sergi Salonu</h2>
        <p className="text-xs text-[#f3e6c8]/60">Sürükle → 360° bak • Tekerlek → içeri/dışarı • Eserlere tıkla</p>
      </div>

      {/* 3D Salon */}
      <div
        className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
        style={{ perspective: '1100px', perspectiveOrigin: '50% 50%' }}
        onMouseDown={onDragStart}
        onMouseMove={onDragMove}
        onMouseUp={onDragEnd}
        onMouseLeave={onDragEnd}
        onWheel={onWheel}
      >
        {/* Bakış (yaw + pitch) — kamera etrafında döner */}
        <div className="absolute left-1/2 top-1/2 w-0 h-0" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${pitch}deg) rotateY(${yaw}deg)` }}>
          {/* Konum (ileri/geri yürüme) — yumuşak geçiş */}
          <div style={{ transformStyle: 'preserve-3d', transform: `translateZ(${-camPos}px)`, transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}>

            {/* Zemin — krem kilim */}
            <div className="absolute" style={{ width: ROOM_W * 2, height: ROOM_D * 2, left: -ROOM_W, top: -ROOM_D, transform: `translateY(${WALL_H / 2}px) rotateX(90deg)`, ...KILIM_SURFACE }} />
            {/* Tavan — krem, yumuşak ışık */}
            <div className="absolute" style={{ width: ROOM_W * 2, height: ROOM_D * 2, left: -ROOM_W, top: -ROOM_D, transform: `translateY(-${WALL_H / 2}px) rotateX(90deg)`, ...CEILING_SURFACE }} />

            {/* Yan + ön duvarlar */}
            <Wall wall="left" width={ROOM_D * 2} />
            <Wall wall="right" width={ROOM_D * 2} />
            <Wall wall="front" width={ROOM_W * 2} />

            {/* Arka duvar — ÇIKIŞ KAPISI (tıklayınca ana ekrana döner) */}
            <Wall wall="back" width={ROOM_W * 2}>
              <div
                className="group absolute left-1/2 -translate-x-1/2 bottom-9 flex flex-col items-center cursor-pointer"
                style={{ width: 300 }}
                onClick={(e) => { e.stopPropagation(); if (dragRef.current.dist > 8) return; onExit?.(); }}
                onMouseEnter={() => setDoorHover(true)}
                onMouseLeave={() => setDoorHover(false)}
              >
                <span className="text-[10px] tracking-[0.45em] uppercase font-bold text-[#f3e6c8] mb-2">Ç I K I Ş</span>
                {/* Kapı kasası + dışarıdan sızan ışık */}
                <div className="relative rounded-t-[90px] p-2 transition-all" style={{ width: 280, height: 430, background: '#1c1208', boxShadow: doorHover ? '0 0 70px 16px rgba(255,225,150,0.45)' : '0 0 50px 10px rgba(255,225,150,0.25)' }}>
                  {/* Açılınca arkadan vuran ışık */}
                  <div className="absolute inset-2 rounded-t-[80px]" style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(255,240,200,0.9), rgba(255,225,150,0.3) 60%, transparent 80%)' }} />
                  {/* İki kanatlı ahşap kapı */}
                  <div className="relative w-full h-full rounded-t-[80px] flex gap-1 p-1" style={{ transformStyle: 'preserve-3d' }}>
                    {[0, 1].map((k) => (
                      <div
                        key={k}
                        className="flex-1 rounded-t-[70px] relative border-2 border-[#21160b]"
                        style={{
                          background: 'repeating-linear-gradient(180deg, #5b3c1c 0 26px, #4a2f15 26px 28px)',
                          transformOrigin: k === 0 ? 'left center' : 'right center',
                          transform: doorHover ? `rotateY(${k === 0 ? 62 : -62}deg)` : 'rotateY(0deg)',
                          transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                          backfaceVisibility: 'hidden',
                          boxShadow: '0 0 20px rgba(0,0,0,0.5)',
                        }}
                      >
                        <div className="absolute inset-3 rounded-t-[60px] border border-[#2a1c0d]/60" />
                        <div className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#e0b85e] ${k === 0 ? 'right-2' : 'left-2'}`} />
                      </div>
                    ))}
                  </div>
                  {/* Hover ipucu */}
                  <div className="absolute inset-x-0 bottom-6 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-bold tracking-widest uppercase text-black bg-[#f3e6c8]/90 px-3 py-1.5 rounded-full">Ana Ekrana Dön →</span>
                  </div>
                </div>
              </div>
            </Wall>

            {/* Eserler — loş spot ışıklı tablolar */}
            {EXHIBITION_OBJECTS.map((obj, i) => {
              const p = PLACEMENTS[i % PLACEMENTS.length];
              return (
                <div
                  key={obj.id}
                  className="absolute group cursor-pointer"
                  style={{ width: 240, height: 340, left: -120, top: -150, transform: paintingTf(p.wall, p), backfaceVisibility: 'hidden' }}
                  onClick={(e) => { e.stopPropagation(); handleSelect(obj); }}
                >
                  <div
                    className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                    style={{ top: -140, width: 260, height: 220, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,244,210,0.55), rgba(255,244,210,0.05) 65%, transparent 75%)', clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0% 100%)', filter: 'blur(3px)' }}
                  />
                  <div
                    className="w-full h-72 rounded-md border-[12px] overflow-hidden relative transition-all group-hover:brightness-110"
                    style={{ borderColor: '#3a2a16', background: `linear-gradient(150deg, ${obj.color}, rgba(0,0,0,0.5))`, boxShadow: '0 0 45px 6px rgba(255,228,160,0.35), inset 0 0 30px rgba(0,0,0,0.35)' }}
                  >
                    {obj.img && <img src={obj.img} alt={obj.title} className="absolute inset-0 w-full h-full object-cover" />}
                    <span className="absolute bottom-2 right-2 text-[10px] font-bold tracking-widest text-white bg-black/55 px-2 py-0.5 rounded uppercase">{obj.period}</span>
                  </div>
                  <div className="mt-2 px-3 py-2 rounded text-center bg-[#1a1308]/85 border border-[#c9963f]/30">
                    <span className="text-[11px] font-bold leading-tight block text-[#f3e6c8]">{obj.title}</span>
                    <span className="text-[9px] tracking-widest uppercase text-[#e0b85e] font-bold">İncele →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kontroller */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        <button type="button" onClick={walkBack} className="px-5 py-3 rounded-full border border-[#c9963f]/30 bg-black/40 backdrop-blur-md text-[#f3e6c8] text-xs font-bold tracking-widest shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2"><ArrowDown size={16} /> GERİ</button>
        <button type="button" onClick={resetView} className="p-3 rounded-full border border-[#c9963f]/30 bg-black/40 backdrop-blur-md text-[#f3e6c8] shadow-lg transition-all hover:scale-110 active:scale-95" title="Bakışı sıfırla"><RotateCcw size={18} /></button>
        <button type="button" onClick={walkForward} className="px-5 py-3 rounded-full text-black bg-[#c9963f] text-xs font-bold tracking-widest shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2"><ArrowUp size={16} /> İLERİ</button>
      </div>
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-30 text-[10px] tracking-[0.25em] uppercase text-[#f3e6c8]/60 pointer-events-none whitespace-nowrap text-center">
        Fareyle sürükle → bak • Tekerlek → ileri/geri
      </div>

      {/* Seçili eser — 3D inceleme paneli */}
      {selectedObj && (
        <div className="fixed inset-0 z-[600] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className={`relative max-w-3xl w-full max-h-[90vh] overflow-y-auto hide-scrollbar rounded-[32px] p-8 md:p-12 border shadow-2xl grid md:grid-cols-2 gap-10 items-start ${isDark ? 'bg-[#0b0c10] border-white/10' : 'bg-white border-[#911e1e]/10'}`}>
            <button type="button" onClick={() => setSelectedObj(null)} className="absolute top-5 right-5 p-2 rounded-full bg-current/10 hover:bg-current/20 transition-colors z-10">
              <X size={18} />
            </button>

            <div className="museum-3d-scene flex items-center justify-center h-72 select-none">
              <div
                className="museum-3d-object w-44 h-44 rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing"
                style={{ background: `linear-gradient(145deg, ${selectedObj.color}, rgba(0,0,0,0.5))`, transform: `rotateX(${objRotation.x}deg) rotateY(${objRotation.y}deg)` }}
                onMouseDown={startRotateObj}
                onMouseMove={doRotateObj}
                onMouseUp={endRotateObj}
                onMouseLeave={endRotateObj}
              >
                {selectedObj.img
                  ? <img src={selectedObj.img} alt={selectedObj.title} className="w-full h-full object-cover pointer-events-none" draggable={false} />
                  : <span className="text-sm font-bold text-black/70 rotate-[-8deg]">{selectedObj.period}</span>}
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#c39b56]">{selectedObj.period}</span>
              <h3 className="font-playfair text-3xl italic leading-tight">{selectedObj.title}</h3>
              <p className="text-sm opacity-85 leading-relaxed italic">{selectedObj.desc}</p>
              <div className="p-4 bg-current/5 rounded-2xl text-xs leading-relaxed flex items-start gap-3 border-l-4 border-[#c39b56] max-h-[42vh] overflow-y-auto hide-scrollbar">
                <Info size={16} className="text-[#c39b56] mt-0.5 shrink-0 sticky top-0" />
                <span className="opacity-80 whitespace-pre-line">{selectedObj.details}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] opacity-50 tracking-widest uppercase">
                <RotateCcw size={13} /> Objeyi sürükleyerek döndür
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
