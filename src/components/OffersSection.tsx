import { Button } from "./ui/button";
import { Tag, Gift, Snowflake, Sun } from "lucide-react";

const offers = [
  {
    icon: Snowflake,
    title: "Winter Wonderland Package",
    period: "Valid: Dec 2024 - Feb 2025",
    price: "₹12,999",
    originalPrice: "₹16,500",
    includes: [
      "3 Nights / 4 Days Stay",
      "All Meals Included",
      "Guided Snow Trek",
      "Bonfire Evenings",
      "Complimentary Room Upgrade",
    ],
    badge: "Save 25%",
  },
  {
    icon: Sun,
    title: "Spring Rejuvenation Retreat",
    period: "Valid: Mar 2025 - May 2025",
    price: "₹14,999",
    originalPrice: "₹18,500",
    includes: [
      "4 Nights / 5 Days Stay",
      "Daily Yoga & Meditation",
      "Spa Treatment Session",
      "Nature Trail Guides",
      "Welcome Traditional Thali",
    ],
    badge: "Early Bird",
  },
  {
    icon: Gift,
    title: "Honeymoon Bliss Package",
    period: "Valid: Year Round",
    price: "₹18,999",
    originalPrice: "₹24,000",
    includes: [
      "4 Nights Heritage Suite",
      "Candlelit Dinner",
      "Couple's Spa Session",
      "Private Monastery Tour",
      "Champagne & Flowers",
    ],
    badge: "Most Popular",
  },
  {
    icon: Tag,
    title: "Extended Stay Offer",
    period: "Valid: Year Round",
    price: "₹8,999",
    originalPrice: "₹11,000",
    includes: [
      "Weekly Rate (7 Nights)",
      "Breakfast Included",
      "Laundry Service",
      "Flexible Check-out",
      "Work-friendly Amenities",
    ],
    badge: "Best Value",
  },
];

const OffersSection = () => {
  return (
    <section id="offers" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Special Offers & Packages
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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

                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="text-gold" size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-heading font-bold text-primary mb-2">
                        {offer.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{offer.period}</p>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-end gap-3 mb-6">
                    <span className="text-4xl font-heading font-bold text-primary">
                      {offer.price}
                    </span>
                    <span className="text-xl text-muted-foreground line-through pb-1">
                      {offer.originalPrice}
                    </span>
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

                  {/* CTA */}
                  <Button variant="default" size="lg" className="w-full">
                    Book This Package
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 text-center bg-muted/50 p-8 rounded-lg">
          <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
            Need a Custom Package?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let us create a personalized package tailored to your preferences, dates, and budget. 
            Contact our team for bespoke experiences.
          </p>
          <Button variant="secondary" size="lg">
            Request Custom Package
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
