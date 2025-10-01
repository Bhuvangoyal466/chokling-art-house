import { motion } from "framer-motion";
import { Mountain, Palette, Armchair, Trees } from "lucide-react";
import { AnimatedSection, AnimatedText, AnimatedCard } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";

const highlights = [
  {
    icon: Mountain,
    title: "Mountain Views",
    description: "Wake up to panoramic vistas of snow-capped Himalayan peaks from every room",
    color: "from-primary/10 to-primary/5",
    iconBg: "bg-primary/15 group-hover:bg-primary/25",
    iconColor: "text-primary",
  },
  {
    icon: Palette,
    title: "Art & Culture",
    description: "Immerse yourself in authentic Himalayan art, traditional crafts, and cultural experiences",
    color: "from-gold/15 to-gold/8",
    iconBg: "bg-gold/20 group-hover:bg-gold/30",
    iconColor: "text-gold",
  },
  {
    icon: Armchair,
    title: "Cozy Interiors",
    description: "Handcrafted furniture, warm wooden accents, and traditional décor create a home away from home",
    color: "from-secondary/10 to-secondary/5",
    iconBg: "bg-secondary/15 group-hover:bg-secondary/25",
    iconColor: "text-secondary",
  },
  {
    icon: Trees,
    title: "Nature Trails",
    description: "Explore pristine forest paths, hidden waterfalls, and scenic trekking routes right from our doorstep",
    color: "from-accent/10 to-accent/5",
    iconBg: "bg-accent/15 group-hover:bg-accent/25",
    iconColor: "text-accent",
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
                  className={`bg-gradient-to-br ${highlight.color} bg-card/80 backdrop-blur-sm border border-border/20 p-8 rounded-xl shadow-card hover:shadow-elegant transition-all duration-500 text-center relative overflow-hidden`}
                >
                  {/* Card Background Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                    animate={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                  
                  {/* Icon */}
                  <motion.div 
                    className={`w-16 h-16 ${highlight.iconBg} rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 relative z-10`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5,
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className={`${highlight.iconColor}`} size={32} />
                  </motion.div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-heading font-semibold text-primary mb-3 relative z-10">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed relative z-10">
                    {highlight.description}
                  </p>
                  
                  {/* Hover Indicator */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${highlight.iconColor === 'text-gold' ? 'from-gold to-gold' : highlight.iconColor === 'text-primary' ? 'from-primary to-primary' : highlight.iconColor === 'text-secondary' ? 'from-secondary to-secondary' : 'from-accent to-accent'}`}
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
