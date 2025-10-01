import { Button } from "./ui/button";
import meditationImage from "@/assets/meditation.jpg";
import trekkingImage from "@/assets/trekking.jpg";
import { Palette, Church, Heart, Mountain, Sunrise, Flower } from "lucide-react";

const experienceCategories = [
  {
    category: "Cultural Experiences",
    icon: Palette,
    color: "gold",
    experiences: [
      {
        title: "Thangka Painting Workshop",
        description: "Learn traditional Buddhist art from master artisans",
        duration: "2-3 hours",
        image: meditationImage,
      },
      {
        title: "Monastery Tours",
        description: "Visit ancient monasteries and witness prayer ceremonies",
        duration: "Half day",
        image: trekkingImage,
      },
      {
        title: "Cultural Storytelling",
        description: "Evening sessions with local elders sharing Himalayan folklore",
        duration: "1 hour",
        image: meditationImage,
      },
    ],
  },
  {
    category: "Wellness & Spirituality",
    icon: Flower,
    color: "secondary",
    experiences: [
      {
        title: "Sunrise Yoga Sessions",
        description: "Guided yoga with panoramic mountain views",
        duration: "1 hour",
        image: meditationImage,
      },
      {
        title: "Meditation & Mindfulness",
        description: "Buddhist meditation techniques in our prayer room",
        duration: "45 minutes",
        image: meditationImage,
      },
      {
        title: "Ayurvedic Spa Treatments",
        description: "Traditional healing therapies using Himalayan herbs",
        duration: "1-2 hours",
        image: meditationImage,
      },
    ],
  },
  {
    category: "Adventure Activities",
    icon: Mountain,
    color: "accent",
    experiences: [
      {
        title: "Himalayan Trekking",
        description: "Guided treks through valleys, forests, and mountain trails",
        duration: "Full day",
        image: trekkingImage,
      },
      {
        title: "Nature Photography Walks",
        description: "Capture stunning landscapes with expert guidance",
        duration: "3-4 hours",
        image: trekkingImage,
      },
      {
        title: "Village Exploration",
        description: "Experience authentic village life and local hospitality",
        duration: "Half day",
        image: trekkingImage,
      },
    ],
  },
];

const EnhancedExperiencesSection = () => {
  return (
    <section id="experiences" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Experiences & Activities
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Immerse yourself in the rich culture, wellness practices, and natural beauty of the Himalayas
          </p>
        </div>

        <div className="space-y-16">
          {experienceCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <div key={catIndex}>
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 bg-${category.color}/20 rounded-full flex items-center justify-center`}>
                    <Icon className={`text-${category.color}`} size={24} />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-primary">
                    {category.category}
                  </h3>
                </div>

                {/* Experiences Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.experiences.map((exp, expIndex) => (
                    <div
                      key={expIndex}
                      className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 group"
                    >
                      <div className="relative overflow-hidden h-48">
                        <img
                          src={exp.image}
                          alt={exp.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="text-xs text-primary-foreground/80 flex items-center gap-1">
                            ⏱️ {exp.duration}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h4 className="text-xl font-heading font-semibold text-primary mb-2">
                          {exp.title}
                        </h4>
                        <p className="text-muted-foreground text-sm mb-4">
                          {exp.description}
                        </p>
                        <Button variant="outline" size="sm" className="w-full">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Experience CTA */}
        <div className="mt-16 bg-muted/50 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
            Want a Personalized Experience?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team can curate custom itineraries combining multiple activities, 
            arranging private sessions, or organizing special cultural experiences.
          </p>
          <Button variant="secondary" size="lg">
            Request Custom Itinerary
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EnhancedExperiencesSection;
