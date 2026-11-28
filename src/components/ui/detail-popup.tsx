import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X, Calendar, User, Clock, MapPin, Star, Phone, Mail, Globe, Wifi, Car, Coffee, Utensils, Tv, AirVent, Waves, Dumbbell, Bed, Bath, Home, Shield, Users, CheckCircle } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Separator } from "./separator";
import { ScrollArea } from "./scroll-area";
import { AutoScrollCarousel } from "./auto-scroll-carousel";
import { ContactPopup } from "./contact-popup";
import { BookingLoader } from "./booking-loader";
import { useBookingWithLoader } from "@/hooks/useBookingWithLoader";

export interface DetailPopupContent {
  type: 'blog' | 'event' | 'experience' | 'room' | 'dining' | 'gallery' | 'offer';
  title: string;
  subtitle?: string;
  images?: string[];
  mainImage?: string;
  content: {
    description?: string;
    fullContent?: string;
    highlights?: string[];
    features?: string[];
    specifications?: Record<string, string>;
    pricing?: {
      price: string;
      period?: string;
      includes?: string[];
      excludes?: string[];
    };
    contact?: {
      phone?: string;
      email?: string;
      website?: string;
    };
    schedule?: {
      duration?: string;
      timing?: string;
      availability?: string;
      seasons?: string[];
    };
    location?: {
      address?: string;
      coordinates?: string;
      accessibility?: string;
    };
    tags?: string[];
    metadata?: {
      author?: string;
      date?: string;
      readTime?: string;
      category?: string;
      rating?: number;
      reviews?: number;
    };
  };
  gallery?: {
    images: string[];
    captions?: string[];
  };
  relatedItems?: {
    title: string;
    image: string;
    link: string;
  }[];
  actions?: {
    primary?: {
      label: string;
      action: () => void;
    };
    secondary?: {
      label: string;
      action: () => void;
    };
  };
}

interface DetailPopupProps {
  isOpen: boolean;
  onClose: () => void;
  content: DetailPopupContent;
}

