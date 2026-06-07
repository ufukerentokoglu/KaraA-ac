import { useApp } from '../context/AppContext';

/**
 * Seçili hava moduna göre tam ekran atmosfer overlay'leri (yağmur / sis).
 */
export default function WeatherEffects() {
  const { weather } = useApp();

  return (
    <>
      {weather === 'rainy' && (
        <div className="fixed inset-0 pointer-events-none z-[450] opacity-40">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-grey-vertical-lines.png')] animate-[pulse_1s_infinite]"></div>
        </div>
      )}
      {weather === 'foggy' && (
        <div className="fixed inset-0 pointer-events-none z-[450] opacity-30 mix-blend-screen bg-gradient-to-tr from-white/10 via-zinc-400/20 to-transparent blur-xl"></div>
      )}
    </>
  );
}
