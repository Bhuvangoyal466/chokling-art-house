import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar, Users, Clock } from "lucide-react";
import { DetailPopup } from "./ui/detail-popup";
import { eventsData, getEventDetailContent } from "@/data/eventsData";

// Map the existing events to the new data structure
const upcomingEvents = eventsData.map(event => ({
  id: event.id,
  title: event.title,
  date: `${new Date(event.startDate).toLocaleDateString()} - ${new Date(event.endDate).toLocaleDateString()}`,
  duration: event.duration,
  participants: `Max ${event.maxParticipants} participants`,
  description: event.description,
  highlights: event.highlights.slice(0, 4), // Take first 4 highlights
}));

const EventsSection = () => {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleViewDetails = (eventId: string) => {
    setSelectedEvent(eventId);
    setIsPopupOpen(true);
  };

  const handleInquire = (eventTitle: string) => {
    window.open(`mailto:info@choklingartahouse.com?subject=Inquiry about ${eventTitle}`);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedEvent(null);
  };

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
                  <Button 
                    variant="secondary" 
                    size="lg" 
                    className="w-full lg:w-auto"
                    onClick={() => handleInquire(event.title)}
                  >
                    Inquire Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full lg:w-auto"
                    onClick={() => handleViewDetails(event.id)}
                  >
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

      {/* Detail Popup */}
      {selectedEvent && (
        <DetailPopup
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
          content={getEventDetailContent(selectedEvent)!}
        />
      )}
    </section>
  );
};

export default EventsSection;
