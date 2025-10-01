import { Button } from "./ui/button";
import { Calendar, Users, Clock } from "lucide-react";

const upcomingEvents = [
  {
    title: "Winter Yoga Retreat",
    date: "Dec 15-20, 2024",
    duration: "5 Days / 4 Nights",
    participants: "Max 15 participants",
    description: "Immersive yoga sessions, meditation, pranayama, and wellness workshops in the serene Himalayan winter.",
    highlights: ["Daily yoga classes", "Guided meditation", "Ayurvedic meals", "Nature walks"],
  },
  {
    title: "Himalayan Art Workshop",
    date: "Jan 10-14, 2025",
    duration: "4 Days / 3 Nights",
    participants: "Max 12 participants",
    description: "Learn traditional Thangka painting and Himalayan art techniques from master artisans.",
    highlights: ["Expert instruction", "All materials included", "Cultural sessions", "Certificate of completion"],
  },
  {
    title: "Wellness & Detox Retreat",
    date: "Feb 5-11, 2025",
    duration: "6 Days / 5 Nights",
    participants: "Max 10 participants",
    description: "Holistic detox program combining yoga, meditation, organic meals, and Ayurvedic treatments.",
    highlights: ["Personalized wellness plan", "Ayurvedic consultations", "Detox meals", "Spa treatments"],
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Events & Retreats
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our curated programs designed for transformation, learning, and deep connection with Himalayan culture
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="space-y-8 mb-16">
          {upcomingEvents.map((event, index) => (
            <div
              key={index}
              className="bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-8">
                {/* Event Info */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary">
                    {event.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gold" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gold" />
                      {event.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-gold" />
                      {event.participants}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {event.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="flex flex-col justify-center items-start lg:items-center gap-4">
                  <Button variant="secondary" size="lg" className="w-full lg:w-auto">
                    Inquire Now
                  </Button>
                  <Button variant="outline" size="lg" className="w-full lg:w-auto">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Events Info */}
        <div className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground p-8 md:p-12 rounded-lg shadow-elegant text-center">
          <h3 className="text-3xl font-heading font-bold mb-4">
            Host Your Private Retreat
          </h3>
          <p className="text-secondary-foreground/90 mb-6 max-w-2xl mx-auto">
            Planning a corporate retreat, family gathering, or special celebration? We can customize 
            programs, meals, and activities to perfectly match your vision.
          </p>
          <Button variant="outline" size="lg" className="bg-secondary-foreground/10 border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/20">
            Contact Event Coordinator
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
