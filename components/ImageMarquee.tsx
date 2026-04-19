
import React, { useMemo } from 'react';
import { useSiteImages } from '../context/ImageContext';
import { useNavigate } from 'react-router-dom';
import SafeImage from './SafeImage';

const ImageMarquee: React.FC = () => {
  const { siteImages } = useSiteImages();
  const navigate = useNavigate();

  // On sélectionne une série d'images représentatives (12 images)
  const marqueeImages = useMemo(() => siteImages.slice(0, 12), [siteImages]);

  return (
    <div className="relative z-30 mt-8 mx-2 md:mx-10 overflow-hidden print:hidden">
      <div className="bg-zig-green py-6 md:py-8 shadow-2xl rounded-[2.5rem] border-b-[4px] border-zig-gold overflow-hidden group">
        <div className="flex overflow-hidden fade-edges relative">
          <div className="flex flex-nowrap animate-marquee-smooth whitespace-nowrap group-hover:pause-animation will-change-transform">
            {[...marqueeImages, ...marqueeImages, ...marqueeImages].map((img, idx) => (
              <div 
                key={`${img.id}-${idx}`} 
                className="flex-shrink-0 px-2 md:px-4 cursor-pointer"
                onClick={() => navigate('/galerie')}
              >
                <div className="w-40 h-24 md:w-56 md:h-32 rounded-2xl overflow-hidden border-2 border-white/10 transition-all duration-700 transform hover:scale-105 hover:border-zig-gold shadow-lg">
                  <SafeImage 
                    src={img.url} 
                    alt={img.label} 
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-4">
            <p className="text-white/40 text-[8px] font-black uppercase tracking-[0.4em]">Défilement continu • Actualités visuelles de la commune</p>
        </div>
      </div>
      
      <style>{`
        @keyframes marqueeSmooth {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee-smooth {
          display: flex;
          width: max-content;
          animation: marqueeSmooth 60s linear infinite;
        }
        .group-hover\:pause-animation:hover .animate-marquee-smooth {
          animation-play-state: paused;
        }
        .fade-edges {
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </div>
  );
};

export default ImageMarquee;
