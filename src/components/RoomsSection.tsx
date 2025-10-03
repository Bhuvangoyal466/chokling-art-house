import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Users, Ruler, Bed, Bath, Wifi, Coffee, Car, Eye, Home, Crown, Utensils, Wind } from "lucide-react";
import { AnimatedSection, AnimatedText, AnimatedCard, AnimatedButton } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";
import roomLuxury from "@/assets/room-luxury.jpg";
import sixBedMixed from "@/assets/6bedmixed.png";
import tripleSharedMixed from "@/assets/triplesharedmixed.png";
import femaleTriple from "@/assets/femaletriple.png";
import twinBedBalcony from "@/assets/twinbedbalcony.png";
import deluxeking from "@/assets/deluxeking.png";
import deluxemountain from "@/assets/deluxemountain.png";
import deluxekitchen from "@/assets/deluxekitchen.png";
import suitemountain from "@/assets/suitemountain.png";
import luxurymountain from "@/assets/luxurymountain.png";

const rooms = [
  {
    id: 1,
    name: "6-Bed Mixed Dormitory",
    category: "Dormitory",
    description: "Budget-friendly shared accommodation with comfortable bunk beds, daily housekeeping, Wi-Fi, and shared bathroom facilities. Perfect for backpackers and solo travelers.",
    amenities: [
      { name: "Bunk Bed", icon: Bed },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Shared Bathroom", icon: Bath },
      { name: "Mineral Water", icon: Coffee },
      { name: "Iron/Ironing Board", icon: Home },
      { name: "Lockers", icon: Home }
    ],
  image: sixBedMixed,
    size: "Shared Space",
    occupancy: "1 Guest",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 2,
    name: "Triple Sharing Mixed Dormitory",
    category: "Dormitory",
    description: "Comfortable 3-bed mixed dormitory with shared facilities and essential amenities for a pleasant stay.",
    amenities: [
      { name: "3 Beds", icon: Bed },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Shared Bathroom", icon: Bath },
      { name: "Mineral Water", icon: Coffee },
      { name: "Iron/Ironing Board", icon: Home },
      { name: "In-room Dining", icon: Utensils }
    ],
  image: tripleSharedMixed,
    size: "Shared Space",
    occupancy: "1 Guest",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 3,
    name: "Female Triple Share Dormitory",
    category: "Dormitory",
    description: "Safe and comfortable female-only dormitory with 3 beds, perfect for solo female travelers seeking a secure environment.",
    amenities: [
      { name: "3 Beds", icon: Bed },
      { name: "Female Only", icon: Users },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Shared Bathroom", icon: Bath },
      { name: "Mineral Water", icon: Coffee },
      { name: "Iron/Ironing Board", icon: Home }
    ],
  image: femaleTriple,
    size: "Shared Space",
    occupancy: "1 Guest",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 4,
    name: "Twin Bed Dormitory with Balcony",
    category: "Dormitory Premium",
    description: "Upgraded twin dormitory featuring a private balcony with stunning mountain views and enhanced amenities for a comfortable stay.",
    amenities: [
      { name: "Twin Bed", icon: Bed },
      { name: "Private Balcony", icon: Eye },
      { name: "Mountain View", icon: Eye },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Laundry Service", icon: Home },
      { name: "Heater (Winter)", icon: Wind }
    ],
  image: twinBedBalcony,
    size: "Shared with Balcony",
    occupancy: "1-2 Guests",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 5,
    name: "Deluxe Room - King Bed",
    category: "Private Room",
    description: "Spacious private room with king bed, private bathroom, and modern amenities for couples or guests seeking comfort and privacy.",
    amenities: [
      { name: "King Bed", icon: Bed },
      { name: "Private Bathroom", icon: Bath },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Mineral Water", icon: Coffee },
      { name: "Laundry Service", icon: Home },
      { name: "Heater (Seasonal)", icon: Wind }
    ],
  image: deluxeking,
    size: "Private Room",
    occupancy: "2 Adults",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 6,
    name: "Deluxe Room - Monastery & Mountain View",
    category: "Private Room",
    description: "Private room with breathtaking monastery and mountain views, king bed, and premium amenities for an unforgettable experience.",
    amenities: [
      { name: "King Bed", icon: Bed },
      { name: "Monastery View", icon: Eye },
      { name: "Mountain View", icon: Eye },
      { name: "Private Bathroom", icon: Bath },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Mineral Water", icon: Coffee },
      { name: "Laundry Service", icon: Home }
    ],
  image: deluxemountain,
    size: "Private Room",
    occupancy: "2 Adults",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: true,
  },
  {
    id: 7,
    name: "Deluxe Room with Kitchen - Monastery View",
    category: "Private Room",
    description: "Self-catering room with kitchenette, stunning monastery and mountain views, perfect for extended stays and culinary enthusiasts.",
    amenities: [
      { name: "King Bed", icon: Bed },
      { name: "Kitchenette", icon: Utensils },
      { name: "Monastery View", icon: Eye },
      { name: "Mountain View", icon: Eye },
      { name: "Private Bathroom", icon: Bath },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "In-room Dining", icon: Utensils },
      { name: "Laundry Service", icon: Home }
    ],
  image: deluxekitchen,
    size: "Private Room + Kitchen",
    occupancy: "2 Adults",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 8,
    name: "Suite Room - Monastery & Mountain View",
    category: "Luxury Suite",
    description: "Spacious suite with separate living area, king bed, and panoramic monastery and mountain views for the ultimate luxury experience.",
    amenities: [
      { name: "King Bed", icon: Bed },
      { name: "Living Area", icon: Home },
      { name: "Monastery View", icon: Eye },
      { name: "Mountain View", icon: Eye },
      { name: "Private Bathroom", icon: Bath },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Iron/Ironing Board", icon: Home },
      { name: "Laundry Service", icon: Home },
      { name: "Heater Available", icon: Wind }
    ],
  image: suitemountain,
    size: "Suite",
    occupancy: "2 Adults",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
  {
    id: 9,
    name: "Luxury Studio - Monastery & Mountain View",
    category: "Luxury Suite",
    description: "Premium studio apartment with balcony/terrace, air conditioning, and luxury amenities offering the finest accommodation experience.",
    amenities: [
      { name: "Studio Layout", icon: Home },
      { name: "Air Conditioning", icon: Wind },
      { name: "Balcony/Terrace", icon: Eye },
      { name: "Monastery View", icon: Eye },
      { name: "Mountain View", icon: Eye },
      { name: "Private Bathroom", icon: Bath },
      { name: "Wi-Fi", icon: Wifi },
      { name: "Daily Housekeeping", icon: Home },
      { name: "Mineral Water", icon: Coffee },
      { name: "Iron/Ironing Board", icon: Home },
      { name: "Laundry Service", icon: Home }
    ],
  image: luxurymountain,
    size: "Luxury Studio",
    occupancy: "2 Adults",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false,
  },
];

