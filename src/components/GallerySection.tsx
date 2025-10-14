import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Play } from "lucide-react";
import { AnimatedSection, AnimatedText } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { optimizeCloudinaryUrl } from "@/utils/imageOptimization";

import Lightbox from "./Lightbox";

// Import all gallery images
import adventurehubImg from "@/assets/gallery/adventurehub.png";
import bikingImg from "@/assets/gallery/biking.png";
import campingImg from "@/assets/gallery/camping.png";
import drawingroomImg from "@/assets/gallery/drawingroom.jpg";
import heroHimalayaImg from "@/assets/gallery/hero-himalaya.jpg";
import heroimgImg from "@/assets/gallery/heroimg.png";
import lobbyImg from "@/assets/gallery/lobby.jpg";
import monasteryImg from "@/assets/gallery/monastery.jpg";
import monastery2Img from "@/assets/gallery/monastery2.jpg";
import restaurantImg from "@/assets/gallery/restaurant.jpg";
import restaurant2Img from "@/assets/gallery/restaurant2.jpg";
import rooftopImg from "@/assets/gallery/rooftop.jpg";
import rooftop2Img from "@/assets/gallery/rooftop2.jpg";
import roomImg from "@/assets/gallery/room.jpg";
import room2Img from "@/assets/gallery/room2.jpg";
import room3Img from "@/assets/gallery/room3.jpg";
import room4Img from "@/assets/gallery/room4.jpg";
import room5Img from "@/assets/gallery/room5.jpg";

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
  
  // Rooms & Accommodation - Local Asset Images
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

  // Six-Bed Dormitory - Cloudinary Images (Optimized)
  {
    src: optimizeCloudinaryUrl('https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9237_rvz55a.jpg', { width: 600, quality: 'auto:good' }),
    alt: "Six-Bed Dormitory Room View 1",
    category: "Rooms",
    isVideo: false
  },
  {
    src: optimizeCloudinaryUrl('https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9239_pmxzwx.jpg', { width: 600, quality: 'auto:good' }),
    alt: "Six-Bed Dormitory Room View 2",
    category: "Rooms",
    isVideo: false
  },
  {
    src: optimizeCloudinaryUrl('https://res.cloudinary.com/divjsroxw/image/upload/v1760256994/_DSC9240_gons8e.jpg', { width: 600, quality: 'auto:good' }),
    alt: "Six-Bed Dormitory Room View 3",
    category: "Rooms",
    isVideo: false
  },
  {
    src: optimizeCloudinaryUrl('https://res.cloudinary.com/divjsroxw/image/upload/v1760256995/_DSC9241_tbbc6e.jpg', { width: 600, quality: 'auto:good' }),
    alt: "Six-Bed Dormitory Room View 4",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256996/_DSC9256_hhwxmi.jpg',
    alt: "Six-Bed Dormitory Room View 5",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256996/_DSC9252_im9f7j.jpg',
    alt: "Six-Bed Dormitory Room View 6",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256996/_DSC9258_vazzye.jpg',
    alt: "Six-Bed Dormitory Room View 7",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256996/_DSC9245_wvorxj.jpg',
    alt: "Six-Bed Dormitory Room View 8",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256995/_DSC9249_crbzg4.jpg',
    alt: "Six-Bed Dormitory Room View 9",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760256996/_DSC9246_lt7zi2.jpg',
    alt: "Six-Bed Dormitory Room View 10",
    category: "Rooms",
    isVideo: false
  },

  // Triple Shared Rooms - Cloudinary Images
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176400/_DSC9301_dbakgn.jpg',
    alt: "Triple Shared Room Interior 1",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176402/_DSC9297_cdvwt8.jpg',
    alt: "Triple Shared Room Interior 2",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176402/_DSC9296_hz1g93.jpg',
    alt: "Triple Shared Room Interior 3",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176403/_DSC9295_lhr1ze.jpg',
    alt: "Triple Shared Room Interior 4",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176403/_DSC9294_zcupyz.jpg',
    alt: "Triple Shared Room Interior 5",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176407/_DSC9299_t3samd.jpg',
    alt: "Triple Shared Room Interior 6",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176411/_DSC9302_tkgcrd.jpg',
    alt: "Triple Shared Room Interior 7",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176412/_DSC9307_ee6qzl.jpg',
    alt: "Triple Shared Room Interior 8",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760176413/_DSC9303_x8t5db.jpg',
    alt: "Triple Shared Room Interior 9",
    category: "Rooms",
    isVideo: false
  },

  // Luxury Suite Rooms - Cloudinary Images
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257071/04_tsslst.jpg',
    alt: "Luxury Suite Premium Room 1",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257071/03_s2o0dj.jpg',
    alt: "Luxury Suite Premium Room 2",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257071/06_liygka.jpg',
    alt: "Luxury Suite Premium Room 3",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257070/01_loroko.jpg',
    alt: "Luxury Suite Premium Room 4",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257070/05_mmtufn.jpg',
    alt: "Luxury Suite Premium Room 5",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257078/08_svphjz.jpg',
    alt: "Luxury Suite Premium Room 6",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257071/02_yfbppq.jpg',
    alt: "Luxury Suite Premium Room 7",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257084/10_scvvgq.jpg',
    alt: "Luxury Suite Premium Room 8",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257083/07_slyboo.jpg',
    alt: "Luxury Suite Premium Room 9",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257088/13_h16sbn.jpg',
    alt: "Luxury Suite Premium Room 10",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257084/12_sihwmt.jpg',
    alt: "Luxury Suite Premium Room 11",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257083/09_uxzq58.jpg',
    alt: "Luxury Suite Premium Room 12",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257082/11_vsjygf.jpg',
    alt: "Luxury Suite Premium Room 13",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257093/15_h1hemb.jpg',
    alt: "Luxury Suite Premium Room 14",
    category: "Rooms",
    isVideo: false
  },

  // Twin Room with Balcony - Cloudinary Images
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257207/_DSC9328_ugdfip.jpg',
    alt: "Twin Room with Balcony - Monastery View 1",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257208/_DSC9330_gsuhcl.jpg',
    alt: "Twin Room with Balcony - Monastery View 2",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257208/_DSC9332_grd2p5.jpg',
    alt: "Twin Room with Balcony - Monastery View 3",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257208/_DSC9344_gaioox.jpg',
    alt: "Twin Room with Balcony - Monastery View 4",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257209/_DSC9338_yv98nf.jpg',
    alt: "Twin Room with Balcony - Monastery View 5",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257209/_DSC9350_cbodms.jpg',
    alt: "Twin Room with Balcony - Monastery View 6",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257209/_DSC9346_pag5ow.jpg',
    alt: "Twin Room with Balcony - Monastery View 7",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257209/_DSC9354_logi3p.jpg',
    alt: "Twin Room with Balcony - Monastery View 8",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257210/_DSC9360_gkdtxt.jpg',
    alt: "Twin Room with Balcony - Monastery View 9",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257210/_DSC9357_lziygw.jpg',
    alt: "Twin Room with Balcony - Monastery View 10",
    category: "Rooms",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760257211/_DSC9362_c1tfip.jpg',
    alt: "Twin Room with Balcony - Monastery View 11",
    category: "Rooms",
    isVideo: false
  },
  
  // Restaurant & Dining - Local Asset Images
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

  // Chokling Art Cafe - Cloudinary Images
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262915/_DSC9624_to8ylg.jpg',
    alt: "Chokling Art Café - Himalayan Tea Service",
    category: "Dining",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262917/_DSC9598_osonsl.jpg',
    alt: "Chokling Art Café - Home-style Dining",
    category: "Dining",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262915/_DSC9601_igrp1l.jpg',
    alt: "Chokling Art Café - Breakfast Setup",
    category: "Dining",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262914/_DSC9568_bbtxeh.jpg',
    alt: "Chokling Art Café - Authentic Flavors",
    category: "Dining",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262913/_DSC9562_gcjjcl.jpg',
    alt: "Chokling Art Café - Continental Menu",
    category: "Dining",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760262895/_DSC9558_xscdeq.jpg',
    alt: "Chokling Art Café - Cozy Atmosphere",
    category: "Dining",
    isVideo: false
  },
  
  // Rooftop & Outdoor Areas - Local Asset Images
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

  // Rooftop Restaurant - Cloudinary Images
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760263543/_DSC8428_j5s4ns.jpg',
    alt: "Rooftop Restaurant - Monastery Views",
    category: "Rooftop",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760263543/_DSC8430_ydekrb.jpg',
    alt: "Rooftop Restaurant - Mountain Vista Dining",
    category: "Rooftop",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760263544/_DSC8432_ld6cb4.jpg',
    alt: "Rooftop Restaurant - Open-air Terrace",
    category: "Rooftop",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760263545/_DSC8427_oybdbl.jpg',
    alt: "Rooftop Restaurant - Scenic Dining",
    category: "Rooftop",
    isVideo: false
  },
  {
    src: 'https://res.cloudinary.com/divjsroxw/image/upload/v1760263546/_DSC8433_m9dqnp.jpg',
    alt: "Rooftop Restaurant - Panoramic Views",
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
  
  // Common Areas & Facilities
  { 
    src: lobbyImg, 
    alt: "Welcome Lobby",
    category: "Facilities",
    isVideo: false
  },
  { 
    src: drawingroomImg, 
    alt: "Drawing Room",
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
    // Open lightbox with all images from current category
    setCurrentImageIndex(0);
    setLightboxOpen(true);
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
            className="text-4xl md:text-5xl font-baron font-bold text-primary mb-6"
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
            className="text-lg text-muted-foreground max-w-2xl mx-auto font-content"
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
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] gap-2 sm:gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            exit="hidden"
          >
            {filteredImages.slice(0, 8).map((image, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                variants={staggerItem}
                layout
                onClick={() => openLightbox(index)}
                className={`relative overflow-hidden rounded-lg sm:rounded-xl shadow-card hover:shadow-elegant transition-all duration-500 group cursor-pointer ${index < 6 ? getItemSpan(index) : 'md:col-span-1 md:row-span-1'}`}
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
                  className="absolute inset-0 flex flex-col justify-between p-2 sm:p-4 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={false}
                >
                  
                  
                  {/* Bottom Content */}
                  <div className="flex items-end justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-primary-foreground font-medium text-xs sm:text-sm mb-1 line-clamp-2">
                        {image.alt}
                      </h4>
                    </div>
                    
                    <motion.div
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gold/40 flex-shrink-0 ml-2"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {image.isVideo ? (
                        <Play size={14} className="sm:w-4 sm:h-4 text-primary-foreground ml-0.5" />
                      ) : (
                        <Search size={14} className="sm:w-4 sm:h-4 text-primary-foreground" />
                      )}
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Video Indicator */}
                {image.isVideo && (
                  <motion.div
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 bg-gold/90 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <Play size={12} className="sm:w-3.5 sm:h-3.5 text-primary-foreground ml-0.5" />
                  </motion.div>
                )}
                
                {/* Hover Border Effect */}
                <motion.div
                  className="absolute inset-0 rounded-lg sm:rounded-xl border-2 border-gold/0 group-hover:border-gold/30 transition-all duration-500"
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


      </div>
    </AnimatedSection>
  );
};

export default GallerySection;
