import { motion } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useAnimations";
import { pageTransition } from "@/lib/animations";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HighlightsSection from "@/components/HighlightsSection";
import RoomsSection from "@/components/RoomsSection";
import DiningSection from "@/components/DiningSection";
import EnhancedExperiencesSection from "@/components/EnhancedExperiencesSection";
import EventsSection from "@/components/EventsSection";
import OffersSection from "@/components/OffersSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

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
      <HighlightsSection />
      <RoomsSection />
      <DiningSection />
      <EnhancedExperiencesSection />
      <EventsSection />
      <OffersSection />
      <SustainabilitySection />
      <GallerySection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </motion.div>
  );
};

export default Index;