const RoomsSection = () => {
  const { ref, inView } = useScrollAnimation(0.1);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRooms = selectedCategory === "All" 
    ? rooms 
    : rooms.filter(room => {
        if (selectedCategory === "Dormitory") {
          return room.category === "Dormitory" || room.category === "Dormitory Premium";
        }
        return room.category === selectedCategory;
      });

  return (
    <AnimatedSection 
      id="rooms" 
      className="py-24 bg-gradient-to-br from-muted/20 via-background to-muted/30 relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <motion.div
          className="absolute top-20 right-20 w-48 h-48 bg-gradient-to-br from-gold/12 to-primary/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-32 left-16 w-36 h-36 bg-gradient-to-br from-secondary/15 to-accent/8 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
        <motion.div
          className="absolute top-1/3 left-1/3 w-28 h-28 bg-gradient-to-br from-primary/10 to-gold/8 rounded-full blur-xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedText
            variant="slide"
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-primary via-amber-600 to-orange-600 bg-clip-text text-transparent mb-6"
          >
            Rooms & Suites
          </AnimatedText>
          
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-6 rounded-full"
            initial={{ width: 0 }}
            animate={inView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            ref={ref}
          />
          
          <AnimatedText
            variant="fade"
            delay={0.3}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            From budget-friendly dormitories to luxury suites with monastery views, discover your perfect sanctuary in the heart of the Himalayas
          </AnimatedText>
          
          {/* Room Stats */}
          <motion.div
            className="flex justify-center items-center gap-8 mt-8 text-sm text-gray-500"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <Bed size={16} className="text-amber-500" />
              <span>9 Room Types</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-amber-500" />
              <span>Mountain & Monastery Views</span>
            </div>
            <div className="flex items-center gap-2">
              <Crown size={16} className="text-amber-500" />
              <span>Budget to Luxury Options</span>
            </div>
          </motion.div>
        </div>

        {/* Room Categories Filter */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-card/50 backdrop-blur-sm rounded-full p-1 border border-border/20">
            {["All", "Dormitory", "Private Room", "Luxury Suite"].map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  category === selectedCategory 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/10"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Rooms Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          key={selectedCategory}
        >
          {filteredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              variants={staggerItem}
              className={`group ${room.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <AnimatedCard
                hoverEffect="lift"
                className={`bg-gradient-to-br ${room.gradient} backdrop-blur-sm border ${room.borderColor} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full relative ${room.featured ? 'ring-2 ring-amber-300/50 transform scale-[1.02]' : ''}`}
              >
                {/* Category Badge */}
                <motion.div
                  className={`absolute top-4 left-4 z-20 px-3 py-1 ${room.categoryColor} text-xs font-semibold rounded-full shadow-sm`}
                  initial={{ scale: 0, x: -10 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {room.category}
                </motion.div>

                {/* Featured Badge */}
                {room.featured && (
                  <motion.div
                    className="absolute top-4 right-4 z-20 px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    ⭐ Most Popular
                  </motion.div>
                )}

                {/* Image Section */}
                <div className="relative overflow-hidden h-56">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
                
                {/* Content Section */}
                <div className="p-6">
                  {/* Room Title */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                      {room.name}
                    </h3>
                    
                    {/* Room Details */}
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Ruler size={14} className="text-gray-400" />
                        <span>{room.size}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={14} className="text-gray-400" />
                        <span>{room.occupancy}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                    {room.description}
                  </p>
                  
                  {/* Amenities Grid */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Amenities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {room.amenities.slice(0, 6).map((amenity, i) => {
                        const IconComponent = amenity.icon;
                        return (
                          <motion.div
                            key={i}
                            className="flex items-center gap-2 text-xs text-gray-600 p-2 bg-white/50 rounded-lg hover:bg-white/80 transition-colors duration-200"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <IconComponent size={12} className="text-gray-500 flex-shrink-0" />
                            <span className="truncate">{amenity.name}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                {/* Card Border Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border-2 ${
                    room.featured 
                      ? 'border-amber-300/30 group-hover:border-amber-400/60' 
                      : 'border-transparent group-hover:border-gray-200'
                  } transition-all duration-500`}
                  initial={false}
                />
              </AnimatedCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default RoomsSection;
