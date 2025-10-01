import { Coffee, UtensilsCrossed, Leaf, Wine, Cake, Sprout } from "lucide-react";

const menuHighlights = [
  {
    category: "Rooftop Café",
    icon: Coffee,
    dishes: ["Himalayan Tea (₹60)", "Fresh Breakfast (₹250)", "Local Snacks", "Mountain View Dining"],
  },
  {
    category: "In-House Restaurant",
    icon: UtensilsCrossed,
    dishes: ["Home-style Cooking", "Traditional Indian Cuisine", "Continental Options", "Room Service Available"],
  },
  {
    category: "Guest Favorites",
    icon: Leaf,
    dishes: ["Delicious & Affordable Food", "Local Himalayan Flavors", "Fresh Ingredients", "Dietary Accommodations"],
  },
];

const DiningSection = () => {
  return (
    <section id="dining" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Dining & Cuisine
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Savor authentic Himachali flavors and international cuisine prepared with locally sourced ingredients
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Dining Story */}
          <div className="space-y-6">
            <h3 className="text-3xl font-heading font-semibold text-primary">
              A Culinary Journey
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Our in-house restaurant serves delicious, home-style cooking that guests consistently 
              praise for its taste and affordability. We focus on authentic Himalayan flavors and 
              traditional Indian cuisine, prepared with care and attention to quality.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Enjoy your meals at our rooftop café with spectacular mountain views, or order 
              in-room dining for a cozy experience. Our kitchen caters to various dietary 
              preferences and provides excellent value for money, making every meal a memorable 
              part of your mountain retreat.
            </p>
            <div className="bg-muted/50 p-6 rounded-lg">
              <h4 className="font-heading font-semibold text-primary mb-2">
                Dining Options
              </h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>Rooftop Café with Mountain Views</li>
                <li>In-Room Dining Available</li>
                <li>Breakfast Options (₹250 avg)</li>
                <li>Tea & Snacks (₹60 for tea)</li>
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
                  className="bg-card p-6 rounded-lg shadow-card hover:shadow-elegant transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                      <Icon className="text-gold" size={24} />
                    </div>
                    <h4 className="text-xl font-heading font-semibold text-primary">
                      {menu.category}
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {menu.dishes.map((dish, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                        {dish}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Special Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="mb-3 text-primary">
              <Wine size={48} />
            </div>
            <h4 className="font-heading font-semibold text-primary mb-2">
              Wine & Beverages
            </h4>
            <p className="text-muted-foreground text-sm">
              Curated selection of wines, local brews, and signature cocktails
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="mb-3 text-primary">
              <Cake size={48} />
            </div>
            <h4 className="font-heading font-semibold text-primary mb-2">
              Special Occasions
            </h4>
            <p className="text-muted-foreground text-sm">
              Customized menus for birthdays, anniversaries, and celebrations
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="mb-3 text-primary">
              <Sprout size={48} />
            </div>
            <h4 className="font-heading font-semibold text-primary mb-2">
              Farm Fresh
            </h4>
            <p className="text-muted-foreground text-sm">
              Ingredients from our organic garden and local farmers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
