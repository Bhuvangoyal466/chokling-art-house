import { motion, Variants, HTMLMotionProps } from "framer-motion";
import { useScrollAnimation, useReducedMotion } from "@/hooks/useAnimations";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
  animation?: Variants;
  delay?: number;
  threshold?: number;
  stagger?: boolean;
}

export const AnimatedSection = ({
  children,
  className,
  animation = fadeInUp,
  delay = 0,
  threshold = 0.1,
  stagger = false,
  ...props
}: AnimatedSectionProps) => {
  const { ref, inView } = useScrollAnimation(threshold);
  const prefersReducedMotion = useReducedMotion();

  const variants = stagger ? staggerContainer : animation;

  return (
    <motion.section
      ref={ref}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay }}
      className={cn("", className)}
      {...props}
    >
      {children}
    </motion.section>
  );
};

interface AnimatedTextProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  variant?: "fade" | "slide" | "reveal";
  delay?: number;
  split?: boolean;
}

export const AnimatedText = ({
  children,
  className,
  variant = "fade",
  delay = 0,
  split = false,
  ...props
}: AnimatedTextProps) => {
  const { ref, inView } = useScrollAnimation(0.1);
  const prefersReducedMotion = useReducedMotion();

  const variants: Record<string, Variants> = {
    fade: {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: { duration: 0.8, delay }
      },
    },
    slide: {
      hidden: { opacity: 0, y: 30 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.8, delay }
      },
    },
    reveal: {
      hidden: { opacity: 0, y: 50 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 1, delay }
      },
    },
  };

  if (split && typeof children === "string") {
    const letters = children.split("");
    return (
      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.02,
              delayChildren: delay,
            },
          },
        }}
        className={className}
        {...props}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-block"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      animate={inView ? "visible" : "hidden"}
      variants={variants[variant]}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: "scale" | "lift" | "rotate" | "none";
  delay?: number;
}

export const AnimatedCard = ({
  children,
  className,
  hoverEffect = "scale",
  delay = 0,
  ...props
}: AnimatedCardProps) => {
  const { ref, inView } = useScrollAnimation(0.1);
  const prefersReducedMotion = useReducedMotion();

  const hoverEffects = {
    scale: { scale: 1.05 },
    lift: { y: -10, scale: 1.02 },
    rotate: { scale: 1.05, rotateY: 5 },
    none: {},
  };

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      animate={inView ? "visible" : "hidden"}
      variants={staggerItem}
      transition={{ delay }}
      whileHover={prefersReducedMotion ? {} : hoverEffects[hoverEffect]}
      className={cn("", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  className?: string;
  magnetic?: boolean;
  variant?: "default" | "ghost" | "outline";
}

export const AnimatedButton = ({
  children,
  className,
  magnetic = false,
  variant = "default",
  ...props
}: AnimatedButtonProps) => {
  const prefersReducedMotion = useReducedMotion();

  const baseClass = "relative overflow-hidden";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  };

  return (
    <motion.button
      whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className={cn(baseClass, variants[variant], className)}
      {...props}
    >
      <motion.span
        className="relative z-10"
        initial={{ opacity: 1 }}
        whileHover={{ opacity: 1 }}
      >
        {children}
      </motion.span>
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      )}
    </motion.button>
  );
};
