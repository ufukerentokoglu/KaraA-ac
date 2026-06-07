import { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { useAudioEngine } from '../hooks/useAudioEngine';
import { useWeather } from '../hooks/useWeather';

const AppContext = createContext(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within <AppProvider>');
  return ctx;
}

/**
 * Tüm görünümlerin paylaştığı global UI state'i sağlar:
 * dil, tema, erişilebilirlik, ses motoru, rozetler ve hava durumu.
 */
export function AppProvider({ children }) {
  const [lang, setLang] = useState('tr');
  const [theme, setTheme] = useState('dark');
  const [isDyslexic, setIsDyslexic] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [showPast, setShowPast] = useState(false);
  const [collectedBadges, setCollectedBadges] = useState([]);

  const audio = useAudioEngine(isAudioOn);
  const weather = useWeather();

  const t = TRANSLATIONS[lang] || TRANSLATIONS['tr'];
  const getLocData = (id) => t.locations[id] || t.locations.station;

  // Saat dilimine göre otomatik gece/gündüz teması
  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 19 || currentHour < 7) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, []);

  const collectBadge = (badgeId) => {
    if (collectedBadges.includes(badgeId)) return;
    setCollectedBadges((prev) => [...prev, badgeId]);
    audio.playBadgeSound();
  };

  const value = {
    lang,
    setLang,
    theme,
    setTheme,
    isDyslexic,
    setIsDyslexic,
    isAudioOn,
    setIsAudioOn,
    showPast,
    setShowPast,
    t,
    getLocData,
    collectedBadges,
    collectBadge,
    ...audio,
    ...weather,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
