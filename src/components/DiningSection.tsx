import { Coffee, UtensilsCrossed, Leaf, Wine, Cake, Sprout, MapPin, Clock, Phone } from "lucide-react";
import { AutoScrollCarousel } from "./ui/auto-scroll-carousel";
import { optimizeCloudinaryUrl } from "@/utils/imageOptimization";

const menuHighlights = [
  {
    category: "Chokling Art Cafe",
    icon: Coffee,
    dishes: ["Himalayan Tea & High Tea Service", "Home-style Himachali Dishes", "Indian & Continental Breakfast", "Authentic Himalayan Flavors"],
    images: [
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262915/_DSC9624_to8ylg.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262917/_DSC9598_osonsl.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262915/_DSC9601_igrp1l.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262914/_DSC9568_bbtxeh.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262913/_DSC9562_gcjjcl.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760262895/_DSC9558_xscdeq.jpg", { width: 800, quality: 'auto:good' }),
    ]
  },
  {
    category: "Rooftop Restaurant",
    icon: UtensilsCrossed,
    dishes: ["Views of Chokling Monastery", "Mountain Views Dining", "Open-air Terrace Experience", "Room Service Available"],
    images: [
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760263543/_DSC8428_j5s4ns.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760263543/_DSC8430_ydekrb.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760263544/_DSC8432_ld6cb4.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760263545/_DSC8427_oybdbl.jpg", { width: 800, quality: 'auto:good' }),
      optimizeCloudinaryUrl("https://res.cloudinary.com/divjsroxw/image/upload/v1760263546/_DSC8433_m9dqnp.jpg", { width: 800, quality: 'auto:good' }),
    ] // Multiple images for carousel
  },
  {
    category: "Guest Favorites",
    icon: Leaf,
    dishes: ["Home-cooked Taste", "Good Value for Money", "Packed Lunches on Request", "Dietary Accommodations"],
    images: ["/food.jpg", "/silkroutecafe.jpg","/food2.jpg"], // Multiple images for carousel
  },
];

const DiningSection = () => {
  return (
    <section id="dining" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-baron font-bold text-primary mb-6">
            Dining & Cuisine
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-futura body-text">
            Experience home-style Himachali cuisine at Chokling Art Café with stunning views of Chokling Monastery and the Himalayan mountains
          </p>
        </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Dining Story */}
          <div className="space-y-6">
            <h3 className="text-3xl font-baron font-semibold text-primary">
               Chokling Art Café
            </h3>
            <p className="text-muted-foreground leading-relaxed font-futura body-text">
              Our rooftop restaurant serves home-style Himachali food alongside popular Indian and 
              continental dishes. Guests frequently praise the authentic, home-cooked taste and the 
              café's scenic ambiance with breathtaking views of Chokling Monastery and the Himalayan foothills.
            </p>
            <p className="text-muted-foreground leading-relaxed font-futura body-text">
              Enjoy breakfast, tea & light bites on the terrace while soaking in the mountain views. 
              Our kitchen focuses on authentic Himalayan flavors prepared with care, offering excellent 
              value for money that guests consistently appreciate.
            </p>
            
            {/* Featured Image */}
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <img 
                src="/silkroute.jpg"
                alt="Chokling Art Café rooftop dining with mountain views" 
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="bg-muted/50 p-6 rounded-lg">
              <h4 className="font-baron font-semibold text-primary mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-gold" />
                Dining Services
              </h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  Rooftop Café with Monastery & Mountain Views
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  Room Service & In-Room Dining
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  Breakfast Options (Continental/À-la-carte)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gold rounded-full"></span>
                  Packed Lunches & Takeaway on Request
                </li>
              </ul>
            </div>
          </div>

          {/* Menu Highlights */}
          <div className="space-y-6">
            {menuHighlights.map((menu, index) => {
              const Icon = menu.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 overflow-hidden"
                >
                  {/* Image Carousel Section */}
                  <div className="relative h-40">
                    <AutoScrollCarousel
                      images={menu.images}
                      autoScrollInterval={3000}
                      alt={`${menu.category} dining experience`}
                      className="w-full h-full rounded-none"
                    />
                    
                    <div className="absolute top-4 left-4 flex items-center gap-3 z-10">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Icon className="text-white" size={24} />
                      </div>
                      <h4 className="text-xl font-baron font-semibold text-white">
                        {menu.category}
                      </h4>
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="p-6">
                    <ul className="space-y-3">
                      {menu.dishes.map((dish, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted-foreground">
                          <span className="w-2 h-2 bg-gold rounded-full flex-shrink-0"></span>
                          <span className="text-sm leading-relaxed">{dish}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Special Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
            <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
            <div className="mb-4 text-black flex items-center justify-center relative z-10">
              <Coffee size={48} />
            </div>
            <h3 className="text-xl text-center font-heading font-semibold text-black mb-3 relative z-10">
              Himalayan Tea Service
            </h3>
            <p className="text-black text-center font-content relative z-10">
              Local Himalayan tea and complimentary evening tea service for guests
            </p>
          </div>

          <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
            <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
            <div className="mb-4 text-black flex items-center justify-center relative z-10">
              <Clock size={48} />
            </div>
            <h3 className="text-xl text-center font-heading font-semibold text-black mb-3 relative z-10">
              Flexible Dining
            </h3>
            <p className="text-black text-center font-content relative z-10">
              Room service, packed lunches on request, and various breakfast options
            </p>
          </div>

          <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
            <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
            <div className="mb-4 text-black flex items-center justify-center relative z-10">
              <Phone size={48} />
            </div>
            <h3 className="text-xl text-center font-heading font-semibold text-black mb-3 relative z-10">
              Local Connections
            </h3>
            <p className="text-black text-center font-content relative z-10">
              Staff assistance with activity arrangements and local dining recommendations
            </p>
          </div>
        </div>

        {/* Guest Reviews Highlight */}
        <div className="mt-16 bg-gradient-to-r from-gold/5 to-primary/5 rounded-lg p-8 text-center">
          <blockquote className="text-lg italic text-muted-foreground mb-4">
            "Guests frequently praise the authentic, home-cooked taste and the café's scenic ambiance"
          </blockquote>
          <p className="text-sm text-muted-foreground font-futura body-text">
            — Based on guest reviews across multiple platforms
          </p>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
