import { Compass } from 'lucide-react';

/**
 * Haritadan bir hikayeye geçişte beliren sinematik "raylar boyunca ilerleme"
 * tam ekran geçiş katmanı.
 */
export default function TrainTransition() {
  return (
    <div className="fixed inset-0 bg-black z-[1000] flex flex-col items-center justify-center animate-in fade-in duration-300">
      <div className="text-center">
        <Compass className="animate-spin text-white/50 mb-6 mx-auto" size={48} />
        <h3 className="font-playfair text-3xl italic text-white tracking-widest animate-pulse">Raylar Boyunca İlerleniyor...</h3>
        <p className="text-xs text-white/40 uppercase tracking-[0.4em] mt-3">Sarkaç Zaman Yolculuğu</p>
      </div>
    </div>
  );
}
