import { useEffect, useState } from 'react';
import { useApp } from './context/AppContext';
import { useMapControls } from './hooks/useMapControls';
import { useObjectRotation } from './hooks/useObjectRotation';
import { NATURE_DISCOVERIES } from './data/natureDiscoveries';

import Navbar from './components/Navbar';
import BackButton from './components/BackButton';
import GuideOnboarding from './components/GuideOnboarding';
import WeatherEffects from './components/WeatherEffects';
import TrainTransition from './components/TrainTransition';
import Chatbot from './components/Chatbot';
import CollectorBook from './components/CollectorBook';

import HeroView from './sections/HeroView';
import MapView from './sections/MapView';
import StoryView from './sections/StoryView';
import ExhibitionRoom from './sections/ExhibitionRoom';

const INITIAL_MEMORIES = [
  { id: 1, name: 'Ahmet S. (Mezun, 1988)', text: 'Bu gardaki eski peronlarda az mı resim çizdik, İlhan hocanın heykellerine baka baka sabahladığımız o rüzgarlı Edirne gecelerini hiç unutmam.', year: '1988', likes: 24 },
  { id: 2, name: 'Elif Demir', text: "Doğa Müzesi'ndeki dev fosiller çocukluğumun en büyük gizem yeriydi. Sarkaç gerçekten buranın ruhunu yaşatmış.", year: '2012', likes: 18 },
];

/**
 * İnce orkestratör: global UI durumu AppContext'ten gelir; burada yalnızca
 * görünüm (view) yönlendirmesi, geçiş animasyonları ve görünüme özel durum tutulur.
 */
export default function App() {
  const { initAudioEngine, playTrainRideSfx, triggerTrainSfx, collectBadge, getLocData, isDyslexic, showPast, theme } = useApp();

  const [view, setView] = useState('hero'); // 'hero' | 'map' | 'story' | 'exhibition_room'
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [navSource, setNavSource] = useState('hero');
  const [trainTransition, setTrainTransition] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState('tarihci');

  // 3D sergi odası
  const [exhibitionPan, setExhibitionPan] = useState({ x: 0, y: 0 });
  const [selectedExhibitionObj, setSelectedExhibitionObj] = useState(null);

  // Topluluk anıları & doğa keşfi
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [newMemory, setNewMemory] = useState({ name: '', text: '', year: '2026' });
  const [currentDiscovery, setCurrentDiscovery] = useState(NATURE_DISCOVERIES[0]);

  const mapControls = useMapControls();
  const rotation = useObjectRotation(() => setSelectedExhibitionObj(null));

  // Haritada lokomotif ambiyans sesi
  useEffect(() => {
    triggerTrainSfx(view === 'map');
  }, [view]); // eslint-disable-line react-hooks/exhaustive-deps

  const enterMap = () => {
    initAudioEngine();
    setNavSource('hero');
    setView('map');
  };

  const enterExhibitionRoom = () => {
    initAudioEngine();
    setNavSource('hero');
    setView('exhibition_room');
    collectBadge('exhibition_explorer');
  };

  const openStoryFromMap = (id) => {
    setTrainTransition(true);
    playTrainRideSfx();
    setTimeout(() => {
      setTrainTransition(false);
      setNavSource('map');
      setActiveStoryId(id);
      setView('story');
      collectBadge(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  const openStoryFromHero = (id) => {
    initAudioEngine();
    setNavSource('hero');
    setActiveStoryId(id);
    setView('story');
    collectBadge(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (view === 'map' || view === 'exhibition_room') {
      setView('hero');
      setSelectedExhibitionObj(null);
    } else if (view === 'story') {
      setView(navSource === 'hero' ? 'hero' : 'map');
      setActiveStoryId(null);
    }
  };

  const handleExhibitionMouseMove = (e) => {
    if (selectedExhibitionObj) return;
    const panX = (e.clientX - window.innerWidth / 2) * 0.05;
    const panY = (e.clientY - window.innerHeight / 2) * 0.05;
    setExhibitionPan({ x: panX, y: panY });
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newMemory.name || !newMemory.text) return;
    setMemories([{ id: memories.length + 1, ...newMemory, likes: 0 }, ...memories]);
    setNewMemory({ name: '', text: '', year: '2026' });
    collectBadge('memory_contributor');
  };

  const handleRandomizeDiscovery = () => {
    const randomIndex = Math.floor(Math.random() * NATURE_DISCOVERIES.length);
    setCurrentDiscovery(NATURE_DISCOVERIES[randomIndex]);
    collectBadge('nature_discoverer');
  };

  return (
    <div
      onClick={initAudioEngine}
      className={`min-h-screen transition-all duration-1000 ${isDyslexic ? 'font-dyslexic' : 'font-inter'} ${showPast ? 'filter sepia-[0.7] contrast-[1.05] brightness-[0.95]' : ''} ${theme === 'dark' ? 'bg-[#08080a] text-[#fdfaf6] dark' : 'bg-[#faf6ee] text-[#1c1412]'}`}
    >
      <WeatherEffects />
      {trainTransition && <TrainTransition />}

      <Navbar view={view} onBrandClick={() => setView('hero')} />
      {view !== 'hero' && <BackButton view={view} navSource={navSource} onBack={goBack} />}

      {view === 'hero' && <GuideOnboarding selectedGuide={selectedGuide} setSelectedGuide={setSelectedGuide} />}

      <CollectorBook />
      <Chatbot />

      {view === 'hero' && (
        <HeroView
          selectedGuide={selectedGuide}
          enterMap={enterMap}
          enterExhibitionRoom={enterExhibitionRoom}
          openStoryFromHero={openStoryFromHero}
          memories={memories}
          newMemory={newMemory}
          setNewMemory={setNewMemory}
          handleAddMemory={handleAddMemory}
          currentDiscovery={currentDiscovery}
          handleRandomizeDiscovery={handleRandomizeDiscovery}
        />
      )}

      {view === 'map' && <MapView mapControls={mapControls} openStoryFromMap={openStoryFromMap} />}

      {view === 'story' && <StoryView activeStoryId={activeStoryId} />}

      {view === 'exhibition_room' && (
        <ExhibitionRoom
          exhibitionPan={exhibitionPan}
          onExhibitionMouseMove={handleExhibitionMouseMove}
          selectedObj={selectedExhibitionObj}
          setSelectedObj={setSelectedExhibitionObj}
          rotation={rotation}
          onExit={goBack}
        />
      )}
    </div>
  );
}
