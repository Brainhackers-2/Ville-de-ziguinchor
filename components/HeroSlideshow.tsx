
import React, { useState, useEffect, useMemo } from 'react';
import { useSiteImages } from '../context/ImageContext';
import SafeImage from './SafeImage';

interface HeroSlideshowProps {
  overlayClassName?: string;
  showCTA?: boolean;
}

const HeroSlideshow: React.FC<HeroSlideshowProps> = ({ 
  overlayClassName = "bg-black/30"
}) => {
  const { siteImages } = useSiteImages();
  const [activeIndex, setActiveIndex] = useState(0);

  const heroImages = useMemo(() => 
    siteImages.filter(img => img.category === 'hero'), 
    [siteImages]
  );

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 8000); // Rythme apaisant
    return () => clearInterval(interval);
  }, [heroImages]);

  if (heroImages.length === 0) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-gray-900">
      {heroImages.map((img, index) => (
        <div
          key={img.id}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <SafeImage
            src={img.url}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover animate-slow-zoom"
            style={{ 
              animationDuration: '30s',
              willChange: 'transform, opacity',
              imageRendering: 'auto' // Priorise la qualité
            }}
          />
        </div>
      ))}
      
      {/* Superposition - Nettoyée pour laisser passer la lumière des images */}
      <div className={`absolute inset-0 z-20 transition-all duration-1000 ${overlayClassName}`}></div>
    </div>
  );
};

export default HeroSlideshow;
