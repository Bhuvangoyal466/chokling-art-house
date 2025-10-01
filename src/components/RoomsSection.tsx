import { motion } from "framer-motion";
import { MapPin, Users, Ruler } from "lucide-react";
import { AnimatedSection, AnimatedText, AnimatedCard, AnimatedButton } from "./ui/animated-components";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useScrollAnimation } from "@/hooks/useAnimations";
import roomImage from "@/assets/room-luxury.jpg";

const rooms = [
  {
    name: "6 Bed Mixed Dormitory",
    description: "Budget-friendly shared accommodation with comfortable bunk beds, daily housekeeping, Wi-Fi, and shared bathroom facilities",
    price: "₹810",
    amenities: ["Bunk Bed", "Wi-Fi", "Daily Housekeeping", "Shared Bathroom", "Mineral Water", "Iron/Ironing Board"],
    image: roomImage,
    size: "Shared Space",
    occupancy: "1 Guest",
    gradient: "from-secondary/8 to-secondary/4",
    borderColor: "border-secondary/20",
    featured: false,
  },
  {
    name: "Deluxe Room - Monastery View",
    description: "Comfortable private room with stunning monastery and mountain views, king bed, daily housekeeping, and modern amenities",
    price: "₹2,714",
    amenities: ["King Bed", "Monastery View", "Mountain View", "Wi-Fi", "Daily Housekeeping", "Mineral Water"],
    image: roomImage,
    size: "Private Room",
    occupancy: "2 Adults",
    gradient: "from-gold/12 to-gold/6",
    borderColor: "border-gold/30",
    featured: true,
  },
  {
    name: "Twin Bed Dormitory with Balcony",
    description: "Shared room with twin beds, private balcony, stunning mountain views, and all essential amenities for a comfortable stay",
    price: "₹1,457",
    amenities: ["Twin Bed", "Balcony", "Mountain View", "Wi-Fi", "Daily Housekeeping", "Mineral Water"],
    image: roomImage,
    size: "Shared with Balcony",
    occupancy: "2 Adults",
    gradient: "from-primary/8 to-primary/4",
    borderColor: "border-primary/20",
    featured: false,
  },
  {
    name: "Luxury Studio - Monastery View",
    description: "Premium studio accommodation with monastery and mountain views, air conditioning, and luxury amenities for the ultimate comfort",
    price: "₹3,529",
    amenities: ["Double Bed", "Air Conditioning", "Monastery View", "Wi-Fi", "Daily Housekeeping", "Mineral Water"],
    image: roomImage,
    size: "Studio",
    occupancy: "2 Adults",
    gradient: "from-accent/8 to-accent/4",
    borderColor: "border-accent/20",
    featured: false,
  },
];

const RoomsSection = () => {
  const { ref, inView } = useScrollAnimation(0.1);

  const handleBooking = (roomName: string) => {
    // Redirect to MakeMyTrip or booking platform
    window.open("https://www.makemytrip.com/hotels/chokling_arthouse_the_treasure_of_himalayas-details-bir_billing.html", "_blank");
  };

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
            className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6"
          >
            Rooms & Suites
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
            Each room is thoughtfully designed to blend comfort with cultural authenticity
          </AnimatedText>
        </div>

        {/* Rooms Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className={`group ${room.featured ? 'md:col-span-2 lg:col-span-1 xl:col-span-2' : ''}`}
            >
              <AnimatedCard
                hoverEffect="lift"
                className={`bg-gradient-to-br ${room.gradient} bg-card/90 backdrop-blur-sm border ${room.borderColor} rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 h-full relative ${room.featured ? 'ring-2 ring-gold/30' : ''}`}
              >
                {/* Featured Badge */}
                {room.featured && (
                  <motion.div
                    className="absolute top-4 right-4 z-20 px-3 py-1 bg-gold text-primary-foreground text-xs font-semibold rounded-full"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    Most Popular
                  </motion.div>
                )}

                {/* Image Section */}
                <div className={`relative overflow-hidden ${room.featured ? 'h-80' : 'h-64'}`}>
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  
                  {/* Price Badge */}
                  <motion.div
                    className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm px-4 py-2 rounded-full border border-border/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <span className="text-xl font-heading font-bold text-primary">
                      {room.price}
                    </span>
                    <span className="text-sm text-muted-foreground">/night</span>
                  </motion.div>
                  
                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />
                </div>
                
                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold text-primary mb-3 group-hover:text-gold transition-colors duration-300">
                    {room.name}
                  </h3>
                  
                  {/* Room Details */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Ruler size={14} />
                      <span>{room.size}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{room.occupancy}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                    {room.description}
                  </p>
                  
                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities.slice(0, 4).map((amenity, i) => (
                      <motion.span
                        key={i}
                        className="px-3 py-1 bg-muted/30 text-muted-foreground text-xs rounded-full border border-border/30 hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {amenity}
                      </motion.span>
                    ))}
                    {room.amenities.length > 4 && (
                      <span className="px-3 py-1 bg-muted/40 text-muted-foreground text-xs rounded-full border border-border/30">
                        +{room.amenities.length - 4} more
                      </span>
                    )}
                  </div>
                  
                  {/* Book Button */}
                  <AnimatedButton
                    variant="default"
                    magnetic
                    onClick={() => handleBooking(room.name)}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-gold hover:to-primary"
                  >
                    Book Now on MakeMyTrip
                  </AnimatedButton>
                </div>
                
                {/* Card Border Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-xl border-2 ${room.featured ? 'border-gold/30 group-hover:border-gold/50' : 'border-primary/0 group-hover:border-primary/20'} transition-all duration-500`}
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
