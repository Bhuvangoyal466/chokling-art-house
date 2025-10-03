import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  images: { src: string; alt: string; isVideo?: boolean }[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) => {
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    // Add touch event listeners for better mobile support
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartX.current || !touchStartY.current) return;

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      
      const deltaX = touchStartX.current - touchEndX;
      const deltaY = touchStartY.current - touchEndY;
      
      // Only handle horizontal swipes (ignore vertical scrolling)
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        e.preventDefault();
        if (deltaX > 0) {
          onNext(); // Swipe left = next image
        } else {
          onPrev(); // Swipe right = previous image
        }
      }
      
      touchStartX.current = 0;
      touchStartY.current = 0;
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("touchstart", handleTouchStart, { passive: false });
    document.addEventListener("touchend", handleTouchEnd, { passive: false });
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
      document.body.style.overflow = "unset";
    };
  }, [onClose, onNext, onPrev]);

  // Handle click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div 
      className="fixed inset-0 z-[99999] mt-20 bg-black/90 backdrop-blur-sm flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleBackdropClick}
      style={{ zIndex: 99999 }}
    >
      
      {/* Secondary Close Button - Top Left */}
      <motion.button
        onClick={onClose}
  className="fixed top-4 right-4 w-auto min-w-[48px] max-w-[120px] px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center gap-2 transition-all duration-300 shadow-2xl hover:shadow-3xl cursor-pointer font-medium"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ 
          zIndex: 999999,
          position: 'fixed',
          top: '16px',
          right: '16px'
        }}
      >
        <X className="text-white" size={20} strokeWidth={2.5} />
        <span>Close</span>
      </motion.button>

      {/* Navigation Buttons - Enhanced */}
      <motion.button
        onClick={onPrev}
        className="fixed left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl hover:shadow-3xl z-[100001] border-2 border-gray-200 cursor-pointer"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ zIndex: 100001 }}
      >
        <ChevronLeft className="text-gray-800" size={22} strokeWidth={2.5} />
      </motion.button>

      <motion.button
        onClick={onNext}
        className="fixed right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl hover:shadow-3xl z-[100001] border-2 border-gray-200 cursor-pointer"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ zIndex: 100001 }}
      >
        <ChevronRight className="text-gray-800" size={22} strokeWidth={2.5} />
      </motion.button>

      {/* Image Container with Animation */}
      <div className="max-w-5xl max-h-[75vh] mx-auto px-4 md:px-24 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl cursor-grab active:cursor-grabbing select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            dragSnapToOrigin={true}
            whileDrag={{ 
              scale: 0.95,
              rotateY: 5
            }}
            onDragStart={() => {
              // Prevent default touch behavior
              document.body.style.overflow = 'hidden';
            }}
            onDragEnd={(e, info) => {
              document.body.style.overflow = 'hidden';
              
              // More sensitive swipe detection for mobile
              const threshold = window.innerWidth < 768 ? 50 : 100;
              const velocity = Math.abs(info.velocity.x);
              
              if (info.offset.x > threshold || velocity > 500) {
                onPrev();
              } else if (info.offset.x < -threshold || velocity > 500) {
                onNext();
              }
            }}
            // Add touch event handlers for better mobile support
            onTouchStart={(e) => {
              e.preventDefault();
            }}
            onTouchMove={(e) => {
              // Allow the drag to handle this
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
            }}
          />
        </AnimatePresence>
      </div>

      {/* Enhanced Counter */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <span className="font-medium">
          {currentIndex + 1} / {images.length}
        </span>
      </motion.div>

      {/* Image Title */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center max-w-md"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-white text-lg font-medium mb-2">
          {images[currentIndex].alt}
        </h3>
      </motion.div>


    </motion.div>
  );
};

export default Lightbox;
