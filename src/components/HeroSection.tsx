import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { AnimatedButton, AnimatedText } from "./ui/animated-components";
import { useParallax, useSmoothScroll, useReducedMotion } from "@/hooks/useAnimations";
import { textReveal, floating, gradientShift } from "@/lib/animations";
import heroImage from "@/assets/hero-himalaya.jpg";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  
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
          }}
        />
        
        {/* Dynamic Gradient Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/50 to-secondary/60"
          animate={prefersReducedMotion ? {} : {
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={prefersReducedMotion ? {} : {
            duration: 8,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ 
            backgroundSize: "200% 200%",
            opacity: prefersReducedMotion ? 1 : opacity 
          }}
        />
        
        {/* Floating Decorative Elements */}
        {!prefersReducedMotion && (
          <>
            <motion.div 
              className="absolute top-20 left-10 w-4 h-4 bg-secondary/30 rounded-full blur-sm"
              variants={floating}
              animate="animate"
            />
            <motion.div 
              className="absolute top-40 right-20 w-6 h-6 bg-accent/20 rounded-full blur-sm"
              variants={floating}
              animate="animate"
              transition={{ delay: 1 }}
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
          <AnimatedText
            variant="reveal"
            split={!prefersReducedMotion}
            className="hero-title text-5xl md:text-7xl font-heading font-bold text-primary-foreground mb-6 leading-tight"
          >
            The Treasure of Himalayas
          </AnimatedText>
          
          {/* Subtitle */}
          <AnimatedText
            variant="slide"
            delay={0.3}
            className="text-xl md:text-2xl text-primary-foreground/90 mb-8 font-light"
          >
            Experience Himalayan luxury at Chokling Art House
          </AnimatedText>
          
          {/* Description */}
          <AnimatedText
            variant="fade"
            delay={0.6}
            className="text-lg md:text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Immerse yourself in cultural heritage, breathtaking mountain views, and authentic experiences
          </AnimatedText>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <AnimatedButton
              variant="default"
              magnetic={!prefersReducedMotion}
              className="text-lg px-8 py-6 bg-secondary text-secondary-foreground shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-full font-medium"
              onClick={() => window.open("https://www.makemytrip.com/hotels/chokling_arthouse_the_treasure_of_himalayas-details-bir_billing.html", "_blank")}
            >
              Book Now on MakeMyTrip
            </AnimatedButton>
            
            <AnimatedButton
              variant="outline"
              className="text-lg px-8 py-6 bg-primary-foreground/10 backdrop-blur-md border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 transition-all duration-500 rounded-full font-medium"
              onClick={() => scrollToSection("rooms")}
            >
              Explore Rooms
            </AnimatedButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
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
      
      {/* Ambient Light Effect */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x + 50}% ${mousePosition.y + 50}%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
          }}
        />
      )}
    </section>
  );
};

export default HeroSection;
