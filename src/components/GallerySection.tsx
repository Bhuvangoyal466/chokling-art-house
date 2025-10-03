import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Play } from "lucide-react";
import { AnimatedSection, AnimatedText } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { DetailPopup } from "./ui/detail-popup";
import { galleryData, getGalleryDetailContent } from "@/data/experiencesData";
import Lightbox from "./Lightbox";

// Import all gallery images
import adventurehubImg from "@/assets/gallery/adventurehub.png";
import bikingImg from "@/assets/gallery/biking.png";
import campingImg from "@/assets/gallery/camping.png";
import cartoonImg from "@/assets/gallery/cartoon.JPG";
import drawingroomImg from "@/assets/gallery/drawingroom.jpg";
import heroHimalayaImg from "@/assets/gallery/hero-himalaya.jpg";
import heroimgImg from "@/assets/gallery/heroimg.png";
import lobbyImg from "@/assets/gallery/lobby.jpg";
import monasteryImg from "@/assets/gallery/monastery.jpg";
import monastery2Img from "@/assets/gallery/monastery2.jpg";
import receptionImg from "@/assets/gallery/reception.JPG";
import restaurantImg from "@/assets/gallery/restaurant.jpg";
import restaurant2Img from "@/assets/gallery/restaurant2.jpg";
import rooftopImg from "@/assets/gallery/rooftop.jpg";
import rooftop2Img from "@/assets/gallery/rooftop2.jpg";
import roomImg from "@/assets/gallery/room.jpg";
import room2Img from "@/assets/gallery/room2.jpg";
import room3Img from "@/assets/gallery/room3.jpg";
import room4Img from "@/assets/gallery/room4.jpg";
import room5Img from "@/assets/gallery/room5.jpg";
import templeImg from "@/assets/gallery/temple.JPG";

const galleryImages = [
  // Views & Landscapes
  { 
    src: heroHimalayaImg, 
    alt: "Himalayan Mountain Panorama",
    category: "Views",
    isVideo: false
  },
  { 
    src: heroimgImg, 
    alt: "Scenic Mountain Vista",
    category: "Views",
    isVideo: false
  },
  
  // Rooms & Accommodation
  { 
    src: roomImg, 
    alt: "Luxury Heritage Room",
    category: "Rooms",
    isVideo: false
  },
  { 
    src: room2Img, 
    alt: "Comfortable Guest Room",
    category: "Rooms",
    isVideo: false
  },
  { 
    src: room3Img, 
    alt: "Traditional Mountain Room",
    category: "Rooms",
    isVideo: false
  },
  { 
    src: room4Img, 
    alt: "Cozy Room Interior",
    category: "Rooms",
    isVideo: false
  },
  { 
    src: room5Img, 
    alt: "Premium Suite",
    category: "Rooms",
    isVideo: false
  },
  
  // Restaurant & Dining
  { 
    src: restaurantImg, 
    alt: "Traditional Dining Area",
    category: "Dining",
    isVideo: false
  },
  { 
    src: restaurant2Img, 
    alt: "Restaurant Interior",
    category: "Dining",
    isVideo: false
  },
  
  // Rooftop & Outdoor Areas
  { 
    src: rooftopImg, 
    alt: "Rooftop Terrace View",
    category: "Rooftop",
    isVideo: false
  },
  { 
    src: rooftop2Img, 
    alt: "Rooftop Dining Space",
    category: "Rooftop",
    isVideo: false
  },
  
  // Monastery & Spiritual
  { 
    src: monasteryImg, 
    alt: "Traditional Monastery",
    category: "Spiritual",
    isVideo: false
  },
  { 
    src: monastery2Img, 
    alt: "Monastery Interior",
    category: "Spiritual",
    isVideo: false
  },
  { 
    src: templeImg, 
    alt: "Sacred Temple",
    category: "Spiritual",
    isVideo: false
  },
  
  // Common Areas & Facilities
  { 
    src: lobbyImg, 
    alt: "Welcome Lobby",
    category: "Facilities",
    isVideo: false
  },
  { 
    src: receptionImg, 
    alt: "Reception Area",
    category: "Facilities",
    isVideo: false
  },
  { 
    src: drawingroomImg, 
    alt: "Drawing Room",
    category: "Facilities",
    isVideo: false
  },
  { 
    src: cartoonImg, 
    alt: "Artistic Decoration",
    category: "Facilities",
    isVideo: false
  },
  
  // Adventure & Activities
  { 
    src: adventurehubImg, 
    alt: "Adventure Hub",
    category: "Adventure",
    isVideo: false
  },
  { 
    src: bikingImg, 
    alt: "Mountain Biking",
    category: "Adventure",
    isVideo: false
  },
  { 
    src: campingImg, 
    alt: "Camping Experience",
    category: "Adventure",
    isVideo: false
  },
];

