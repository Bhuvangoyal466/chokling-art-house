import { useState } from "react";
import { Button } from "./ui/button";
import { ContactPopup } from "./ui/contact-popup";
import { Home, Mountain, Star, Plane } from "lucide-react";
import sixBedMixed from "@/assets/6bedmixed.png";
import deluxemountain from "@/assets/deluxemountain.png";
import twinBedBalcony from "@/assets/twinbedbalcony.png";
import deluxeking from "@/assets/deluxeking.png";

const offers = [
  {
    icon: Home,
    title: "Budget Dormitory Special",
    period: "Valid: Year Round",
    includes: [
      "1 Night in 6-Bed Mixed Dormitory",
      "Free Cancellation",
      "Daily Housekeeping",
      "Wi-Fi Access",
      "Shared Bathroom Facilities",
    ],
    badge: "🏡 Best Value",
    image: sixBedMixed,
  },
  {
    icon: Mountain,
    title: "Monastery View Deluxe",
    period: "Valid: Year Round",
    includes: [
      "1 Night Deluxe Room",
      "Monastery & Mountain Views",
      "King Bed Accommodation",
      "Free Cancellation",
      "Daily Housekeeping",
    ],
    badge: "🏔️ Most Popular",
    image: deluxemountain,
  },
  {
    icon: Star,
    title: "Luxury Studio Experience",
    period: "Valid: Year Round",
    includes: [
      "1 Night Luxury Studio",
      "Air Conditioning",
      "Monastery & Mountain Views",
      "Premium Amenities",
      "Daily Housekeeping",
    ],
    badge: "🌟 Premium",
    image: deluxeking,
  },
  {
    icon: Plane,
    title: "Paragliding Adventure Package",
    period: "Valid: Oct 2024 - Mar 2025",
    includes: [
      "Twin Bed Dormitory with Balcony",
      "3 Min Walk to Paragliding Site",
      "Mountain Views",
      "Free Cancellation",
      "Breakfast Available",
    ],
    badge: "🪂 Adventure Special",
    image: twinBedBalcony,
  },
];

const OffersSection = () => {
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const [contactContext, setContactContext] = useState({ title: "", description: "" });

  const handleBookPackage = (packageTitle: string) => {
    setContactContext({
      title: "Book Package",
      description: `Contact us to book "${packageTitle}"`
    });
    setIsContactPopupOpen(true);
  };

  const handleCustomPackage = () => {
    setContactContext({
      title: "Custom Package",
      description: "Contact us to create your personalized package"
    });
    setIsContactPopupOpen(true);
  };

  return (
    <section id="offers" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-baron font-bold text-primary mb-6">
            Special Offers & Packages
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-futura body-text">
            Exclusive deals designed to make your Himalayan experience even more memorable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 overflow-hidden group"
              >
                {/* Badge */}
                <div className="bg-gradient-gold px-6 py-2">
                  <span className="text-gold-foreground font-semibold text-sm">
                    {offer.badge}
                  </span>
                </div>

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={offer.image} 
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="text-gold" size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-baron font-bold text-primary mb-2">
                        {offer.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-futura body-text">{offer.period}</p>
                    </div>
                  </div>

                  {/* Includes */}
                  <div className="space-y-3 mb-6">
                    <h4 className="font-semibold text-foreground">Package Includes:</h4>
                    <ul className="space-y-2">
                      {offer.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Book Now Button */}
                  <Button 
                    variant="default"
                    className="w-full bg-secondary hover:bg-secondary/90 text-white"
                    onClick={() => handleBookPackage(offer.title)}
                  >
                    Book Now
                  </Button>
                  
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 text-center bg-muted/50 p-8 rounded-lg">
          <h3 className="text-2xl font-baron font-semibold text-primary mb-4">
            🎁 Need a Custom Package?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto font-futura body-text">
            Let us create a personalized package tailored to your preferences, dates, and budget. 
            Contact our team for bespoke experiences.
          </p>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={handleCustomPackage}
          >
            Request Custom Package
          </Button>
        </div>
      </div>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title={contactContext.title}
        description={contactContext.description}
      />
    </section>
  );
};

export default OffersSection;
