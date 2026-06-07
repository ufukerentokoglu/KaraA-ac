import { GUIDES } from '../data/guides';
import { useApp } from '../context/AppContext';

/**
 * Hero üstündeki rehber seçim şeridi: ziyaretçi Karaağaç'ı kimin gözünden
 * keşfetmek istediğini seçer.
 */
export default function GuideOnboarding({ selectedGuide, setSelectedGuide }) {
  const { collectBadge } = useApp();

  return (
    <div className="w-full bg-[#8b1515] dark:bg-[#a01c1c] text-white py-3 px-6 text-center text-xs tracking-wider relative z-[450] flex flex-wrap gap-4 items-center justify-center pt-28 md:pt-28">
      <span className="font-bold font-playfair italic">Karaağaç'ı kimin gözünden keşfetmek istersin?</span>
      <div className="flex gap-2">
        {Object.values(GUIDES).map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setSelectedGuide(g.id);
              collectBadge(`guide_${g.id}`, `${g.name} Yoldaşı`);
            }}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border ${
              selectedGuide === g.id ? 'bg-white text-black border-white shadow-md' : 'bg-white/10 border-white/20 hover:bg-white/25'
            }`}
          >
            {g.avatar} {g.name}
          </button>
        ))}
      </div>
    </div>
  );
}
