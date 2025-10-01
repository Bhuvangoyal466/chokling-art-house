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
    <section id="sustainability" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Sustainability & Responsible Tourism
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
                  <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                    {initiative.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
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
            <div className="text-3xl font-heading font-bold text-secondary mb-2">100%</div>
            <p className="text-muted-foreground text-sm">Renewable Energy</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-heading font-bold text-secondary mb-2">85%</div>
            <p className="text-muted-foreground text-sm">Local Staff</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-heading font-bold text-secondary mb-2">Zero</div>
            <p className="text-muted-foreground text-sm">Single-Use Plastics</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card text-center">
            <div className="text-3xl font-heading font-bold text-secondary mb-2">20+</div>
            <p className="text-muted-foreground text-sm">Local Partnerships</p>
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="mt-16 bg-secondary/10 p-8 rounded-lg border-l-4 border-secondary">
          <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
            Our Commitment
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            At Chokling Art House, sustainability isn't just a practice—it's our way of life. 
            We are committed to operating in harmony with nature, supporting local communities, 
            and ensuring that the Himalayan heritage we cherish today remains vibrant for 
            generations to come. Every guest who stays with us becomes part of this mission.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
