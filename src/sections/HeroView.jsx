import { MapIcon, Compass, ChevronDown, ChevronRight, ArrowRight, Radio, Heart, Send, Sparkles } from 'lucide-react';
import { GUIDES } from '../data/guides';
import { TIMELINE } from '../data/timeline';
import { useApp } from '../context/AppContext';

/**
 * Sinematik anlatı eksenli ana sayfa: giriş, dijital sergi portalı,
 * 6 bölümlük yolculuk, zaman çizelgesi, topluluk anıları ve doğa keşfi.
 */
export default function HeroView({
  selectedGuide,
  enterMap,
  enterExhibitionRoom,
  openStoryFromHero,
  memories,
  newMemory,
  setNewMemory,
  handleAddMemory,
  currentDiscovery,
  handleRandomizeDiscovery,
}) {
  const { t, theme } = useApp();
  const guide = GUIDES[selectedGuide];

  // Bölüm verisi — her bölüm bir mekana ve rehber yorumuna bağlı
  const episodes = [
    {
      ep: 'ep1', tag: '🚂 Bölüm 1 — Yolculuk Başlıyor', title: 'Tarihi Edirne Gar Binası', reverse: false, story: 'station',
      text: '“Bir zamanlar insanlar bu kapıdan içeri girerek yeni hayatlara doğru yolculuk yaptı. Askerler geçti. Öğrenciler geçti. Tüccarlar geçti. Ayrılıklar yaşandı. Kavuşmalar yaşandı. Binlerce hikâye bu rayların üzerinde başladı.”',
      img: 'https://www.trakyagezi.com/wp-content/uploads/2017/07/TarihiEdirneTrenGar%C4%B1.jpg', alt: 'Gar Binası', sfx: 'Uzak tren düdükleri ve peron uğultusu',
    },
    {
      ep: 'ep2', tag: '🕊 Bölüm 2 — Sınırların Yeniden Çizildiği Gün', title: 'Bir şehrin kaderi nasıl değişir?', reverse: true, story: 'lozan_monument',
      text: 'Lozan Anıtı yalnızca bir mermer kütlesi değildir; bir sınır şehrinin, Balkan savaşlarının ve yeniden çizilen sınırların sessiz şahididir. “Eğer Lozan olmasaydı bugün burada olmayabilirdik.”',
      img: 'https://ayder.com.tr/uploads/p/o/zqyxoygmfeqa.webp?v=1777437285', alt: 'Lozan Anıtı', sfx: 'Diplomatik tören havası ve rüzgar fısıltısı',
    },
    {
      ep: 'ep3', tag: '🎨 Bölüm 3 — Bir Sanatçının Doğuşu', title: 'İlhan Koman Atölyesi', reverse: false, story: 'koman_museum',
      text: '“1921 yılında Edirne’de doğan bir çocuk, bir gün dünyanın en önemli heykeltıraşlarından biri olacağını bilmiyordu.” Çocukluğundan demir bükme atölyelerine, İsveç laboratuvarlarından anıtsal dalgalanan formlara uzanan bir hayat hikâyesi.',
      img: 'https://adminweb.edirne.bel.tr/Upload/431665,ilhan-koman-heykel-ve-resim-muzesi-1jpg_20241101121505335.webp', alt: 'İlhan Koman', sfx: 'Metal çınlamaları ve laboratuvar tınıları',
    },
    {
      ep: 'ep4', tag: '🦴 Bölüm 4 — Zamanın Derinlikleri', title: 'Doğa Tarihi Mirası', reverse: true, story: 'nature_museum',
      text: '“İnsanların tarihinden çok önce burada başka hikâyeler vardı.” Trakya’nın milyonlarca yıllık prehistorik florası, kuvars kristalleri ve göçmen faunası bu karanlık koridorlarda meraklı gözleri bekliyor.',
      img: 'https://cdn.kulturenvanteri.com/wp-content/uploads/2023/04/Doga-Tarihi-Muzesi.jpeg', alt: 'Doğa Müzesi', sfx: 'Orman hışırtısı ve karanlık mağara akustiği',
    },
    {
      ep: 'ep5', tag: '🏛 Bölüm 5 — Yaşayan Miras', title: 'Güzel Sanatlar Fakültesi', reverse: false, story: 'station',
      text: '“Bir zamanlar trenlerin geldiği bu alan, bugün sanat üreten insanların yuvası oldu.” Asırlık peronlarda son bulan göç yolculuklarının, fırça darbeleri ve çekiç sesleriyle canlanan birer atölyeye dönüşüm hikâyesi.',
      img: 'https://images.unsplash.com/photo-1541339907198-e08759dfc1fd?q=80&w=2070&auto=format&fit=crop', alt: 'Fakülte', sfx: 'Atölye fısıltıları ve eskiz kokusu',
    },
  ];

  return (
    <main className={`min-h-screen overflow-x-hidden relative transition-colors duration-1000 ${theme === 'dark' ? 'bg-[#08080a]' : 'bg-[#faf6ee]'}`}>
      <div className="absolute inset-0 paper-grain z-0"></div>

      {/* Section 1: Cinematic Narrative Opening */}
      <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className={`absolute inset-0 bg-cover bg-center bg-fixed transition-all duration-1000 ${theme === 'dark' ? 'bg-[url("https://images.unsplash.com/photo-1541339907198-e08759dfc1fd?q=80&w=2070&auto=format&fit=crop")] opacity-20 grayscale' : 'bg-[url("https://www.trakyagezi.com/wp-content/uploads/2017/07/TarihiEdirneTrenGar%C4%B1.jpg")] opacity-15'}`}></div>
          <div className={`absolute inset-0 bg-gradient-to-b ${theme === 'dark' ? 'from-[#08080a]/10 via-[#08080a]/60 to-[#08080a]' : 'from-[#faf6ee]/10 via-[#faf6ee]/60 to-[#faf6ee]'}`}></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
          {guide && (
            <div className="mb-8 bg-white/5 border border-white/10 dark:bg-black/30 px-5 py-3 rounded-2xl max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="text-[9px] font-bold tracking-widest text-[#c39b56] uppercase block mb-1">YOLCULUK REHBERİNİZ</span>
              <div className="flex gap-3 items-center">
                <span className="text-2xl">{guide.avatar}</span>
                <div className="text-left">
                  <h4 className="font-bold text-xs text-current">{guide.name}</h4>
                  <p className="text-[10px] text-zinc-400 leading-tight">{guide.desc}</p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-6 max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.4em] text-[#c39b56] block font-mono animate-pulse">Sarkaç Zaman Atlası</span>
            <h1 className="font-playfair text-4xl md:text-6xl italic leading-tight drop-shadow-sm animate-in slide-in-from-bottom-8 duration-1000">
              {t.hero.title}
            </h1>
            <p className="text-lg md:text-xl font-light opacity-80 leading-relaxed italic animate-in slide-in-from-bottom-8 duration-1000 delay-150 text-current">
              {t.hero.sub}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            <button
              type="button"
              onClick={enterMap}
              className={`group relative px-10 py-5 text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-3 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}
            >
              {t.hero.cta} <MapIcon size={16} className="group-hover:rotate-12 transition-transform" />
            </button>
            <button
              type="button"
              onClick={enterExhibitionRoom}
              className={`group relative px-10 py-5 text-current rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-3 border ${theme === 'dark' ? 'border-[#c39b56] hover:bg-[#c39b56]/20' : 'border-[#8b1515] hover:bg-[#8b1515]/10'}`}
            >
              {t.hero.exhibitionCta} <Compass size={16} className="group-hover:spin" />
            </button>
          </div>

          <div className={`animate-bounce mt-16 opacity-70 flex flex-col items-center gap-2 ${theme === 'dark' ? 'text-[#a01c1c]' : 'text-[#8b1515]'}`}>
            <span className="text-[10px] tracking-[0.4em] font-bold uppercase">HİKÂYEYİ KEŞFET</span>
            <ChevronDown size={24} />
          </div>
        </div>
      </header>

      {/* Dijital Sergi Odası Portal Gate */}
      <section className="py-16 px-6 md:px-12 max-w-[1200px] mx-auto border-t border-current/10 relative z-10">
        <div className={`rounded-[40px] p-8 md:p-16 border relative overflow-hidden transition-all duration-1000 ${theme === 'dark' ? 'bg-[#0b0c10] border-white/5 shadow-2xl shadow-black' : 'bg-white border-[#911e1e]/10'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-current/5 to-transparent pointer-events-none opacity-40"></div>

          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className={`text-xs font-bold tracking-[0.4em] uppercase mb-4 block ${theme === 'dark' ? 'text-[#c39b56]' : 'text-[#8b1515]'}`}>
                {t.hero.exhibitionSub}
              </span>
              <h2 className="font-playfair text-4xl md:text-6xl mb-6 italic leading-tight">{t.hero.exhibitionTitle}</h2>
              <p className="text-lg font-light opacity-80 leading-relaxed mb-10">
                Sıradan görsellerin ötesine geçin. Işık hüzmelerinin arasından süzülen toz parçacıkları, dönemin canlı fısıltıları ve 3D vitrinlerle bezenmiş benzersiz bir dijital müze kurgusu seni bekliyor.
              </p>
              <button
                type="button"
                onClick={enterExhibitionRoom}
                className={`group relative px-10 py-5 text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl inline-block ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}
              >
                <span className="relative z-10 font-bold tracking-[0.3em] text-xs flex items-center gap-3">
                  {t.hero.exhibitionCta} <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </div>
            <div className="lg:col-span-5 relative h-80 flex items-center justify-center bg-black/40 dark:bg-black/80 rounded-3xl overflow-hidden shadow-inner border border-current/10">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08759dfc1fd?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-20 blur-sm"></div>
              <div className="relative z-10 text-center space-y-4">
                <div className="w-16 h-16 bg-[#c39b56]/20 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse border border-[#c39b56]/40">
                  <Compass className="text-[#c39b56]" size={32} />
                </div>
                <span className="text-[10px] tracking-[0.3em] uppercase block font-bold text-[#c39b56]">Sanat Havzası Sentezleyici</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Episodic Journey */}
      <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="font-playfair text-4xl md:text-6xl italic mb-4">Hafızanın Katmanları</h2>
          <p className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">Sarkaç Zaman Boyunca Sallanıyor</p>
        </div>

        <div className="space-y-32">
          {episodes.map((e) => (
            <article key={e.ep} className="grid lg:grid-cols-12 gap-12 items-center border-b border-current/10 pb-20">
              <div className={`lg:col-span-5 relative group cursor-pointer overflow-hidden rounded-[32px] shadow-2xl ${e.reverse ? 'order-2 lg:order-1' : 'lg:order-2'}`}>
                <img src={e.img} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" alt={e.alt} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <span className="text-xs text-white/80 flex items-center gap-2"><Radio size={14} className="text-[#c39b56]" /> {e.sfx}</span>
                </div>
              </div>
              <div className={`lg:col-span-7 space-y-6 ${e.reverse ? 'order-1 lg:order-2' : 'lg:order-1'}`}>
                <span className="text-xs font-bold font-mono tracking-widest text-[#c39b56] uppercase">{e.tag}</span>
                <h3 className="font-playfair text-4xl md:text-5xl italic leading-tight">{e.title}</h3>
                <p className="text-lg font-light leading-relaxed opacity-90 italic">{e.text}</p>

                <div className="p-4 bg-current/5 rounded-2xl border-l-4 border-[#8b1515] dark:border-[#a01c1c] text-xs leading-relaxed italic">
                  <span className="font-bold block mb-1">💬 {guide.name} Yorumu:</span>
                  "{guide.comments[e.ep]}"
                </div>

                <button
                  type="button"
                  onClick={() => openStoryFromHero(e.story)}
                  className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#c39b56] hover:text-white transition-colors"
                >
                  BÖLÜM DETAYLARINI İNCELE <ChevronRight size={16} />
                </button>
              </div>
            </article>
          ))}

          {/* Bölüm 6 — Sarkaç Hâlâ Hareket Ediyor */}
          <article className="text-center py-16 max-w-3xl mx-auto space-y-8">
            <span className="text-xs font-bold font-mono tracking-widest text-[#c39b56] uppercase">⏳ Bölüm 6 — Sarkaç Hâlâ Hareket Ediyor</span>
            <h3 className="font-playfair text-5xl md:text-6xl italic leading-tight">Geleceğin Parçası</h3>
            <p className="text-xl font-light leading-relaxed opacity-95 italic text-current">
              “Sarkaç durmaz; her salınımda geçmişi bugüne, bugünü yarına bağlar.” Bu yerleşke artık yalnızca bir hafıza değil, sanatın, bilimin ve doğanın birlikte nefes aldığı yaşayan bir havzadır. Sıradaki hikâyeyi sen yazacaksın.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={enterMap}
                className={`px-8 py-4 text-white rounded-full text-xs font-bold tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl flex items-center gap-3 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}
              >
                {t.hero.cta} <MapIcon size={16} />
              </button>
              <button
                type="button"
                onClick={enterExhibitionRoom}
                className={`px-8 py-4 rounded-full text-xs font-bold tracking-widest transition-all hover:scale-105 active:scale-95 border ${theme === 'dark' ? 'border-[#c39b56] hover:bg-[#c39b56]/20' : 'border-[#8b1515] hover:bg-[#8b1515]/10'}`}
              >
                {t.hero.exhibitionCta}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Zaman Çizelgesi */}
      <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto relative z-10 border-t border-current/10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl italic mb-4">Raylarda Zaman Çizgisi</h2>
          <p className="text-xs font-bold tracking-[0.3em] uppercase opacity-60">1890'dan Günümüze Karaağaç</p>
        </div>
        <div className="grid md:grid-cols-5 gap-6">
          {TIMELINE.map((item, i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden shadow-xl border border-current/10 hover:scale-[1.03] transition-transform duration-500">
              <div className="h-48 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className={`p-5 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-white'}`}>
                <span className="text-2xl font-playfair font-bold text-[#c39b56] block mb-1">{item.year}</span>
                <h4 className="font-bold text-sm mb-2">{item.title}</h4>
                <p className="text-[11px] opacity-70 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Doğa Keşfi + Topluluk Anıları */}
      <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto relative z-10 border-t border-current/10 grid lg:grid-cols-2 gap-12">
        {/* Doğa Keşfi */}
        <div className={`rounded-[32px] p-8 border ${theme === 'dark' ? 'bg-[#0b0c10] border-white/5' : 'bg-white border-[#911e1e]/10'}`}>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#c39b56] block mb-3">Trakya Doğa Müfettişi</span>
          <h3 className="font-playfair text-3xl italic mb-6">Bugünün Keşfi</h3>
          <div className="p-6 bg-current/5 rounded-2xl mb-6 min-h-[140px]">
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#8b1515] dark:text-[#a01c1c]">{currentDiscovery.category}</span>
            <h4 className="font-playfair text-2xl italic my-2">{currentDiscovery.name}</h4>
            <p className="text-sm opacity-80 leading-relaxed">{currentDiscovery.desc}</p>
          </div>
          <button
            type="button"
            onClick={handleRandomizeDiscovery}
            className={`w-full py-4 rounded-full text-xs font-bold tracking-widest text-white transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}
          >
            <Sparkles size={16} /> YENİ FOSİL / KRİSTAL KEŞFET
          </button>
        </div>

        {/* Topluluk Anıları */}
        <div className={`rounded-[32px] p-8 border ${theme === 'dark' ? 'bg-[#0b0c10] border-white/5' : 'bg-white border-[#911e1e]/10'}`}>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#c39b56] block mb-3">Yerleşke Hafıza Arşivi</span>
          <h3 className="font-playfair text-3xl italic mb-6">Senin Anın da Burada Yaşasın</h3>

          <form onSubmit={handleAddMemory} className="space-y-3 mb-6">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Adın"
                value={newMemory.name}
                onChange={(e) => setNewMemory({ ...newMemory, name: e.target.value })}
                className="flex-1 px-4 py-3 rounded-xl bg-current/5 border border-current/10 text-sm outline-none focus:border-[#c39b56] transition-colors"
              />
              <input
                type="text"
                placeholder="Yıl"
                value={newMemory.year}
                onChange={(e) => setNewMemory({ ...newMemory, year: e.target.value })}
                className="w-24 px-4 py-3 rounded-xl bg-current/5 border border-current/10 text-sm outline-none focus:border-[#c39b56] transition-colors"
              />
            </div>
            <textarea
              placeholder="Karaağaç ile ilgili bir anını paylaş..."
              value={newMemory.text}
              onChange={(e) => setNewMemory({ ...newMemory, text: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-current/5 border border-current/10 text-sm outline-none focus:border-[#c39b56] transition-colors resize-none"
            />
            <button
              type="submit"
              className={`w-full py-3 rounded-full text-xs font-bold tracking-widest text-white transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}
            >
              <Send size={14} /> ANIYI ARŞİVE EKLE
            </button>
          </form>

          <div className="space-y-4 max-h-72 overflow-y-auto hide-scrollbar">
            {memories.map((m) => (
              <div key={m.id} className="p-4 bg-current/5 rounded-2xl border-l-4 border-[#c39b56]">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-xs">{m.name}</span>
                  <span className="text-[10px] opacity-50 font-mono">{m.year}</span>
                </div>
                <p className="text-xs opacity-80 leading-relaxed italic mb-2">"{m.text}"</p>
                <span className="text-[10px] text-[#c39b56] flex items-center gap-1"><Heart size={11} /> {m.likes}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 text-center border-t border-current/10 relative z-10">
        <h3 className={`font-playfair text-3xl font-bold tracking-tighter mb-3 ${theme === 'dark' ? 'text-[#a01c1c]' : 'text-[#8b1515]'}`}>SARKAÇ.</h3>
        <p className="text-xs opacity-60 max-w-md mx-auto leading-relaxed">
          Edirne Karaağaç Yerleşkesi Dijital Hafıza Atlası — tarih, diplomasi, sanat ve doğanın kesiştiği yaşayan kültür havzası.
        </p>
        <p className="text-[10px] opacity-40 mt-6 tracking-widest uppercase">© 2026 Sarkaç Zaman Atlası</p>
      </footer>
    </main>
  );
}
