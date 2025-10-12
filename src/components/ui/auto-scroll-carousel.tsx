import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AutoScrollCarouselProps {
  images: string[];
  autoScrollInterval?: number;
  className?: string;
  alt?: string;
}

export const AutoScrollCarousel = ({ 
  images, 
  autoScrollInterval = 4000, 
  className = "",
  alt = "Room image"
}: AutoScrollCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [images.length, autoScrollInterval, isPaused]);

  if (!images || images.length === 0) {
    return (
      <div className={`bg-muted flex items-center justify-center ${className}`}>
        <span className="text-muted-foreground">No images available</span>
      </div>
    );
  }

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${alt} ${currentIndex + 1}`}
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: imageLoaded ? 1 : 0.8, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ 
            duration: 0.6, 
            ease: [0.25, 0.1, 0.25, 1]
          }}
          onLoad={() => setImageLoaded(true)}
          onLoadStart={() => setImageLoaded(false)}
        />
      </AnimatePresence>

      {/* Image indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-2">
          {images.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                index === currentIndex 
                  ? "bg-white shadow-lg scale-110" 
                  : "bg-white/60 hover:bg-white/80"
              }`}
              onClick={() => setCurrentIndex(index)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>
      )}

      {/* Image counter - moved to left side */}
      {images.length > 1 && (
        <div className="absolute top-4 left-4 bg-black/40 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20 flex items-center gap-2">
          {isPaused && (
            <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
          )}
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
};