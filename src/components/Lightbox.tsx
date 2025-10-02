import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  images: { src: string; alt: string; isVideo?: boolean }[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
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
      <div className="max-w-7xl max-h-[90vh] mx-auto px-24 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => {
              if (info.offset.x > 100) {
                onPrev();
              } else if (info.offset.x < -100) {
                onNext();
              }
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

      {/* Thumbnail Navigation */}
      <motion.div
        className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 max-w-xs overflow-x-auto"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => {
              // We need to update the parent's currentIndex
              const diff = index - currentIndex;
              if (diff > 0) {
                for (let i = 0; i < diff; i++) onNext();
              } else if (diff < 0) {
                for (let i = 0; i < Math.abs(diff); i++) onPrev();
              }
            }}
            className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              index === currentIndex 
                ? 'border-white shadow-lg' 
                : 'border-white/30 opacity-60 hover:opacity-100'
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Lightbox;
