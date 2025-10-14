import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { AnimatedButton, AnimatedText } from "./ui/animated-components";
import { ContactPopup } from "./ui/contact-popup";
import { BookingLoader } from "./ui/booking-loader";
import { useParallax, useSmoothScroll, useReducedMotion } from "@/hooks/useAnimations";
import { useBookingWithLoader } from "@/hooks/useBookingWithLoader";
import { textReveal, floating, gradientShift } from "@/lib/animations";
import heroImage from "@/assets/heroimg4.png";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { isLoading, handleBooking, onLoadingComplete } = useBookingWithLoader();
  
  // Parallax transforms
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yContent = useTransform(scrollY, [0, 800], [0, -200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.3]);

  // Initialize smooth scrolling
  useSmoothScroll();

  // Mouse move effect for subtle parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative h-screen w-full overflow-hidden"
      ref={containerRef}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: prefersReducedMotion ? 0 : yBg }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url(${heroImage})`,
            x: prefersReducedMotion ? 0 : mousePosition.x * 0.5,
            y: prefersReducedMotion ? 0 : mousePosition.y * 0.5,
            filter: 'brightness(1.0)', // Adjust this value (0.0 to 1.0)
          }}
        />
        
        {/* Dynamic Gradient Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-black/30 via-primary/60 to-secondary/40"
          animate={prefersReducedMotion ? {} : {
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={prefersReducedMotion ? {} : {
            duration: 8,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ 
            backgroundSize: "200% 200%"
          }}
        />
        
        {/* Light Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/15" />
        
        {/* Simplified Decorative Elements - Reduced for performance */}
        {!prefersReducedMotion && (
          <>
            <motion.div 
              className="absolute top-20 left-10 w-4 h-4 bg-secondary/20 rounded-full blur-sm will-change-transform"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute top-40 right-20 w-6 h-6 bg-accent/15 rounded-full blur-sm will-change-transform"
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            <motion.div 
              className="absolute bottom-40 left-20 w-3 h-3 bg-primary-foreground/20 rounded-full blur-sm"
              variants={floating}
              animate="animate"
              transition={{ delay: 2 }}
            />
          </>
        )}
      </motion.div>

      {/* Main Content */}
      <motion.div 
        className="relative h-full flex items-center justify-center text-center px-4 z-10"
        style={{ y: prefersReducedMotion ? 0 : yContent }}
      >
        <div className="max-w-4xl">
          {/* Main Title with Letter Animation */}
          <div className="w-full overflow-hidden">
            <AnimatedText
              variant="reveal"
              split={!prefersReducedMotion}
              className="hero-title font-heading font-bold text-primary-foreground mb-6 leading-tight text-center"
              style={{ 
                fontSize: 'clamp(1.5rem, 8vw, 4.5rem)',
                whiteSpace: 'nowrap',
                wordBreak: 'keep-all',
                overflowWrap: 'normal',
                hyphens: 'none',
                display: 'inline-block',
                width: '100%'
              }}
            >
              The Treasure of Himalayas
            </AnimatedText>
          </div>
          
          {/* Big Logo */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <img 
              src="/logowhite.png" 
              alt="Chokling Art House Logo" 
              className="h-40 sm:h-44 md:h-48 lg:h-56 xl:h-64 w-auto drop-shadow-2xl"
            />
          </motion.div>
          
          {/* Subtitle */}
          <AnimatedText
            variant="slide"
            delay={0.4}
            className="text-xl md:text-2xl text-primary-foreground mb-8 font-content"
          >
            Experience Himalayan luxury at Chokling Art House
          </AnimatedText>
          
          
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <AnimatedButton
              variant="default"
              magnetic={!prefersReducedMotion}
              className="text-base sm:text-lg px-6 py-4 sm:px-8 sm:py-6 bg-secondary text-secondary-foreground shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-full font-medium"
              onClick={handleBooking}
            >
              Book Now
            </AnimatedButton>
            
            <AnimatedButton
              variant="outline"
              className="text-base sm:text-lg px-6 py-4 sm:px-8 sm:py-6 bg-primary-foreground/10 backdrop-blur-md border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 transition-all duration-500 rounded-full font-medium"
              onClick={() => scrollToSection("rooms")}
            >
              Explore Rooms
            </AnimatedButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div 
        className="absolute bottom-2 sm:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => scrollToSection("about")}
      >
        <motion.div 
          className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2 backdrop-blur-sm bg-primary-foreground/5"
          animate={{
            y: [0, 5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.div 
            className="w-1 h-3 bg-primary-foreground/70 rounded-full"
            animate={{
              height: ["12px", "6px", "12px"],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
        <p className="text-primary-foreground/60 text-sm mt-2 font-light">Scroll to explore</p>
      </motion.div>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title="Book Your Stay"
        description="Choose how you'd like to contact us for booking"
      />

      {/* Booking Loader */}
      <BookingLoader
        isVisible={isLoading}
        onComplete={onLoadingComplete}
      />
    </section>
  );
};

export default HeroSection;
