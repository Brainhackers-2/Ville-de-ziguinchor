
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LATEST_NEWS, UPCOMING_EVENTS, PARTNERS } from '../constants';
import { useNotification } from '../components/NotificationSystem';
import { useSiteImages } from '../context/ImageContext';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';

import SafeImage from '../components/SafeImage';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1540914124281-342729c4aa1f?auto=format&fit=crop&w=1920&q=80";

const Home: React.FC = () => {
  const { isSubscribed, subscribe, unsubscribe } = useNotification();
  const { getImage, siteImages } = useSiteImages();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const homeNews = LATEST_NEWS.slice(0, 3);
  const videoShowcase = siteImages.filter(img => img.type === 'video').slice(0, 4);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = FALLBACK_IMAGE;
      e.currentTarget.onerror = null;
  };

  const getEmbedUrl = (url: string | null) => {
    if (!url) return null;
    let videoId = "";
    try {
        if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
        } else if (url.includes('youtube.com/watch')) {
            videoId = new URLSearchParams(new URL(url).search).get('v') || "";
        } else if (url.includes('youtube.com/embed/')) {
            videoId = url.split('youtube.com/embed/')[1].split(/[?#]/)[0];
        }
    } catch (e) {
        console.error("Format d'URL vidéo invalide", url);
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1` : url;
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-zig-green overflow-hidden min-h-[85vh] md:min-h-[70vh] flex items-center" aria-label="Introduction">
        <HeroSlideshow overlayClassName="bg-black/40" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center z-20">
          <div className="animate-fade-in-up">
              <span className="text-zig-gold font-black text-xs md:text-base uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block drop-shadow-lg">
                Sénégal • Portail Officiel
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-black text-white tracking-tighter font-heading uppercase italic drop-shadow-2xl mb-4 md:mb-6 leading-none">
                Mairie de <span className="text-zig-gold">Ziguinchor</span>
              </h1>
              <div className="h-1 md:h-1.5 w-20 md:w-32 bg-zig-gold mx-auto rounded-full mb-8 md:mb-10 shadow-lg"></div>
          </div>
          
          <div className="animate-fade-in-up delay-100 max-w-3xl">
            <p className="text-lg sm:text-xl md:text-3xl text-white drop-shadow-lg font-bold leading-tight mb-8 md:mb-12 px-4">
              Le cœur numérique de la Casamance au service de ses citoyens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center px-4">
              <Link to="/demarches" className="px-8 py-4 bg-white text-zig-green rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zig-gold hover:scale-105 transition-all shadow-xl text-center">
                <i className="fas fa-file-invoice mr-2"></i> Démarches en ligne
              </Link>
              <Link to="/commune" className="px-8 py-4 border-2 border-white/50 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-zig-green hover:scale-105 transition-all backdrop-blur-md text-center">
                <i className="fas fa-search mr-2"></i> Découvrir la ville
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 md:bottom-10 left-0 w-full z-10 text-center px-4">
            <span className="text-[10px] md:text-xs font-black uppercase text-white/50 tracking-[0.5em] md:tracking-[1em] drop-shadow-md block leading-relaxed">
                Solidarité • Développement • Avenir
            </span>
        </div>
      </section>

      <ImageMarquee />

      {/* Video Section */}
      <section className="py-20 md:py-32 bg-zig-green overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-white/0 via-zig-gold/30 to-white/0"></div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
            <div className="text-left">
              <span className="text-zig-gold font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Ziguinchor en Mouvement</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white font-heading uppercase tracking-tighter italic leading-tight">
                La Commune <br className="md:hidden" /> <span className="text-zig-gold">en Vidéo</span>
              </h2>
            </div>
            <Link to="/projets" className="w-full md:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-zig-gold hover:text-zig-green transition-all shadow-lg backdrop-blur-sm text-center">
              Découvrir nos projets
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="relative aspect-video bg-black rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/5 group">
                {!activeVideo ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <SafeImage 
                      src={videoShowcase[0]?.url} 
                      alt={videoShowcase[0]?.label}
                      containerClassName="absolute inset-0 w-full h-full"
                      className="w-full h-full object-cover opacity-60 grayscale-[20%] group-hover:scale-105 transition-transform duration-1000" 
                    />
                    <button 
                      onClick={() => setActiveVideo(videoShowcase[0]?.videoUrl || null)}
                      className="relative z-10 w-20 h-20 md:w-24 md:h-24 bg-zig-gold text-zig-green rounded-full flex items-center justify-center text-xl md:text-2xl shadow-2xl transform transition-transform group-hover:scale-110 active:scale-90"
                    >
                      <i className="fas fa-play ml-1"></i>
                    </button>
                    <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-left pr-6">
                      <h3 className="text-white font-black text-lg md:text-2xl uppercase tracking-tighter line-clamp-1">{videoShowcase[0]?.label}</h3>
                    </div>
                  </div>
                ) : (
                  (() => {
                    const embedUrl = getEmbedUrl(activeVideo);
                    return embedUrl ? (
                      <iframe 
                        src={embedUrl} 
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-black text-white">
                        <p className="text-xs font-bold uppercase tracking-widest italic">Vidéo non disponible</p>
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
            <div className="lg:col-span-4 space-y-4 md:space-y-6">
              {videoShowcase.map((vid) => (
                <button 
                  key={vid.id}
                  onClick={() => setActiveVideo(vid.videoUrl || null)}
                  className={`w-full flex items-center gap-4 md:gap-6 p-3 md:p-4 rounded-2xl md:rounded-3xl transition-all border-l-4 backdrop-blur-md ${activeVideo === vid.videoUrl ? 'bg-white/20 border-zig-gold shadow-xl' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                >
                  <div className="w-20 md:w-24 h-14 md:h-16 rounded-xl overflow-hidden shrink-0 relative shadow-lg">
                    <SafeImage 
                      src={vid.url} 
                      alt={vid.label}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <i className="fas fa-play text-white text-[10px]"></i>
                    </div>
                  </div>
                  <div className="text-left overflow-hidden">
                    <h4 className="text-white font-black text-[10px] md:text-[11px] uppercase tracking-tight leading-tight mb-1 truncate">{vid.label}</h4>
                    <span className="text-[9px] text-white/50 font-bold uppercase tracking-widest hover:text-zig-gold transition-colors">Visionner</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-surface-950 relative z-10 transition-colors" aria-label="Accès rapides">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white dark:bg-surface-900 p-8 md:p-10 rounded-[2rem] md:rounded-3xl shadow-xl border-b-8 border-zig-green text-center hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
                    <div className="text-zig-green text-4xl md:text-5xl mb-6 group-hover:scale-110 transition-transform"><i className="fas fa-file-signature"></i></div>
                    <h2 className="text-xl md:text-2xl font-black mb-4 font-heading group-hover:text-zig-green transition-colors uppercase tracking-tight dark:text-white">État Civil</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium">Actes de naissance, mariage, décès. Obtenez vos documents officiels en ligne.</p>
                    <Link to="/demarches" className="inline-block px-8 py-3 bg-gray-100 dark:bg-surface-800 text-zig-green dark:text-zig-gold rounded-xl font-bold text-[10px] uppercase tracking-widest group-hover:bg-zig-green group-hover:text-white transition-all">Le Guichet</Link>
                </div>
                <div className="bg-white dark:bg-surface-900 p-8 md:p-10 rounded-[2rem] md:rounded-3xl shadow-xl border-b-8 border-zig-gold text-center hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
                    <div className="text-zig-gold text-4xl md:text-5xl mb-6 group-hover:scale-110 transition-transform"><i className="fas fa-hard-hat"></i></div>
                    <h2 className="text-xl md:text-2xl font-black mb-4 font-heading group-hover:text-zig-gold transition-colors uppercase tracking-tight dark:text-white">Urbanisme</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium">Permis de construire et occupation domaniale. Bâtissons Ziguinchor ensemble.</p>
                    <Link to="/services" className="inline-block px-8 py-3 bg-gray-100 dark:bg-surface-800 text-zig-gold rounded-xl font-bold text-[10px] uppercase tracking-widest group-hover:bg-zig-gold group-hover:text-white transition-all">Consulter</Link>
                </div>
                <div className="bg-white dark:bg-surface-900 p-8 md:p-10 rounded-[2rem] md:rounded-3xl shadow-xl border-b-8 border-zig-red text-center hover:shadow-2xl transition-all transform hover:-translate-y-2 group">
                    <div className="text-zig-red text-4xl md:text-5xl mb-6 group-hover:scale-110 transition-transform"><i className="fas fa-bullhorn"></i></div>
                    <h2 className="text-xl md:text-2xl font-black mb-4 font-heading group-hover:text-zig-red transition-colors uppercase tracking-tight dark:text-white">Signalements</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium">Une voirie sombre ? Un incident ? Signalez tout problème directement aux services.</p>
                    <Link to="/contact" className="inline-block px-8 py-3 bg-gray-100 dark:bg-surface-800 text-zig-red rounded-xl font-bold text-[10px] uppercase tracking-widest group-hover:bg-zig-red group-hover:text-white transition-all">Alerter</Link>
                </div>
            </div>
        </div>
      </section>

      {/* News & Agenda */}
      <section className="py-20 md:py-32 bg-white dark:bg-surface-900 transition-colors" aria-label="Actualités récentes">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-10 md:mb-16 border-b-2 border-gray-100 dark:border-surface-800 pb-6 md:pb-8">
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter">Ziguinchor <span className="text-zig-green dark:text-zig-gold">Direct</span></h2>
                        <Link to="/actualites" className="text-zig-green dark:text-zig-gold font-black text-[10px] uppercase tracking-widest hover:text-green-800 transition-colors flex items-center gap-2">Tout voir <i className="fas fa-arrow-right"></i></Link>
                    </div>
                    <div className="space-y-8 md:space-y-12">
                        {homeNews.map((news, i) => (
                            <Link key={news.id} to="/actualites" className="flex flex-col md:flex-row gap-6 md:gap-10 group hover:bg-gray-50 dark:hover:bg-surface-800 p-4 md:p-6 rounded-3xl md:rounded-[2.5rem] transition-all duration-300">
                                <div className="w-full md:w-2/5 overflow-hidden rounded-[1.5rem] md:rounded-3xl shadow-xl bg-gray-100 dark:bg-surface-800 h-48 md:h-64 shrink-0">
                                    <SafeImage 
                                        src={getImage(`news_${i+1}`) || news.imageUrl} 
                                        alt={`Actu : ${news.title}`} 
                                        fallbackSrc={FALLBACK_IMAGE}
                                        containerClassName="w-full h-full"
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
                                    />
                                </div>
                                <div className="w-full md:w-3/5 flex flex-col justify-center">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="px-3 py-1 bg-zig-green/10 dark:bg-zig-gold/10 text-zig-green dark:text-zig-gold text-[9px] font-black uppercase tracking-widest rounded-lg">{news.category}</span>
                                        <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">{news.date}</span>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white mb-3 md:mb-4 group-hover:text-zig-green dark:group-hover:text-zig-gold transition-colors leading-tight tracking-tight line-clamp-2 md:line-clamp-none">{news.title}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 line-clamp-2 text-xs md:text-sm font-medium leading-relaxed">{news.excerpt}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="bg-zig-green p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl sticky top-28 text-white">
                        <h2 className="text-2xl md:text-3xl font-black mb-8 md:mb-10 font-heading border-l-8 border-zig-gold pl-4 md:pl-6 uppercase tracking-tighter">Agenda</h2>
                        <div className="space-y-8 md:space-y-10">
                            {UPCOMING_EVENTS.map(event => (
                                <div key={event.id} className="relative pl-8 border-l-2 border-white/10 pb-2 hover:border-zig-gold group transition-colors">
                                    <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-zig-green border-4 border-zig-gold group-hover:scale-125 transition-all"></div>
                                    <span className="text-[9px] font-black text-zig-gold uppercase tracking-widest block mb-1 md:mb-2">{event.date}</span>
                                    <h4 className="text-lg md:text-xl font-black leading-tight mb-2 uppercase tracking-tight group-hover:text-zig-gold transition-colors">{event.title}</h4>
                                    <p className="text-[10px] opacity-70 font-bold flex items-center gap-2"><i className="fas fa-map-marker-alt"></i> {event.location}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 md:mt-12">
                            <Link to="/actualites" className="w-full h-14 bg-white text-zig-green rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-zig-gold hover:text-zig-green transition-all flex items-center justify-center gap-3 shadow-lg">
                                Calendrier complet
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 md:py-32 bg-gray-50 dark:bg-surface-950 border-t border-gray-200 dark:border-surface-800 transition-colors" aria-label="Nos Partenaires">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-center mb-16 md:mb-24 px-4">
                <span className="text-zig-gold font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Coopération & Développement</span>
                <h2 className="text-2xl md:text-5xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter italic transition-colors">Nos <span className="text-zig-green dark:text-zig-gold uppercase">Partenaires</span></h2>
                <div className="h-1 w-16 md:w-20 bg-zig-gold mx-auto mt-6 rounded-full shadow-sm"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-10 items-center">
                {PARTNERS.map((partner) => (
                    <a 
                        key={partner.id} 
                        href={partner.websiteUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group relative w-36 h-24 md:w-56 md:h-32 bg-white dark:bg-surface-900 rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 dark:border-surface-800 flex items-center justify-center transition-all duration-500 hover:shadow-xl hover:-translate-y-1 hover:border-zig-green/20 dark:hover:border-zig-gold/30"
                        title={partner.name}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-zig-light/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                        <SafeImage 
                            src={partner.logoUrl} 
                            alt={partner.name} 
                            containerClassName="relative z-10 max-h-full max-w-full flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700"
                            className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute -bottom-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <span className="text-[8px] font-black text-zig-green dark:text-zig-gold uppercase tracking-widest bg-white dark:bg-surface-800 px-3 py-1 rounded-full shadow-sm border border-gray-100 dark:border-surface-700 transition-colors">
                                {partner.name}
                            </span>
                        </div>
                    </a>
                ))}
            </div>
            
            <div className="mt-20 md:mt-32 text-center max-w-4xl mx-auto px-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zig-gold/10 text-zig-gold mb-8">
                    <i className="fas fa-handshake text-2xl"></i>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm md:text-lg font-medium italic leading-relaxed transition-colors">
                   "Le développement de Ziguinchor s'appuie sur une collaboration étroite avec des institutions nationales et internationales, garantissant des projets structurants pour nos populations."
                </p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
