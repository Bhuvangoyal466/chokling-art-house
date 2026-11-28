import { brandLogo } from "@/config/brand";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";

interface BookingLoaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

export const BookingLoader = ({ isVisible, onComplete }: BookingLoaderProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // console.log('BookingLoader useEffect triggered, isVisible:', isVisible);
    if (isVisible) {
      // console.log('BookingLoader is visible, starting progress');
      setProgress(0);
      
      // Simulate loading progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            // Complete loading after a short delay
            setTimeout(() => {
              onComplete();
            }, 300);
            return 100;
          }
          return prev + 4; // Increase by 8% every 80ms (total ~1 second)
        });
      }, 80);

      return () => clearInterval(progressInterval);
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-primary/95 to-secondary/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          </div>

          {/* Main Content */}
          <div className="relative flex flex-col items-center justify-center text-center px-4">
            
            {/* Animated Logo Container */}
            <motion.div
              className="relative mb-8"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 0.6,
                ease: "easeOut",
                delay: 0.1
              }}
            >
              {/* Logo Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-full blur-xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  background: "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)"
                }}
              />

              {/* Main Logo */}
              <motion.div
                className="relative z-10"
                animate={{
                  y: [-8, 8, -8],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img 
                  src={brandLogo ?? "/logowhite.png"} 
                  alt="Chokling Art House" 
                  className="rounded-full aspect-square object-cover h-24 w-24 sm:h-32 sm:w-32 md:h-40 md:w-40 drop-shadow-2xl"
                />
              </motion.div>

              {/* Orbiting Elements */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: [0, 360] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
                  <motion.div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2"
                    animate={{
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Calendar size={16} className="text-white/60" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Hotel Name */}
            <motion.div
              className="mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-2 drop-shadow-lg">
                Chokling Art House
              </h2>
              <p className="text-white/80 text-sm sm:text-base font-light">
                Connecting you to Himalayan luxury...
              </p>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              className="w-64 sm:w-80 bg-white/20 rounded-full h-1 overflow-hidden backdrop-blur-sm"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-white to-white/80 rounded-full shadow-lg"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </motion.div>

            {/* Loading Text */}
            <motion.p
              className="text-white/70 text-xs sm:text-sm mt-4 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              Opening booking system...
            </motion.p>

          </div>

          {/* Decorative Elements */}
          <motion.div
            className="absolute top-20 left-20 w-2 h-2 bg-white/30 rounded-full"
            animate={{
              y: [-10, 10, -10],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-3 h-3 bg-white/20 rounded-full"
            animate={{
              y: [10, -10, 10],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};