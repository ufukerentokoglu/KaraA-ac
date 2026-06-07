import { useEffect, useState } from 'react';

/**
 * Edirne Karaağaç koordinatları için open-meteo'dan canlı hava durumu çeker.
 * Ayrıca atmosfer simülasyonu için seçilen hava modunu (sunny/rainy/foggy) tutar.
 */
export function useWeather() {
  const [weather, setWeather] = useState('sunny');
  const [realWeather, setRealWeather] = useState(null);
  const [showWeatherCard, setShowWeatherCard] = useState(false);

  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=41.6521&longitude=26.5273&current_weather=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.current_weather) {
          setRealWeather({
            temp: Math.round(data.current_weather.temperature),
            windSpeed: Math.round(data.current_weather.windspeed),
            windDirection: data.current_weather.winddirection,
            time: data.current_weather.time,
          });
        }
      })
      .catch((err) => console.log('Hava durumu API hatası (Yerel mock aktif):', err));
  }, []);

  return { weather, setWeather, realWeather, showWeatherCard, setShowWeatherCard };
}
