import { Volume2, VolumeX, Sun, Moon, Calendar, CloudRain, CloudFog } from 'lucide-react';
import { useApp } from '../context/AppContext';
import WeatherCard from './WeatherCard';

/**
 * Sabit üst navigasyon: marka, "geçmişi göster" modu, hava durumu kontrolü,
 * tema ve ses anahtarları.
 */
export default function Navbar({ view, onBrandClick }) {
  const {
    t,
    theme,
    setTheme,
    isAudioOn,
    setIsAudioOn,
    showPast,
    setShowPast,
    collectBadge,
    weather,
    setWeather,
    showWeatherCard,
    setShowWeatherCard,
  } = useApp();

  return (
    <nav
      className={`fixed top-0 w-full z-[500] px-6 md:px-10 py-6 flex justify-between items-center transition-all duration-1000 ${
        view !== 'hero'
          ? theme === 'dark'
            ? 'bg-[#050505]/85 shadow-sm backdrop-blur-md border-b border-white/5'
            : 'bg-[#faf6ee]/85 shadow-sm backdrop-blur-md border-b border-[#911e1e]/5'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-6 md:gap-10">
        <button
          type="button"
          onClick={onBrandClick}
          className={`font-playfair text-2xl md:text-4xl font-bold tracking-tighter drop-shadow-sm transition-all ${
            theme === 'dark' ? 'text-[#a01c1c]' : 'text-[#8b1515]'
          } ${
            view === 'hero'
              ? theme === 'dark'
                ? 'bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl'
                : 'bg-white/70 backdrop-blur-md px-4 py-2 rounded-xl'
              : ''
          }`}
        >
          {t.nav.brand}
          <span className="text-current transition-colors">.</span>
        </button>
      </div>

      {/* Canlı Üst Kontroller */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => {
            setShowPast(!showPast);
            collectBadge('past_revealer', 'Zaman Kâşifi');
          }}
          className={`flex items-center gap-2 text-[10px] tracking-widest font-bold px-5 py-3 border rounded-full transition-all shadow-sm ${
            showPast
              ? 'bg-[#c39b56] text-black border-transparent'
              : 'bg-white/70 dark:bg-white/10 text-current border-[#911e1e]/20 dark:border-white/10'
          }`}
        >
          <Calendar size={14} /> {showPast ? t.ui.modernMode : t.ui.pastMode}
        </button>

        {/* REAL TIME WEATHER CONTROLLER TOOLTIP */}
        <div className="relative" onMouseEnter={() => setShowWeatherCard(true)} onMouseLeave={() => setShowWeatherCard(false)}>
          <div className="flex items-center gap-1 bg-white/50 dark:bg-black/40 px-3 py-2 rounded-full border border-current/10 text-xs cursor-pointer">
            <button type="button" onClick={() => setWeather('sunny')} className={`p-1.5 rounded-full ${weather === 'sunny' ? 'bg-[#c39b56] text-black' : 'opacity-60'}`}>
              <Sun size={14} />
            </button>
            <button type="button" onClick={() => setWeather('rainy')} className={`p-1.5 rounded-full ${weather === 'rainy' ? 'bg-[#8b1515] text-white' : 'opacity-60'}`}>
              <CloudRain size={14} />
            </button>
            <button type="button" onClick={() => setWeather('foggy')} className={`p-1.5 rounded-full ${weather === 'foggy' ? 'bg-zinc-600 text-white' : 'opacity-60'}`}>
              <CloudFog size={14} />
            </button>
          </div>

          {showWeatherCard && <WeatherCard />}
        </div>

        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className={`p-3 backdrop-blur-md rounded-full border text-current transition-all shadow-sm ${
            theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-[#a01c1c]' : 'bg-white/70 border-[#911e1e]/20 hover:bg-[#8b1515] hover:text-white'
          }`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          type="button"
          onClick={() => setIsAudioOn(!isAudioOn)}
          className={`p-3 backdrop-blur-md rounded-full border text-current transition-all shadow-sm ${
            theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-[#a01c1c]' : 'bg-white/70 border-[#911e1e]/20 hover:bg-[#8b1515] hover:text-white'
          }`}
        >
          {isAudioOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>
    </nav>
  );
}
