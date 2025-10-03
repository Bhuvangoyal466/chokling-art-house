import { motion } from "framer-motion";
import { Mountain, Palette, Armchair, Trees } from "lucide-react";
import { AnimatedSection, AnimatedText, AnimatedCard } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import heroHimalaya from "@/assets/primelocation.png";
import trekking from "@/assets/adventurehub.png";
import roomLuxury from "@/assets/service.png";
import meditation from "@/assets/peaceful.png";
import { useScrollAnimation } from "@/hooks/useAnimations";

const highlights = [
  {
    icon: Mountain,
    title: "Prime Location",
    description: "Directly opposite beautiful Chokling Monastery with spectacular monastery and mountain views",
    color: "from-primary/20 to-primary/15",
    iconBg: "bg-primary/25 group-hover:bg-primary/35",
    iconColor: "text-primary",
  bgImage: heroHimalaya,
  },
  {
    icon: Palette,
    title: "Adventure Hub",
    description: "Just 3 minutes walk to Bir Billing Paragliding and 650m from the famous paragliding landing area",
    color: "from-primary/20 to-primary/15",
    iconBg: "bg-primary/25 group-hover:bg-primary/35",
    iconColor: "text-primary",
  bgImage: trekking,
  },
  {
    icon: Armchair,
    title: "Award-Winning Service",
    description: "Nominee for Hostel of the Year 2024 with 4.4 excellent rating from 283+ guest reviews",
    color: "from-primary/20 to-primary/15",
    iconBg: "bg-primary/25 group-hover:bg-primary/35",
    iconColor: "text-primary",
  bgImage: roomLuxury,
  },
  {
    icon: Trees,
    title: "Peaceful Setting",
    description: "Clean, peaceful environment with easy access to local markets, cafés, and spiritual experiences",
    color: "from-primary/20 to-primary/15",
    iconBg: "bg-primary/25 group-hover:bg-primary/35",
    iconColor: "text-primary",
  bgImage: meditation,
  },
];

const HighlightsSection = () => {
  const { ref, inView } = useScrollAnimation(0.1);

  return (
    <AnimatedSection 
      id="highlights" 
      className="py-24 gradient-earth relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-primary/15 to-gold/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-secondary/15 to-accent/10 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-24 h-24 bg-gradient-to-br from-gold/20 to-primary/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedText
            variant="slide"
            className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6"
          >
            Why Choose Chokling Art House
          </AnimatedText>
          
          <motion.div 
            className="w-24 h-1 bg-gold mx-auto mb-6"
            initial={{ width: 0 }}
            animate={inView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            ref={ref}
          />
          
          <AnimatedText
            variant="fade"
            delay={0.3}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Discover what makes your stay with us truly unforgettable
          </AnimatedText>
        </div>

        {/* Highlights Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                variants={staggerItem}
                className="group"
              >
                <AnimatedCard
                  hoverEffect="lift"
                  className="bg-white/5 backdrop-blur-sm border border-white/20 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-400 text-center relative overflow-hidden h-full min-h-[320px] flex flex-col"
                >
                  {/* Card Background Image */}
                  <div
                    className="absolute inset-0 w-full h-full z-0 transition-all duration-400 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${highlight.bgImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                      pointerEvents: "none",
                    }}
                  />
                  
                  {/* Dark Semi-Transparent Gradient Overlay */}
                  <div 
                    className="absolute inset-0 z-5 transition-all duration-400"
                    style={{
                      background: "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))"
                    }}
                  />
                  
                  {/* Content */}
                  <div className="flex-1 flex flex-col relative z-10 text-center">
                    <h3 
                      className="text-xl font-heading font-bold mb-4"
                      style={{
                        color: "#fff",
                        textShadow: "0 2px 4px rgba(0,0,0,0.5)"
                      }}
                    >
                      {highlight.title}
                    </h3>
                    
                    {/* Icon with Glassmorphism Effect */}
                    <motion.div 
                      className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mt-5 mb-8 transition-all duration-300 relative z-10 shadow-lg border border-white/30"
                      whileHover={{ 
                        scale: 1.15,
                        rotate: 5,
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>
                    
                    <p 
                      className="leading-relaxed flex-1"
                      style={{
                        color: "#fff",
                        textShadow: "0 1px 3px rgba(0,0,0,0.7)"
                      }}
                    >
                      {highlight.description}
                    </p>
                  </div>
                  {/* Hover Indicator */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: "left" }}
                  />
                </AnimatedCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default HighlightsSection;
