
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  containerClassName?: string;
}

const DEFAULT_FALLBACK = "https://images.unsplash.com/photo-1596464716127-f9a86b5b3b4f?auto=format&fit=crop&w=800&q=60";

const SafeImage: React.FC<SafeImageProps> = ({ 
  src, 
  alt, 
  fallbackSrc = DEFAULT_FALLBACK, 
  className, 
  containerClassName = "",
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(!src ? fallbackSrc : src);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(!src);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    } else {
      // If even the fallback fails, we should still mark it as "loaded" so it's visible (even if broken)
      setIsLoaded(true);
    }
  };

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <AnimatePresence mode="wait">
        {!isLoaded && !hasError && (
          <motion.div 
            key="shimmer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-200 animate-pulse"
          />
        )}
      </AnimatePresence>
      
      <motion.img
        key={imgSrc}
        src={imgSrc}
        alt={alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: (isLoaded || hasError) ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        loading={props.loading || "lazy"}
        referrerPolicy="no-referrer"
        className={className}
        {...props}
      />
    </div>
  );
};

export default SafeImage;
