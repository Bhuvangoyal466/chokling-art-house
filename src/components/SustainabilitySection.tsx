import { Leaf, Recycle, Users, Heart } from "lucide-react";

const initiatives = [
  {
    icon: Leaf,
    title: "Eco-Friendly Practices",
    description: "Solar energy, rainwater harvesting, composting, and zero-plastic policy throughout the property.",
  },
  {
    icon: Recycle,
    title: "Waste Management",
    description: "Comprehensive recycling program and organic waste composting to minimize environmental impact.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Employment of local staff, sourcing from local farmers, and supporting village development projects.",
  },
  {
    icon: Heart,
    title: "Cultural Preservation",
    description: "Collaborating with artisans to preserve traditional crafts and supporting local heritage conservation.",
  },
];

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className=" bg-muted/30 pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-baron font-bold text-primary mb-6">
            Sustainability & Responsible Tourism
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-futura body-text">
            We believe in preserving the pristine beauty of the Himalayas while enriching local communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon;
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 flex gap-6"
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="text-secondary" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-baron font-semibold text-primary mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-futura body-text">
                    {initiative.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-baron font-bold text-secondary mb-2">100%</div>
            <p className="text-muted-foreground text-sm font-futura body-text">Renewable Energy</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-baron font-bold text-secondary mb-2">85%</div>
            <p className="text-muted-foreground text-sm font-futura body-text">Local Staff</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-baron font-bold text-secondary mb-2">Zero</div>
            <p className="text-muted-foreground text-sm font-futura body-text">Single-Use Plastics</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-baron font-bold text-secondary mb-2">20+</div>
            <p className="text-muted-foreground text-sm font-futura body-text">Local Partnerships</p>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default SustainabilitySection;
