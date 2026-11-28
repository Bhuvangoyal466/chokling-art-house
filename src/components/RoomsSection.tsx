import sixBedDorm from "@/assets/6bedmixed.png";
import tripleDorm from "@/assets/triplesharedmixed.png";
import luxurySuite from "@/assets/suitemountain.png";
import twinBalcony from "@/assets/twinbedbalcony.png";
import doubleRoom from "@/assets/deluxeking.png";
import apartment from "@/assets/deluxekitchen.png";
import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Users, Ruler, Bed, Bath, Wifi, Coffee, Eye, Home, Crown, Utensils, Tv, Lock, Phone, Mail, 
  Mountain, Building, Droplets, Shield, Sofa, Sparkles, WashingMachine, 
  Car, Dumbbell, MapPin, Wind, Thermometer, LucideIcon 
} from "lucide-react";
import { AnimatedSection, AnimatedText, AnimatedCard } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";
import { DetailPopup, DetailPopupContent } from "./ui/detail-popup";
import { AutoScrollCarousel } from "./ui/auto-scroll-carousel";
import { ContactPopup } from "./ui/contact-popup";


// Type definitions
interface Amenity {
  name: string;
  icon: LucideIcon;
}

interface Room {
  id: number;
  name: string;
  category: string;
  description: string;
  amenities: Amenity[];
  image: string;
  images: string[];
  size: string;
  occupancy: string;
  gradient: string;
  borderColor: string;
  categoryColor: string;
  featured: boolean;
}

