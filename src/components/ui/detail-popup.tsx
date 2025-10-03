import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, User, Clock, MapPin, Star, Phone, Mail, Globe } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Separator } from "./separator";
import { ScrollArea } from "./scroll-area";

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
      {content.mainImage && (
        <div className="w-full h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden rounded-t-lg">
          <img 
            src={content.mainImage} 
            alt={content.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
      )}
      
      {/* Close button positioned absolutely in top-right */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onClose}
        className={`absolute top-2 right-2 sm:top-3 sm:right-3 ${content.mainImage ? 'text-white hover:bg-white/20' : 'text-muted-foreground hover:bg-muted'} flex-shrink-0 h-8 w-8 p-0 z-10`}
      >
        <X size={16} className="sm:w-5 sm:h-5" />
      </Button>
      
      <div className={`${content.mainImage ? 'absolute bottom-0 left-0 right-0 text-white p-3 sm:p-4 md:p-6' : 'p-3 sm:p-4 md:p-6 pb-2'}`}>
        <div className="space-y-2 sm:space-y-3">
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-heading font-bold leading-tight pr-10">
            {content.title}
          </h2>
          {content.subtitle && (
            <p className={`text-xs sm:text-sm md:text-base ${content.mainImage ? 'text-white/90' : 'text-muted-foreground'} leading-relaxed line-clamp-3`}>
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
    <div className="space-y-6">
      {/* Description */}
      {content.content.description && (
        <div>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
            {content.content.description}
          </p>
        </div>
      )}

      {/* Full Content */}
      {content.content.fullContent && (
        <div>
          <div className="prose prose-slate max-w-none">
            {content.content.fullContent.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-3 sm:mb-4 text-foreground leading-relaxed text-sm sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Highlights */}
      {content.content.highlights && content.content.highlights.length > 0 && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Highlights</h3>
          <div className="grid grid-cols-1 gap-2">
            {content.content.highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0 mt-1.5" />
                <span className="text-xs sm:text-sm leading-relaxed">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features */}
      {content.content.features && content.content.features.length > 0 && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
            {content.content.features.map((feature, index) => (
              <div key={index} className="bg-muted/50 rounded-lg p-2 sm:p-3 text-center">
                <span className="text-xs sm:text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specifications */}
      {content.content.specifications && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Details</h3>
          <div className="grid gap-2">
            {Object.entries(content.content.specifications).map(([key, value]) => (
              <div key={key} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 py-2 border-b border-border/50 last:border-0">
                <span className="font-medium text-sm sm:text-base">{key}</span>
                <span className="text-muted-foreground text-sm sm:text-base break-words">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Schedule & Pricing Side by Side */}
      {(content.content.schedule || content.content.pricing) && (
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {/* Schedule */}
          {content.content.schedule && (
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Schedule & Timing</h3>
              <div className="grid gap-2 sm:gap-3">
                {content.content.schedule.duration && (
                  <div className="flex items-start gap-2">
                    <Clock size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Duration: {content.content.schedule.duration}</span>
                  </div>
                )}
                {content.content.schedule.timing && (
                  <div className="flex items-start gap-2">
                    <Calendar size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Timing: {content.content.schedule.timing}</span>
                  </div>
                )}
                {content.content.schedule.availability && (
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Availability: {content.content.schedule.availability}</span>
                  </div>
                )}
                {content.content.schedule.seasons && (
                  <div>
                    <span className="font-medium text-sm sm:text-base">Best Seasons: </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {content.content.schedule.seasons.map((season, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {season}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pricing */}
          {content.content.pricing && (
            <div className="bg-gradient-to-r from-primary/5 to-gold/5 rounded-lg p-3 sm:p-4">
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Pricing</h3>
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary mb-2">
                {content.content.pricing.price}
                {content.content.pricing.period && (
                  <span className="text-xs sm:text-sm font-normal text-muted-foreground ml-2 block sm:inline">
                    {content.content.pricing.period}
                  </span>
                )}
              </div>
              
              {content.content.pricing.includes && (
                <div className="mt-3 sm:mt-4">
                  <h4 className="font-medium text-green-600 mb-2 text-sm sm:text-base">Includes:</h4>
                  <ul className="text-xs sm:text-sm space-y-1">
                    {content.content.pricing.includes.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {content.content.pricing.excludes && (
                <div className="mt-3 sm:mt-4">
                  <h4 className="font-medium text-red-600 mb-2 text-sm sm:text-base">Excludes:</h4>
                  <ul className="text-xs sm:text-sm space-y-1">
                    {content.content.pricing.excludes.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Contact Info */}
      {content.content.contact && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Contact Information</h3>
          <div className="grid gap-2 sm:gap-3">
            {content.content.contact.phone && (
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-muted-foreground flex-shrink-0" />
                <a href={`tel:${content.content.contact.phone}`} className="hover:text-primary text-sm sm:text-base break-all">
                  {content.content.contact.phone}
                </a>
              </div>
            )}
            {content.content.contact.email && (
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-muted-foreground flex-shrink-0" />
                <a href={`mailto:${content.content.contact.email}`} className="hover:text-primary text-sm sm:text-base break-all">
                  {content.content.contact.email}
                </a>
              </div>
            )}
            {content.content.contact.website && (
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-muted-foreground flex-shrink-0" />
                <a href={content.content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary text-sm sm:text-base">
                  Visit Website
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Gallery */}
      {content.gallery && content.gallery.images.length > 0 && (
        <div>
          <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Gallery</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {content.gallery.images.slice(0, 6).map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg">
                <img 
                  src={image} 
                  alt={content.gallery.captions?.[index] || `Gallery image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Items */}
      {content.relatedItems && content.relatedItems.length > 0 && (
        <div>
          <Separator className="mb-4 sm:mb-6" />
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Related</h3>
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {content.relatedItems.map((item, index) => (
              <div key={index} className="flex gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-xs sm:text-sm line-clamp-2">{item.title}</h4>
                  <Button variant="link" size="sm" className="p-0 h-auto text-xs mt-1">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderActions = () => {
    if (!content.actions) return null;

    return (
      <div className="flex flex-col gap-2 sm:gap-3">
        {content.actions.primary && (
          <Button 
            size="default"
            className="w-full text-sm sm:text-base"
            onClick={content.actions.primary.action}
          >
            {content.actions.primary.label}
          </Button>
        )}
        {content.actions.secondary && (
          <Button 
            variant="outline" 
            size="default"
            className="w-full text-sm sm:text-base"
            onClick={content.actions.secondary.action}
          >
            {content.actions.secondary.label}
          </Button>
        )}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-background rounded-lg shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {renderHeader()}
            
            <ScrollArea className="flex-1 p-3 sm:p-4 md:p-6">
              {renderContent()}
            </ScrollArea>

            {/* Actions at bottom for better mobile UX */}
            {content.actions && (
              <div className="p-3 sm:p-4 md:p-6 pt-0 border-t">
                {renderActions()}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DetailPopup;