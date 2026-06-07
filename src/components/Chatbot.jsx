import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

const INITIAL_MESSAGES = [
  {
    sender: 'bot',
    text: 'Merhaba! Ben Sarkaç Kültür Rehberiyim. Edirne Karaağaç yerleşkesi, Lozan Anıtı, tarihi istasyon binası veya İlhan Koman eserleri hakkında merak ettiğiniz her şeyi bana sorabilirsiniz.',
  },
];

/**
 * Sarkaç AI Kültür Rehberi — anahtar kelime tabanlı sohbet paneli.
 * Açma/kapama butonu ve mesajlaşma durumunu kendi içinde yönetir.
 */
export default function Chatbot() {
  const { theme } = useApp();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState(INITIAL_MESSAGES);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages((prev) => [...prev, userMsg]);
    const input = chatInput.toLowerCase();
    setChatInput('');

    let reply =
      'Bu konuda arşivlerimde arama yapıyorum. Sarkaç AI olarak sana Karaağaç yerleşkesinin köklü geçmişini anlatmaktan mutluluk duyarım. Lozan, İlhan Koman veya Tren Garı kelimelerini içeren sorular sormayı deneyebilirsin.';

    if (input.includes('lozan') || input.includes('antlaşma') || input.includes('anıt')) {
      reply = "Lozan Anıtı, bağımsızlık ve diplomasimizin en değerli kalesidir. Cumhuriyetimizin sınır çizgilerini ve Karaağaç'ın Türkiye Cumhuriyeti'ne iadesini simgeler. Üç büyük sütun Anadolu, Trakya ve Karaağaç'ı simgeler.";
    } else if (input.includes('koman') || input.includes('ilhan') || input.includes('sanat') || input.includes('heykel')) {
      reply = 'İlhan Koman (1921 - 1986), Edirne doğumlu heykeltıraşımızdır. Bilim ve sanatı, matematiksel kinetik formlarla birleştirmiştir. Akdeniz Heykeli onun en meşhur eseridir. Yerleşkedeki müzede replikalarını inceleyebilirsiniz.';
    } else if (input.includes('gar') || input.includes('tren') || input.includes('istasyon') || input.includes('kemaleddin')) {
      reply = "Tarihi Gar Binası, Neo-Klasik akımın öncüsü Mimar Kemaleddin tarafından 1914 yılında tamamlanmıştır. Şark Ekspresi'nin en önemli duraklarından biri olup, şu an Trakya Üniversitesi Güzel Sanatlar Fakültesi ve Yönetim Rektörlüğü olarak tarihe can katmaktadır.";
    } else if (input.includes('doğa') || input.includes('müze') || input.includes('fosil')) {
      reply = 'Doğa Tarihi Müzesi, yerleşkedeki eski demiryolu lojmanlarında kurulmuştur. Trakya havzasında keşfedilen milyon yıllık canlı fosilleri ve jeolojik kuvars kristalleri burada sergilenmektedir.';
    }

    setTimeout(() => {
      setChatMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <>
      {/* Açma/kapama butonu */}
      <div className="fixed bottom-10 left-10 z-[400]">
        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className="p-5 bg-zinc-800 dark:bg-zinc-900 border border-white/10 text-[#c39b56] rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        >
          <MessageSquare size={24} />
        </button>
      </div>

      {/* Sohbet paneli */}
      {chatOpen && (
        <div className={`fixed bottom-28 left-10 z-[600] w-[90vw] max-w-sm h-[480px] rounded-[28px] border shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300 ${theme === 'dark' ? 'bg-[#0b0c10] border-white/10' : 'bg-white border-[#911e1e]/10'}`}>
          {/* Başlık */}
          <div className={`p-5 flex items-center justify-between border-b border-current/10 ${theme === 'dark' ? 'bg-zinc-900' : 'bg-[#8b1515] text-white'}`}>
            <div className="flex items-center gap-3">
              <span className="text-xl">🤖</span>
              <div>
                <h4 className="font-bold text-sm">Sarkaç Kültür Rehberi</h4>
                <span className="text-[10px] opacity-70 tracking-widest uppercase">Çevrimiçi AI</span>
              </div>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} className="p-1.5 rounded-full hover:bg-current/10 transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Mesajlar */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
            {chatMessages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? theme === 'dark' ? 'bg-[#a01c1c] text-white rounded-br-sm' : 'bg-[#8b1515] text-white rounded-br-sm'
                      : 'bg-current/5 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Giriş */}
          <form onSubmit={handleSendChat} className="p-3 border-t border-current/10 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Bir soru sor..."
              className="flex-1 px-4 py-3 rounded-full bg-current/5 border border-current/10 text-sm outline-none focus:border-[#c39b56] transition-colors"
            />
            <button type="submit" className={`p-3 rounded-full text-white transition-transform hover:scale-105 ${theme === 'dark' ? 'bg-[#a01c1c]' : 'bg-[#8b1515]'}`}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