const rooms: Room[] = [
  {
    id: 5,
    name: "6 Bed Bunk Dorm - Monastery & Mountain View",
    category: "Shared Dorm",
    description: "A comfortable bed in a shared 6-bed dormitory, offering stunning monastery and mountain views. Ideal for solo travelers seeking community.",
    amenities: [
      { name: "Monastery View", icon: Building },
      { name: "Mountain View", icon: Mountain },
      { name: "Attached Washroom", icon: Bath },
      { name: "Locker", icon: Lock },
      { name: "Shared Living Area", icon: Sofa },
      { name: "Toiletries", icon: Sparkles },
      { name: "Drinking Water", icon: Droplets },
      { name: "Wi-Fi", icon: Wifi }
    ],
    image: sixBedDorm,
    images: [sixBedDorm],
    size: "Shared Dorm",
    occupancy: "1 Adult",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false
  },

  {
    id: 6,
    name: "Single Bed in a Triple Bed Dormitory",
    category: "Shared Dorm",
    description: "An affordable and cozy single bed in a 3-bed shared dormitory. Perfect for budget-conscious travelers looking for a comfortable stay.",
    amenities: [
      { name: "Attached Washroom", icon: Bath },
      { name: "Locker", icon: Lock },
      { name: "Shared Living Area", icon: Sofa },
      { name: "Toiletries", icon: Sparkles },
      { name: "Drinking Water", icon: Droplets },
      { name: "Wi-Fi", icon: Wifi }
    ],
    image: tripleDorm,
    images: [tripleDorm],
    size: "Shared Dorm",
    occupancy: "1 Adult",
    gradient: "from-slate-50 to-slate-100",
    borderColor: "border-slate-200",
    categoryColor: "bg-slate-100 text-slate-800",
    featured: false
  },
  {
    id: 9,
      name: "Double Bed Luxury Suite with Balcony and Monastery View",
      category: "Luxury Suite",
      description: "Experience unparalleled luxury in our spacious suite, featuring a plush king-size bed and a separate living area.",
      amenities: [
        { name: "King Bed", icon: Bed },
        { name: "Private Balcony", icon: Wind },
        { name: "Monastery View", icon: Building },
        { name: "Mountain View", icon: Mountain },
        { name: "Separate Living Area", icon: Sofa },
        { name: "Private Bathroom", icon: Bath },
        { name: "Wi-Fi", icon: Wifi },
        { name: "Television", icon: Tv }
      ],
      image: luxurySuite,
      images: [luxurySuite],
      size: "Luxury Suite",
      occupancy: "2 Adults",
      gradient: "from-slate-50 to-slate-100",
      borderColor: "border-slate-200",
      categoryColor: "bg-slate-100 text-slate-800",
      featured: true
    },
    {
      id: 8,
      name: "Twin Room with Balcony - Monastery & Mountain View",
      category: "Private Room",
      description: "A private twin room featuring two separate beds, a balcony with spectacular monastery and mountain views for a relaxing stay.",
      amenities: [
        { name: "Twin Beds", icon: Bed },
        { name: "Balcony", icon: Wind },
        { name: "Monastery View", icon: Building },
        { name: "Mountain View", icon: Mountain },
        { name: "Attached Washroom", icon: Bath },
        { name: "Locker", icon: Lock },
        { name: "Toiletries", icon: Sparkles },
        { name: "Drinking Water", icon: Droplets },
        { name: "Wi-Fi", icon: Wifi }
      ],
      image: twinBalcony,
      images: [twinBalcony],
      size: "Private Room",
      occupancy: "2 Adults",
      gradient: "from-slate-50 to-slate-100",
      borderColor: "border-slate-200",
      categoryColor: "bg-slate-100 text-slate-800",
      featured: false
    },
    
    {
      id: 10,
      name: "Double Room without View",
      category: "Private Room",
      description: "A comfortable private room with a double bed, Perfect for couples or solo travelers.",
      amenities: [
        { name: "Double Bed", icon: Bed },
        { name: "Attached Washroom", icon: Bath },
        { name: "Locker", icon: Lock },
        { name: "Toiletries", icon: Sparkles },
        { name: "Drinking Water", icon: Droplets },
        { name: "Wi-Fi", icon: Wifi }
      ],
      image: doubleRoom,
      images: [doubleRoom],
      size: "Private Room",
      occupancy: "2 Adults",
      gradient: "from-slate-50 to-slate-100",
      borderColor: "border-slate-200",
      categoryColor: "bg-slate-100 text-slate-800",
      featured: false
    },    
    {
      id: 13,
      name: "Apartment with Mountain View",
      category: "Apartment",
      description: "A full apartment with a separate bedroom, living area, and kitchenette, offering spectacular mountain views. Perfect for families or longer stays.",
      amenities: [
        { name: "King Bed", icon: Bed },
        { name: "Sofa Bed", icon: Bed },
        { name: "Mountain View", icon: Mountain },
        { name: "Kitchenette", icon: Coffee },
        { name: "Attached Washroom", icon: Bath },
        { name: "Locker", icon: Lock },
        { name: "Toiletries", icon: Sparkles },
        { name: "Drinking Water", icon: Droplets },
        { name: "Wi-Fi", icon: Wifi }
      ],
      image: apartment,
      images: [apartment],
      size: "Apartment",
      occupancy: "4 Adults",
      gradient: "from-slate-50 to-slate-100",
      borderColor: "border-slate-200",
      categoryColor: "bg-slate-100 text-slate-800",
      featured: true
    }
];

