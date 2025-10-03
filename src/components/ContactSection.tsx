import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, ExternalLink } from "lucide-react";
import { ContactPopup } from "./ui/contact-popup";

const ContactSection = () => {
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
  };

  const handleWhatsAppClick = () => {
    setIsContactPopupOpen(true);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to experience Himalayan luxury? Get in touch with us
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-heading font-semibold text-primary mb-6">
                Get In Touch
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">
                      Peme Awam Choegar Gyurme Ling Monastery<br />
                      Bir Colony, Bir, Himachal Pradesh<br />
                      (Opposite Chokling Monastery)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    <a href="tel:+919888474447" className="text-muted-foreground hover:text-primary transition-colors">
                      +91 9888474447
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <a href="mailto:thechoklingbir@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                      thechoklingbir@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-card p-6 rounded-lg shadow-card">
                <h4 className="font-heading font-semibold text-primary mb-3">
                  Book via WhatsApp
                </h4>
                <p className="text-muted-foreground mb-4 text-sm">
                  Get instant responses and book your stay directly through WhatsApp
                </p>
                <Button 
                  variant="secondary" 
                  className="w-full flex items-center gap-2"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle size={16} /> Contact Us
                </Button>
              </div>

              <div className="bg-card p-6 rounded-lg shadow-card">
                <h4 className="font-heading font-semibold text-primary mb-3">
                  All Our Links
                </h4>
                <p className="text-muted-foreground mb-4 text-sm">
                  Access all our social media, booking platforms, and contact options in one place
                </p>
                <Button 
                  variant="outline" 
                  className="w-full flex items-center gap-2"
                  onClick={() => window.open("https://linktr.ee/choklingarthouse", "_blank")}
                >
                  <ExternalLink size={16} /> Visit Linktree
                </Button>
              </div>

              {/* Map Embed */}
              <div className="bg-card p-2 rounded-lg shadow-card overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.8421920193755!2d76.3190078!3d32.2190123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b5272f0000001%3A0x0!2zMzLCsDEzJzA4LjQiTiA3NsKwMTknMDguNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                  title="Chokling Art House Location"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 rounded-lg shadow-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-foreground mb-2">
                    Number of Guests
                  </label>
                  <Input
                    id="guests"
                    type="number"
                    placeholder="2"
                    min="1"
                    max="10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkin" className="block text-sm font-medium text-foreground mb-2">
                    Check-in Date
                  </label>
                  <Input
                    id="checkin"
                    type="date"
                  />
                </div>

                <div>
                  <label htmlFor="checkout" className="block text-sm font-medium text-foreground mb-2">
                    Check-out Date
                  </label>
                  <Input
                    id="checkout"
                    type="date"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Special Requests / Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your preferences, dietary requirements, or special occasions..."
                  rows={4}
                />
              </div>

              <Button type="submit" variant="default" size="lg" className="w-full">
                Submit Booking Inquiry
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                * Required fields. We'll respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title="Book Your Stay"
        description="Choose how you'd like to contact us for booking"
      />
    </section>
  );
};

export default ContactSection;
