import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              Chokling Art House
            </h3>
            <p className="text-primary-foreground/80 mb-4">
              The Treasure of Himalayas - Where luxury meets cultural heritage in the heart of the mountains.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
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
            <h4 className="text-lg font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Peme Awam Choegar Gyurme Ling Monastery</li>
              <li>Bir Colony, Bir, Himachal Pradesh</li>
              <li>Opposite Chokling Monastery</li>
              <li>Book via MakeMyTrip</li>
            </ul>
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