const RoomsSection = () => {
  const { ref, inView } = useScrollAnimation(0.1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isDetailPopupOpen, setIsDetailPopupOpen] = useState(false);
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  const filteredRooms = selectedCategory === "All" 
    ? rooms 
    : rooms.filter(room => {
        if (selectedCategory === "Dormitory") {
          return room.category === "Dormitory" || room.category === "Dormitory Premium";
        }
        return room.category === selectedCategory;
      });

  const handleRoomClick = (room: Room) => {
    // console.log('handleRoomClick called with:', room.name);
    setSelectedRoom(room);
    setIsDetailPopupOpen(true);
    // console.log('Popup should be open now');
  };

  const createRoomDetailContent = (room: Room): DetailPopupContent => {
    return {
      type: 'room',
      title: room.name,
      subtitle: room.description,
      mainImage: room.image,
      gallery: {
        images: room.images || [room.image],
        captions: room.images?.map((_, index) => `${room.name} - View ${index + 1}`)
      },
      content: {
        features: room.amenities.map((amenity: Amenity) => amenity.name),
        specifications: {
          "Room Type": room.category,


          "Occupancy": room.occupancy,
          "View": room.amenities.filter((a: Amenity) => a.name.includes("View")).map((a: Amenity) => a.name).join(", ") || "Mountain views"
        },
        contact: {
          phone: "+91 9888474447",
          email: "thechoklingbir@gmail.com"
        }
      },
      actions: {
        primary: {
          label: "Book Now",
          action: () => {
            // This will be handled by the new Book Now buttons in the popup
          }
        }
      }
    };
  };

  return (
    <AnimatedSection 
      id="rooms" 
      className=" bg-gradient-to-br from-muted/20 via-background to-muted/30 relative overflow-hidden"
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

      <div className="container mx-auto mt-20 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedText
            variant="slide"
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-primary  bg-clip-text text-primary mb-6"
          >
            Rooms & Suites
          </AnimatedText>
          
          <motion.div 
            className="w-24 h-1 bg-gold mx-auto mb-6 rounded-full"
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
              <Bed size={16} className="text-primary" />
              <span>7+ Room Types</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-primary" />
              <span>Mountain & Monastery Views</span>
            </div>
            <div className="flex items-center gap-2">
              <Crown size={16} className="text-primary" />
              <span>Budget to Luxury Options</span>
            </div>
          </motion.div>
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
                className={`bg-gradient-to-br ${room.gradient} backdrop-blur-sm border ${room.borderColor} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full relative ${room.featured ? 'ring-2 ring-secondary/50 transform scale-[1.02]' : ''}`}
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
                    className="absolute top-4 right-4 z-20 px-3 py-1 bg-secondary text-white text-xs font-bold rounded-full shadow-lg"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    ⭐ Most Popular
                  </motion.div>
                )}

                {/* Image Section - Static Image */}
                <div className="relative overflow-hidden h-40">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                </div>
                
                {/* Content Section */}
                <div className="p-4">
                  {/* Room Title */}
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-secondary transition-colors duration-300 line-clamp-2">
                      {room.name}
                    </h3>
                    
                    {/* Room Details */}
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users size={12} className="text-gray-400" />
                        <span>{room.occupancy}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Ruler size={12} className="text-gray-400" />
                        <span>{room.category}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Key Amenities - Show only 4 most important */}
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-1.5">
                      {room.amenities.slice(0, 4).map((amenity: Amenity, i: number) => {
                        const IconComponent = amenity.icon;
                        return (
                          <div
                            key={i}
                            className="flex items-center gap-1.5 text-xs text-black bg-white rounded-lg px-2 py-1.5 "
                          >
                            <IconComponent size={11} className="text-secondary flex-shrink-0" />
                            <span className="truncate font-medium">{amenity.name}</span>
                          </div>
                        );
                      })}
                    </div>
                    {room.amenities.length > 4 && (
                      <div className="text-xs text-gray-500 text-center mt-2">
                        +{room.amenities.length - 4} more amenities
                      </div>
                    )}
                  </div>

                  {/* Know More Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      // console.log('Know More clicked for:', room.name);
                      handleRoomClick(room);
                    }}
                    className="relative z-10 w-full bg-secondary  text-white text-xs font-semibold py-2 px-3 rounded-md transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                  >
                    Know More
                  </button>
                </div>
                
                {/* Card Border Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border-2 ${
                    room.featured 
                      ? 'border-secondary/30 group-hover:border-secondary/60' 
                      : 'border-transparent group-hover:border-gray-200'
                  } transition-all duration-500`}
                  initial={false}
                />
              </AnimatedCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Many More Text */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-secondary"></div>
            <div className="text-3xl md:text-4xl font-heading font-bold text-primary bg-clip-text ">
              + Many More
            </div>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-secondary"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-content">
            Explore our full collection of accommodation options including budget dormitories, 
            family rooms, meditation retreats, and exclusive heritage suites tailored to every traveler's needs.
          </p>
        </motion.div>
      </div>

      {/* Detail Popup */}
      {selectedRoom && (
        <DetailPopup
          isOpen={isDetailPopupOpen}
          onClose={() => setIsDetailPopupOpen(false)}
          content={createRoomDetailContent(selectedRoom)}
        />
      )}

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title="Book Your Room"
        description="Contact us to check availability and make your reservation"
      />
    </AnimatedSection>
  );
};

export default RoomsSection;
