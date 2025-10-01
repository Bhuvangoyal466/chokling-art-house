import { Coffee, UtensilsCrossed, Leaf } from "lucide-react";

const menuHighlights = [
  {
    category: "Himachali Specialties",
    icon: UtensilsCrossed,
    dishes: ["Dhaam (Traditional Feast)", "Sidu with Ghee", "Chana Madra", "Kullu Trout"],
  },
  {
    category: "Continental Favorites",
    icon: Coffee,
    dishes: ["Fresh Pasta", "Grilled Vegetables", "Artisan Breads", "Gourmet Sandwiches"],
  },
  {
    category: "Organic & Fresh",
    icon: Leaf,
    dishes: ["Farm-to-Table Salads", "Herbal Teas", "Local Honey", "Fresh Fruits"],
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
              Our kitchen celebrates the rich culinary heritage of Himachal Pradesh while offering 
              international favorites. Every dish is crafted with organic ingredients sourced from 
              local farms and our own garden, ensuring freshness and authenticity in every bite.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Dine in our cozy restaurant with floor-to-ceiling windows overlooking the valley, 
              or enjoy a romantic meal on our outdoor terrace under the stars. We also offer 
              special dietary accommodations including vegetarian, vegan, and gluten-free options.
            </p>
            <div className="bg-muted/50 p-6 rounded-lg">
              <h4 className="font-heading font-semibold text-primary mb-2">
                Dining Hours
              </h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>Breakfast: 7:30 AM - 10:30 AM</li>
                <li>Lunch: 12:30 PM - 3:00 PM</li>
                <li>Dinner: 7:00 PM - 10:00 PM</li>
                <li>Café & Snacks: All day</li>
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
            <div className="text-4xl mb-3">🍷</div>
            <h4 className="font-heading font-semibold text-primary mb-2">
              Wine & Beverages
            </h4>
            <p className="text-muted-foreground text-sm">
              Curated selection of wines, local brews, and signature cocktails
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-4xl mb-3">🎂</div>
            <h4 className="font-heading font-semibold text-primary mb-2">
              Special Occasions
            </h4>
            <p className="text-muted-foreground text-sm">
              Customized menus for birthdays, anniversaries, and celebrations
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-4xl mb-3">🌿</div>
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
