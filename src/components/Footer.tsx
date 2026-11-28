import { brandLogo } from "@/config/brand";
import { MessageCircle, Instagram, Mail, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center justify-center gap-3 mb-4">
              <img 
                src={brandLogo ?? "/logowhite.png"} 
                alt="Chokling Art House Logo" 
                className="rounded-full aspect-square object-cover h-12 w-auto"
              />
              <h3 className="text-2xl font-primary text-baron font-bold">Chokling Art House</h3>
            </div>
            <p className="text-primary-foreground/80 mb-4 text-center">A space for art, culture, and community in Bir.</p>
            <div className="flex gap-2 mt-2 items-center justify-center">
              <a
                href="https://wa.me/919888474447"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                title="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://www.instagram.com/choklingarthouse"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                title="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:thechoklingbir@gmail.com"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                title="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://linktr.ee/choklingarthouse"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                title="All Links"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-primary text-baron font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 inline-block md:block">
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#rooms" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Rooms & Suites
                </a>
              </li>
              <li>
                <a href="#experiences" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Experiences
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-primary text-baron font-semibold mb-4">Contact</h4>
            <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg p-6 hover:bg-primary-foreground/15 transition-all duration-300">
              <address className="not-italic text-primary-foreground/90 leading-relaxed mb-4">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <div className="font-medium text-primary-foreground">Peme Awam Choegar Gyurme Ling Monastery</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <div className="text-primary-foreground/80">Bir Colony, Bir, Himachal Pradesh</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <div className="text-primary-foreground/80">Opposite Chokling Monastery</div>
                  </li>
                </ul>
              </address>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-gold">•</span>
                  <span className="text-primary-foreground/70 text-sm">Phone:</span>
                  <a href="tel:+919888474447" className="text-primary-foreground font-medium hover:text-gold transition-colors duration-300">
                    +91 9888474447
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gold">•</span>
                  <span className="text-primary-foreground/70 text-sm">Email:</span>
                  <a href="mailto:thechoklingbir@gmail.com" className="text-primary-foreground font-medium hover:text-gold transition-colors duration-300 break-all">
                    thechoklingbir@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/70">
          <p>© {currentYear} Chokling Art House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
