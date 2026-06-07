import { useApp } from '../context/AppContext';

/**
 * Navbar hava durumu kontrolünün üzerinde açılan canlı meteoroloji cam kartı.
 */
export default function WeatherCard() {
  const { weather, realWeather } = useApp();

  return (
    <div className="absolute right-0 top-12 w-80 p-6 rounded-[24px] bg-black/95 dark:bg-zinc-900/95 border border-white/10 text-white shadow-2xl backdrop-blur-xl z-[999] animate-in fade-in slide-in-from-top-4 duration-300">
      <span className="text-[10px] font-bold tracking-widest text-[#c39b56] uppercase block mb-1">CANLI METEOROLOJİ</span>
      <h4 className="font-playfair text-xl italic mb-3">Edirne Karaağaç Yerleşkesi</h4>
      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mb-4">
        <div>
          <span className="text-[9px] text-zinc-400 block">SICAKLIK (ANLIK)</span>
          <span className="text-2xl font-bold">{realWeather ? `${realWeather.temp}°C` : '18°C'}</span>
        </div>
        <div>
          <span className="text-[9px] text-zinc-400 block">MERİÇ RÜZGARI</span>
          <span className="text-sm font-bold block">{realWeather ? `${realWeather.windSpeed} km/s` : '14 km/s'}</span>
          <span className="text-[9px] text-zinc-500">Yön: {realWeather ? `${realWeather.windDirection}°` : 'Kuzeydoğu'}</span>
        </div>
      </div>
      <div className="p-3 bg-white/5 rounded-xl text-[11px] leading-relaxed font-light text-zinc-300 italic border border-white/5">
        {weather === 'sunny' && '☀️ Meriç Nehri kıyısından esen ılık rüzgarlar tarihi peronları ısıtıyor.'}
        {weather === 'rainy' && "🌧️ Balkan yağmuru, Kemaleddin'in asırlık kiremit saçaklarından süzülüyor."}
        {weather === 'foggy' && "🌫️ Balkan pusu, Lozan Anıtı'nın üç görkemli sütununu mistik bir sessizliğe bürüyor."}
      </div>
    </div>
  );
}
