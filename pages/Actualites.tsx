
import React, { useState, useMemo } from 'react';
import { LATEST_NEWS, UPCOMING_EVENTS } from '../constants';
import { useSiteImages } from '../context/ImageContext';
import { useNotification } from '../components/NotificationSystem';
import { NewsItem, EventItem } from '../types';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';
import SafeImage from '../components/SafeImage';

const Actualites: React.FC = () => {
  const { getImage } = useSiteImages();
  const { addNotification } = useNotification();
  const [activeFilter, setActiveFilter] = useState<string>('Tous');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [emailSubscription, setEmailSubscription] = useState("");
  
  const categories = useMemo(() => ['Tous', ...new Set(LATEST_NEWS.map(n => n.category))], []);
  
  const filteredNews = useMemo(() => {
    if (activeFilter === 'Tous') return LATEST_NEWS;
    return LATEST_NEWS.filter(n => n.category === activeFilter);
  }, [activeFilter]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification("Abonnement validé", `L'adresse ${emailSubscription} a été ajoutée.`, "success");
    setEmailSubscription("");
  };

  return (
    <div className="bg-white dark:bg-surface-950 min-h-screen pb-20 overflow-x-hidden transition-colors duration-300">
      {/* Hero Header - Optimisé pour la clarté */}
      <section className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-zig-green">
        <HeroSlideshow overlayClassName="bg-black/40" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center animate-fade-in-up">
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white font-heading uppercase tracking-tighter italic">Ziguinchor <span className="text-zig-gold">Actu</span></h1>
        </div>
      </section>

      <ImageMarquee />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <div className="flex gap-2 md:gap-3 overflow-x-auto pb-4 mb-8 md:mb-12 no-scrollbar">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveFilter(cat)} 
                  className={`px-5 py-3 md:px-8 md:py-4 rounded-xl md:rounded-[1.5rem] text-[9px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] transition-all border-2 whitespace-nowrap ${
                    activeFilter === cat 
                      ? 'bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 border-zig-green dark:border-zig-gold shadow-lg font-black' 
                      : 'bg-white dark:bg-surface-900 text-gray-400 dark:text-gray-500 border-gray-50 dark:border-surface-800 hover:border-zig-green/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 transition-all">
              {filteredNews.map((news) => (
                <div key={news.id} onClick={() => setSelectedArticle(news)} className="group cursor-pointer animate-fade-in-up">
                  <div className="relative h-80 rounded-[3rem] overflow-hidden mb-6 shadow-xl border-b-8 border-transparent group-hover:border-zig-green dark:group-hover:border-zig-gold transition-all">
                    <SafeImage 
                      src={getImage(`news_${news.id}`) || news.imageUrl} 
                      alt={news.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute top-6 left-6">
                        <span className="px-4 py-1.5 bg-zig-green/90 dark:bg-zig-gold/90 backdrop-blur-sm text-white dark:text-surface-950 text-[9px] font-black uppercase tracking-widest rounded-lg shadow-lg transition-colors">
                            {news.category}
                        </span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic group-hover:text-zig-green dark:group-hover:text-zig-gold transition-colors leading-tight">{news.title}</h4>
                  <div className="mt-3 flex items-center gap-2 transition-colors">
                    <i className="far fa-calendar-alt text-zig-gold text-xs"></i>
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{news.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agenda Interactif */}
          <div className="lg:col-span-1 transition-all">
             <div className="sticky top-28 space-y-16">
                <div className="bg-gray-900 dark:bg-surface-900 rounded-[3rem] p-10 text-white shadow-2xl border-b-[12px] border-zig-gold transition-colors">
                   <h3 className="text-2xl font-black mb-10 font-heading border-l-8 border-zig-gold pl-6 uppercase tracking-tighter italic transition-all">L'Agenda <span className="text-zig-gold">Interactif</span></h3>
                   <div className="space-y-8">
                     {UPCOMING_EVENTS.map(event => (
                       <button 
                         key={event.id} 
                         onClick={() => setSelectedEvent(event)}
                         className="w-full text-left flex items-start gap-6 group hover:bg-white/5 p-4 rounded-3xl transition-all border border-transparent hover:border-white/10"
                       >
                         <div className="min-w-[70px] h-[70px] bg-white dark:bg-surface-800 text-gray-900 dark:text-white rounded-2xl flex flex-col items-center justify-center shadow-lg group-hover:bg-zig-gold dark:group-hover:text-surface-950 transition-colors">
                           <span className="text-2xl font-black">{event.date.split(' ')[0]}</span>
                           <span className="text-[9px] font-black uppercase">{event.date.split(' ')[1]}</span>
                         </div>
                         <div>
                            <h4 className="font-black text-sm uppercase leading-tight group-hover:text-zig-gold transition-colors mb-2">{event.title}</h4>
                            <span className="text-[10px] text-zig-gold font-black uppercase tracking-widest flex items-center gap-2"><i className="fas fa-plus-circle"></i> Voir Détails</span>
                         </div>
                       </button>
                     ))}
                   </div>
                </div>

                <div className="bg-zig-gold rounded-[3rem] p-10 text-gray-900 shadow-2xl transition-all">
                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter italic">Restez <span className="underline">informés</span></h3>
                    <form onSubmit={handleSubscribe} className="space-y-4">
                        <input type="email" required placeholder="votre@email.com" value={emailSubscription} onChange={(e) => setEmailSubscription(e.target.value)} className="w-full px-6 py-4 rounded-2xl bg-white/50 border-2 border-transparent focus:border-zig-green outline-none font-bold text-gray-900" />
                        <button type="submit" className="w-full py-4 bg-zig-green text-white rounded-2xl font-black text-[10px] uppercase shadow-xl hover:bg-green-800 transition-all font-black">S'abonner</button>
                    </form>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 transition-all" onClick={() => setSelectedArticle(null)}>
          <div className="bg-white dark:bg-surface-900 max-w-4xl w-full rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 transition-colors" onClick={e => e.stopPropagation()}>
            <div className="h-96 relative">
                <SafeImage 
                  src={getImage(`news_${selectedArticle.id}`) || selectedArticle.imageUrl} 
                  alt={selectedArticle.title}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover" 
                />
                <button onClick={() => setSelectedArticle(null)} className="absolute top-6 right-6 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-zig-red transition-colors"><i className="fas fa-times"></i></button>
                <div className="absolute bottom-6 left-6">
                    <span className="px-6 py-2 bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 text-xs font-black uppercase tracking-widest rounded-full shadow-2xl transition-colors">
                        {selectedArticle.category}
                    </span>
                </div>
            </div>
            <div className="p-12 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                    <i className="far fa-calendar-alt text-zig-gold text-lg"></i>
                    <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.4em]">{selectedArticle.date}</span>
                </div>
                <h2 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic mb-8 leading-tight">{selectedArticle.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-xl italic font-medium leading-relaxed transition-colors">"{selectedArticle.excerpt}"</p>
                <div className="mt-10 pt-10 border-t border-gray-100 dark:border-surface-800 transition-colors">
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium transition-colors">
                        L'administration municipale continue d'œuvrer pour le bien-être des citoyens à travers des initiatives structurantes. Cet article s'inscrit dans notre volonté de transparence et d'information continue.
                    </p>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Actualites;
