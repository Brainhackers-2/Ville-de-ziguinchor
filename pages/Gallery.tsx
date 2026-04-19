
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSiteImages } from '../context/ImageContext';
import { SiteImage } from '../types';
import ImageMarquee from '../components/ImageMarquee';
import SafeImage from '../components/SafeImage';

const Gallery: React.FC = () => {
  const { siteImages } = useSiteImages();
  const [filter, setFilter] = useState<SiteImage['category'] | 'all'>('all');
  const [selectedImage, setSelectedImage] = useState<SiteImage | null>(null);
  const [minimizedVideo, setMinimizedVideo] = useState<SiteImage | null>(null);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  const heroImages = useMemo(() => siteImages.filter(img => img.category === 'hero'), [siteImages]);
  const filteredImages = useMemo(() => 
    filter === 'all' ? siteImages : siteImages.filter(img => img.category === filter)
  , [filter, siteImages]);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
        setActiveHeroIndex(prev => (prev + 1) % heroImages.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [heroImages]);

  const handleMinimize = () => {
    if (selectedImage && selectedImage.type === 'video') {
      setMinimizedVideo(selectedImage);
      setSelectedImage(null);
    }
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
    <div className="bg-white dark:bg-surface-950 min-h-screen pb-20 overflow-x-hidden transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[65vh] md:h-[80vh] w-full overflow-hidden bg-black">
        {heroImages.map((img, idx) => (
          <div key={img.id} className={`absolute inset-0 transition-opacity duration-[2000ms] ${idx === activeHeroIndex ? 'opacity-100' : 'opacity-0'}`}>
            <SafeImage 
              src={img.url} 
              alt={img.label} 
              containerClassName="w-full h-full"
              className={`w-full h-full object-cover transition-transform duration-[15s] ${idx === activeHeroIndex ? 'scale-110' : 'scale-100'}`} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40"></div>
          </div>
        ))}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <h1 className="text-5xl md:text-8xl font-black text-white font-heading uppercase italic tracking-tighter transition-colors">Ziguinchor en <span className="text-zig-gold">Images</span></h1>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <ImageMarquee />

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-wrap gap-2 justify-center transition-all">
        {(['all', 'hero', 'video', 'profile', 'news', 'content'] as const).map(cat => (
          <button 
            key={cat} 
            onClick={() => setFilter(cat)}
            className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === cat ? 'bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 shadow-xl' : 'bg-gray-100 dark:bg-surface-900 text-gray-400 dark:text-gray-500 hover:bg-gray-200 dark:hover:bg-surface-800'}`}
          >
            {cat === 'all' ? 'TOUT' : cat === 'profile' ? 'EQUIPE' : cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 transition-all">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredImages.map((img) => (
            <div key={img.id} onClick={() => setSelectedImage(img)} className="group cursor-pointer">
              <div className="relative h-72 rounded-[2rem] overflow-hidden shadow-xl border-b-[8px] border-transparent hover:border-zig-green dark:hover:border-zig-gold transition-all transform hover:-translate-y-2">
                <SafeImage 
                  src={img.url} 
                  alt={img.label} 
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover" 
                />
                {img.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 shadow-2xl">
                            <i className="fas fa-play text-xl"></i>
                        </div>
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-[10px] font-black uppercase tracking-widest">{img.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Player Flottant (Picture-in-Picture) */}
      {minimizedVideo && (
        <div className="fixed bottom-6 right-6 z-[200] w-72 md:w-96 aspect-video bg-black rounded-3xl shadow-2xl border-4 border-zig-gold overflow-hidden animate-fade-in-up group/mini">
          <div className="absolute top-2 right-2 z-20 opacity-0 group-hover/mini:opacity-100 transition-opacity">
            <button onClick={() => setMinimizedVideo(null)} className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg"><i className="fas fa-times"></i></button>
          </div>
          {(() => {
            const embedUrl = getEmbedUrl(minimizedVideo.videoUrl || '');
            return embedUrl ? (
              <iframe 
                src={embedUrl} 
                className="w-full h-full relative z-10"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-black text-white relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest italic">Vidéo non disponible</p>
              </div>
            );
          })()}
          <div onClick={() => { setSelectedImage(minimizedVideo); setMinimizedVideo(null); }} className="absolute inset-0 z-10 cursor-pointer"></div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-8 right-8 text-white/40 hover:text-white text-4xl"><i className="fas fa-times"></i></button>
          <div className="max-w-5xl w-full h-full flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            {selectedImage.type === 'video' ? (
              <div className="w-full aspect-video">
                {(() => {
                  const embedUrl = getEmbedUrl(selectedImage.videoUrl || '');
                  return embedUrl ? (
                    <iframe 
                        src={embedUrl} 
                        className="w-full h-full rounded-3xl shadow-2xl border-4 border-white/10" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-black text-white rounded-3xl shadow-2xl border-4 border-white/10">
                      <p className="text-xl font-black uppercase tracking-tighter italic">Vidéo non disponible</p>
                    </div>
                  );
                })()}
                <div className="mt-6 flex justify-center">
                    <button onClick={handleMinimize} className="px-8 py-3 bg-white/10 text-white rounded-full hover:bg-zig-gold hover:text-zig-green transition-all text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
                        <i className="fas fa-compress-alt mr-2"></i> Mode Miniature
                    </button>
                </div>
              </div>
            ) : (
              <SafeImage 
                src={selectedImage.url} 
                alt={selectedImage.label} 
                containerClassName="max-w-full max-h-[80%] flex items-center justify-center"
                className="max-w-full max-h-[80%] object-contain rounded-3xl shadow-2xl" 
              />
            )}
            <h2 className="mt-8 text-2xl font-black text-white uppercase italic tracking-tighter">{selectedImage.label}</h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