export const DetailPopup = ({ isOpen, onClose, content }: DetailPopupProps) => {
  // State for contact popup
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const { isLoading, handleBooking, onLoadingComplete } = useBookingWithLoader(onClose);

  // Prevent background scrolling when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '0px'; // Prevent layout shift
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    };
  }, [isOpen]);

  // Handle backdrop click to prevent event propagation
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle modal click to prevent closing when clicking inside
  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // Handle escape key to close popup
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // Handle opening booking engine
  const handleBookNowClick = () => {
    // console.log('Book Now clicked in DetailPopup'); // Debug log
    handleBooking(); // Use the loader animation - popup will be closed after animation
  };

  // Handle closing contact popup
  const handleContactPopupClose = () => {
    setIsContactPopupOpen(false);
  };

  // Function to get appropriate icon for amenity/feature
  const getFeatureIcon = (feature: string) => {
    const featureLower = feature.toLowerCase();
    
    if (featureLower.includes('wifi') || featureLower.includes('wi-fi') || featureLower.includes('internet')) {
      return <Wifi size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('parking') || featureLower.includes('car')) {
      return <Car size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('coffee') || featureLower.includes('tea') || featureLower.includes('breakfast')) {
      return <Coffee size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('restaurant') || featureLower.includes('dining') || featureLower.includes('food')) {
      return <Utensils size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('tv') || featureLower.includes('television') || featureLower.includes('entertainment')) {
      return <Tv size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('air conditioning') || featureLower.includes('ac') || featureLower.includes('climate')) {
      return <AirVent size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('pool') || featureLower.includes('swimming') || featureLower.includes('water')) {
      return <Waves size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('gym') || featureLower.includes('fitness') || featureLower.includes('exercise')) {
      return <Dumbbell size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('bed') || featureLower.includes('bedroom') || featureLower.includes('sleep')) {
      return <Bed size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('bathroom') || featureLower.includes('washroom') || featureLower.includes('toilet') || featureLower.includes('bath')) {
      return <Bath size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('living') || featureLower.includes('lounge') || featureLower.includes('common')) {
      return <Home size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('security') || featureLower.includes('safe') || featureLower.includes('locker')) {
      return <Shield size={16} className="text-amber-600 flex-shrink-0" />;
    }
    if (featureLower.includes('shared') || featureLower.includes('group') || featureLower.includes('social')) {
      return <Users size={16} className="text-amber-600 flex-shrink-0" />;
    }
    // Default icon for other amenities
    return <CheckCircle size={16} className="text-amber-600 flex-shrink-0" />;
  };

  // Early return if content is null
  if (!content) {
    return null;
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.75,
      y: 100
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 25
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.75,
      y: 100,
      transition: {
        duration: 0.2
      }
    }
  };

  const renderHeader = () => (
    <div className="relative flex-shrink-0">
      {/* Auto-Scrolling Image Carousel - increased height for small screens only */}
      {content.gallery && content.gallery.images.length > 0 ? (
        <div className="w-full h-64 sm:h-72 md:h-56 lg:h-60 overflow-hidden rounded-t-lg">
          <AutoScrollCarousel
            images={content.gallery.images}
            fallbackImage={content.type === "room" ? content.mainImage : undefined}
            autoScrollInterval={4500}
            alt={content.title}
            className="h-full w-full"
          />
        </div>
      ) : content.mainImage && (
        <div className="w-full h-64 sm:h-72 md:h-56 lg:h-60 overflow-hidden rounded-t-lg">
          <img 
            src={content.mainImage} 
            alt={content.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      {/* Close button positioned absolutely in top-right */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onClose}
        className="absolute top-2 right-2 sm:top-3 sm:right-3 text-white hover:bg-white/20 flex-shrink-0 h-8 w-8 p-0 z-10 bg-black/30 backdrop-blur-sm rounded-full"
      >
        <X size={16} className="sm:w-5 sm:h-5" />
      </Button>
      
      {/* Title and content below the carousel - no overlay */}
      <div className="pl-2 pr-2 mt-8">
        <div className="space-y-1 sm:space-y-2">
          <h2 className="text-sm sm:text-base md:text-lg font-baron font-bold leading-tight pr-10 text-foreground">
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2 font-futura body-text">
              {content.subtitle}
            </p>
          )}

          {/* Metadata */}
          {content.content.metadata && (
            <div className="flex flex-wrap gap-2 sm:gap-3 text-xs">
              {content.content.metadata.author && (
                <div className="flex items-center gap-1">
                  <User size={10} className="sm:w-3 sm:h-3" />
                  <span className="truncate">{content.content.metadata.author}</span>
                </div>
              )}
              {content.content.metadata.date && (
                <div className="flex items-center gap-1">
                  <Calendar size={10} className="sm:w-3 sm:h-3" />
                  <span className="truncate">{content.content.metadata.date}</span>
                </div>
              )}
              {content.content.metadata.readTime && (
                <div className="flex items-center gap-1">
                  <Clock size={10} className="sm:w-3 sm:h-3" />
                  <span className="truncate">{content.content.metadata.readTime}</span>
                </div>
              )}
              {content.content.metadata.rating && (
                <div className="flex items-center gap-1">
                  <Star size={10} className="sm:w-3 sm:h-3 fill-current text-yellow-400" />
                  <span className="truncate">{content.content.metadata.rating} ({content.content.metadata.reviews})</span>
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {content.content.tags && (
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {content.content.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5 h-auto">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderContent = () => (
    <div className="space-y-4">
      {/* Description */}
      {content.content.description && (
        <div>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base font-futura body-text">
            {content.content.description}
          </p>
        </div>
      )}



      {/* Highlights - Only visible on small screens
      {content.content.highlights && content.content.highlights.length > 0 && (
        <div className="block sm:hidden">
          <h3 className="text-base font-semibold mb-3">Highlights</h3>
          <div className="grid grid-cols-1 gap-2.5">
            {content.content.highlights.map((highlight, index) => (
              <div key={index} className="flex items-center gap-3">
                {getFeatureIcon(highlight)}
                <span className="text-sm leading-relaxed">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      )} */}

      {/* Features - With Icons */}
      {content.content.features && content.content.features.length > 0 && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2">Amenities & Features</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3">
            {content.content.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-3">
                {getFeatureIcon(feature)}
                <span className="text-xs sm:text-sm md:text-base text-foreground leading-relaxed truncate">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specifications
      {content.content.specifications && (
        <div>
          <h3 className="text-sm sm:text-base font-semibold mb-2">Details</h3>
          <div className="grid gap-1">
            {Object.entries(content.content.specifications).map(([key, value]) => (
              <div key={key} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-0 py-1 border-b border-border/50 last:border-0">
                <span className="font-medium text-xs sm:text-sm">{key}</span>
                <span className="text-muted-foreground text-xs sm:text-sm break-words">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )} */}



      {/* Contact Info
      {content.content.contact && (
        <div>
          <h3 className="text-sm font-semibold mb-1.5">Contact</h3>
          <div className="flex flex-wrap gap-3 text-xs">
            {content.content.contact.phone && (
              <div className="flex items-center gap-1">
                <Phone size={10} className="text-muted-foreground flex-shrink-0" />
                <a href={`tel:${content.content.contact.phone}`} className="hover:text-primary">
                  {content.content.contact.phone}
                </a>
              </div>
            )}
            {content.content.contact.email && (
              <div className="flex items-center gap-1">
                <Mail size={10} className="text-muted-foreground flex-shrink-0" />
                <a href={`mailto:${content.content.contact.email}`} className="hover:text-primary truncate">
                  Email
                </a>
              </div>
            )}
          </div>
        </div>
      )} */}




    </div>
  );

  const renderActions = () => {
    return (
      <div className="flex flex-col gap-2">
        <Button 
          size="default"
          className="w-full text-sm sm:text-base bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white shadow-lg"
          onClick={handleBookNowClick}
        >
          Book Now
        </Button>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleBackdropClick}
            />

            {/* Modal */}
              <motion.div
                className="relative bg-background rounded-lg shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-3xl h-[75vh] sm:h-[80vh] md:h-[85vh] overflow-hidden flex flex-col"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={handleModalClick}
            >
              {renderHeader()}
              
              <ScrollArea className="flex-1 p-2 sm:p-3 md:p-4">
                <div className="space-y-4">
                  {renderContent()}
                </div>
              </ScrollArea>

              {/* Actions at bottom for better mobile UX */}
              <div className="p-2 sm:p-3 md:p-4 pt-0 border-t">
                {renderActions()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={handleContactPopupClose}
        title="Book Your Stay"
        description="Contact us to book this room or get more information"
      />

      {/* Booking Loader */}
      <BookingLoader
        isVisible={isLoading}
        onComplete={onLoadingComplete}
      />
    </>
  );
};

export default DetailPopup;