const categories = ["All", "Views", "Rooms", "Dining", "Rooftop", "Spiritual", "Facilities", "Adventure"];

const GallerySection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<string | null>(null);
  const [isGalleryPopupOpen, setIsGalleryPopupOpen] = useState(false);
  const { ref, inView } = useScrollAnimation(0.1);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => {
      const nextIndex = (prev + 1) % filteredImages.length;
      return nextIndex;
    });
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => {
      const prevIndex = (prev - 1 + filteredImages.length) % filteredImages.length;
      return prevIndex;
    });
  };

  const handleViewFullGallery = () => {
    setSelectedGalleryCategory('landscapes'); // Default to landscapes gallery
    setIsGalleryPopupOpen(true);
  };

  const handleCloseGalleryPopup = () => {
    setIsGalleryPopupOpen(false);
    setSelectedGalleryCategory(null);
  };

  // Masonry grid layout calculation
  const getItemSpan = (index: number) => {
    const spans = ["md:col-span-1 md:row-span-1", "md:col-span-2 md:row-span-1", "md:col-span-1 md:row-span-2"];
    return spans[index % spans.length];
  };

  return (
    <AnimatedSection 
      id="gallery" 
      className="py-24 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-gold/30 to-primary/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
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
            Gallery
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
            A glimpse into the beauty and serenity of Chokling Art House
          </AnimatedText>
        </div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gold text-primary-foreground shadow-lg"
                  : "bg-background/50 backdrop-blur-sm text-muted-foreground hover:bg-gold/20 hover:text-foreground"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            exit="hidden"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                variants={staggerItem}
                layout
                onClick={() => openLightbox(index)}
                className={`relative overflow-hidden rounded-xl shadow-card hover:shadow-elegant transition-all duration-500 group cursor-pointer ${getItemSpan(index)}`}
              >
                {/* Image */}
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  layoutId={`image-${index}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={false}
                />
                
                {/* Content Overlay */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={false}
                >
                  {/* Category Badge */}
                  <div className="self-start">
                    <span className="px-3 py-1 bg-background/20 backdrop-blur-sm text-primary-foreground text-xs font-medium rounded-full">
                      {image.category}
                    </span>
                  </div>
                  
                  {/* Bottom Content */}
                  <div className="flex items-end justify-between">
                    <div>
                      <h4 className="text-primary-foreground font-medium text-sm mb-1">
                        {image.alt}
                      </h4>
                    </div>
                    
                    <motion.div
                      className="w-10 h-10 bg-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gold/40"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {image.isVideo ? (
                        <Play size={16} className="text-primary-foreground ml-0.5" />
                      ) : (
                        <Search size={16} className="text-primary-foreground" />
                      )}
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Video Indicator */}
                {image.isVideo && (
                  <motion.div
                    className="absolute top-4 right-4 w-8 h-8 bg-gold/90 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <Play size={14} className="text-primary-foreground ml-0.5" />
                  </motion.div>
                )}
                
                {/* Hover Border Effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-gold/0 group-hover:border-gold/30 transition-all duration-500"
                  initial={false}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-gold to-primary text-primary-foreground font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleViewFullGallery}
          >
            View Full Gallery
          </motion.button>
        </motion.div>

        {/* Enhanced Lightbox */}
        <AnimatePresence>
          {lightboxOpen && (
            <Lightbox
              images={filteredImages}
              currentIndex={currentImageIndex}
              onClose={closeLightbox}
              onNext={nextImage}
              onPrev={prevImage}
            />
          )}
        </AnimatePresence>

        {/* Gallery Detail Popup */}
        {selectedGalleryCategory && (
          <DetailPopup
            isOpen={isGalleryPopupOpen}
            onClose={handleCloseGalleryPopup}
            content={getGalleryDetailContent(selectedGalleryCategory)!}
          />
        )}
      </div>
    </AnimatedSection>
  );
};

export default GallerySection;
