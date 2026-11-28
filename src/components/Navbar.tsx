import { brandLogo } from "@/config/brand";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatedButton } from "./ui/animated-components";
import { ContactPopup } from "./ui/contact-popup";
import { BookingLoader } from "./ui/booking-loader";
import { useScrollProgress, useReducedMotion } from "@/hooks/useAnimations";
import { useBookingWithLoader } from "@/hooks/useBookingWithLoader";

import {
  Info,
  Users,
  BedDouble,
  Utensils,
  Sparkles,
  CalendarDays,
  Images,
  Tag,
  Leaf,
  BookText,
  Mail,
  type LucideIcon,
} from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const prefersReducedMotion = useReducedMotion();
  const { isLoading, handleBooking, onLoadingComplete } = useBookingWithLoader();
  const location = useLocation();
  const navigate = useNavigate();

  interface NavItem {
    id: string;
    label: string;
    icon: LucideIcon;
    type: "scroll" | "route";
    path?: string;
  }

  const navItems: NavItem[] = [
    { id: "about", label: "About", icon: Info, type: "scroll" },
    { id: "instagram", label: "Community", icon: Users, type: "scroll" },
    { id: "rooms", label: "Rooms", icon: BedDouble, type: "scroll" },
    { id: "dining", label: "Dining", icon: Utensils, type: "scroll" },
    { id: "gallery", label: "Gallery", icon: Images, type: "scroll" },
    { id: "blogs", label: "Stories", icon: BookText, type: "route", path: "/blogs" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Always show scrolled state (dark text) on non-home pages
      if (location.pathname !== "/") {
        setIsScrolled(true);
      } else {
        setIsScrolled(window.scrollY > 50);
      }
      
      // Update active section based on scroll position
      const sections = ["about", "instagram", "rooms", "dining", "experiences", "events", "gallery"];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };
    
    // Initial check for non-home pages
    if (location.pathname !== "/") {
      setIsScrolled(true);
    }
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Close mobile menu first
      setIsMobileMenuOpen(false);
      
      // Add a small delay to ensure menu closes before scrolling
      setTimeout(() => {
        const yOffset = -80; // Account for fixed navbar height
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        
        window.scrollTo({ 
          top: y, 
          behavior: "smooth" 
        });
      }, 300);
    }
  };

  const handleNavigation = (item: NavItem) => {
    if (item.type === "route" && item.path) {
      // Close mobile menu first
      setIsMobileMenuOpen(false);
      // Navigate to the route
      navigate(item.path);
    } else if (item.type === "scroll") {
      // If we're not on the home page, navigate there first
      if (location.pathname !== "/") {
        navigate("/");
        // Wait a bit for navigation to complete, then scroll
        setTimeout(() => scrollToSection(item.id), 500);
      } else {
        scrollToSection(item.id);
      }
    }
  };



  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 navbar-ipad-pro ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-2xl border-b border-border/50"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-2 ipad-pro:px-3 xl:px-8">
          
          <div className="flex items-center justify-between h-20">
            {/* Animated Logo */}
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
              } else {
                scrollToSection("hero");
              }
            }}>
              <img 
                src={brandLogo ?? ((isScrolled || location.pathname !== "/") ? "/logonew.jpg" : "/logonew.jpg")} 
                alt="Chokling Art House Logo" 
                className="rounded-full aspect-square object-cover h-10 sm:h-12 ipad-pro:h-12 md:h-14 xl:h-16 w-auto transition-all duration-500"
              />
              <h1 
                className={`text-base sm:text-lg ipad-pro:text-lg md:text-xl xl:text-2xl ${
                  (isScrolled || location.pathname !== "/") ? "text-primary" : "text-primary-foreground"
                } hidden sm:block font-baron font-bold`}
              >
                Chokling Art House
              </h1>
            </div>

            {/* Center Title for Mobile Only */}
            <div className="absolute left-1/2 transform -translate-x-1/2 sm:hidden cursor-pointer" onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
              } else {
                scrollToSection("hero");
              }
            }}>
              <h1 
                className={`text-xl ${
                  (isScrolled || location.pathname !== "/") ? "text-primary" : "text-primary-foreground"
                } font-baron font-bold text-center whitespace-nowrap`}
              >
                Chokling Art House
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-0.5 ipad-pro:space-x-1 xl:space-x-2 desktop-nav">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavigation(item)}
                    className={`nav-item relative px-2 ipad-pro:px-2 xl:px-4 py-2 text-xs ipad-pro:text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg group ${
                      (isScrolled || location.pathname !== "/") ? "text-foreground" : "text-primary-foreground"
                    } ${
                      (activeSection === item.id && item.type === "scroll") || (item.type === "route" && location.pathname === item.path)
                        ? "text-gold bg-gold/15 shadow-md" 
                        : "hover:text-white hover:bg-gold/20 hover:shadow-lg hover:shadow-gold/25"
                    }`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="relative z-10 flex items-center gap-1 lg:gap-2">
                      <Icon size={16} className="inline-block ipad-pro:w-4 ipad-pro:h-4 lg:w-[18px] lg:h-[18px]" />
                      <span className="text-xs ipad-pro:text-xs lg:text-sm">{item.label}</span>
                    </span>
                    {/* Active Indicator */}
                    {((activeSection === item.id && item.type === "scroll") || (item.type === "route" && location.pathname === item.path)) && (
                      <motion.div
                        className="absolute bottom-1 left-1/2 w-10 h-0.5 bg-gold shadow-lg shadow-gold/50"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        exit={{ scaleX: 0, opacity: 0 }}
                        transition={{ 
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                          duration: 0.3
                        }}
                        style={{ x: "-50%", transformOrigin: "center" }}
                      />
                    )}
                    {/* Enhanced Hover Background */}
                    <motion.div
                      className="absolute inset-0 bg-gold/25 rounded-lg opacity-0 backdrop-blur-sm border border-gold/30"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    {/* Hover Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-lg opacity-0"
                      style={{
                        background: "radial-gradient(circle at center, hsl(var(--gold) / 0.4) 0%, transparent 70%)",
                        filter: "blur(8px)",
                      }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                );
              })}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <AnimatedButton
                  variant="default"
                  magnetic
                  onClick={handleBooking}
                  className="book-btn ml-2 ipad-pro:ml-2 xl:ml-4 bg-secondary text-secondary-foreground px-3 ipad-pro:px-3 xl:px-6 py-2 rounded-full font-semibold text-xs ipad-pro:text-xs lg:text-sm shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="hidden ipad-pro:inline">Book Now</span>
                  <span className="ipad-pro:hidden">Book</span>
                </AnimatedButton>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
                className={`p-3 rounded-lg transition-all duration-300 relative group touch-manipulation mobile-menu-button ${
                  (isScrolled || location.pathname !== "/")
                    ? "text-foreground hover:text-white hover:bg-gold/20 hover:shadow-lg hover:shadow-gold/25" 
                    : "text-primary-foreground hover:text-white hover:bg-gold/20 hover:shadow-lg hover:shadow-gold/25"
                }`}
                style={{ 
                  WebkitTapHighlightColor: 'transparent',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none'
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={28} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={28} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                className="lg:hidden bg-background/95 backdrop-blur-md shadow-2xl rounded-lg mt-2 p-4 space-y-2 border border-border/50 max-h-[70vh] overflow-y-auto relative z-50"
                style={{ 
                  WebkitOverflowScrolling: 'touch',
                  touchAction: 'pan-y'
                }}
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {[...navItems].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleNavigation(item);
                      }}
                      onTouchStart={(e) => {
                        e.stopPropagation();
                      }}
                      onTouchEnd={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // Prevent double firing on mobile
                        if (e.type === 'touchend') {
                          setTimeout(() => handleNavigation(item), 50);
                        }
                      }}
                      className="block w-full text-left text-foreground hover:text-white transition-all duration-300 py-4 px-4 rounded-lg hover:bg-gold/20 hover:shadow-md hover:shadow-gold/20 relative group touch-manipulation mobile-menu-item"
                      style={{ 
                        WebkitTapHighlightColor: 'transparent',
                        WebkitTouchCallout: 'none',
                        WebkitUserSelect: 'none',
                        userSelect: 'none'
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10 flex items-center gap-2 pointer-events-none">
                        <Icon size={18} className="inline-block" />
                        {item.label}
                      </span>
                      {/* Mobile Hover Glow */}
                      <motion.div
                        className="absolute inset-0 rounded-lg opacity-0 border border-gold/30 bg-gold/15 pointer-events-none"
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="pt-4 border-t border-border/50"
                >
                  <AnimatedButton
                    variant="default"
                    onClick={handleBooking}
                    className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-semibold touch-manipulation"
                    style={{ 
                      WebkitTapHighlightColor: 'transparent',
                      WebkitTouchCallout: 'none'
                    }}
                  >
                    Book Now
                  </AnimatedButton>
                  <div className="pb-6" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
      
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title="Book Your Stay"
        description="Contact us to make a reservation or get more information about availability."
      />

      {/* Booking Loader */}
      <BookingLoader
        isVisible={isLoading}
        onComplete={onLoadingComplete}
      />
    </>
  );
};

export default Navbar;
