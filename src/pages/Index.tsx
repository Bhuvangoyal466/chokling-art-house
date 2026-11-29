import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { useSmoothScroll } from "@/hooks/useAnimations";
import { pageTransition } from "@/lib/animations";

// Critical components loaded immediately
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PeopleSection from "@/components/PeopleSection";

// Non-critical components loaded lazily
const HighlightsSection = lazy(() => import("@/components/HighlightsSection"));
const RoomsSection = lazy(() => import("@/components/RoomsSection"));
const DiningSection = lazy(() => import("@/components/DiningSection"));
const SustainabilitySection = lazy(() => import("@/components/SustainabilitySection"));
const GallerySection = lazy(() => import("@/components/GallerySection"));
const InstagramSection = lazy(() => import("@/components/InstagramSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const BlogsSection = lazy(() => import("@/components/BlogsSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const Footer = lazy(() => import("@/components/Footer"));

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-24">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  // Initialize smooth scrolling
  useSmoothScroll();

  

  return (
    <motion.div 
      className="min-h-screen"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PeopleSection />
      
      {/* Lazy loaded sections with loading fallback */}
      <Suspense fallback={<LoadingSpinner />}>
        <HighlightsSection />
      </Suspense>
      
      <Suspense fallback={null}>
        <InstagramSection />
      </Suspense>

      <Suspense fallback={<LoadingSpinner />}>
        <RoomsSection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <DiningSection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <SustainabilitySection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <GallerySection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <TestimonialsSection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <BlogsSection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <ContactSection />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <Footer />
      </Suspense>
    </motion.div>
  );
};

export default Index;
