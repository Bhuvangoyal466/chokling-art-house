import { brandLogo } from "@/config/brand";
import { Mountain, Palette, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-8  lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in">
            <img 
              src={brandLogo ?? "/logonew.jpg"} 
              alt="Chokling Art House Logo" 
              className="rounded-full aspect-square object-cover h-16 w-auto"
            />
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary">
              Stay near Chokling Monastery in Bir
            </h2>
          </div>
          <div className="w-24 h-1 bg-gold mx-auto mb-8" />
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-content">
            Stay opposite Chokling Monastery in Bir Colony, Himachal Pradesh. Choose a private room or a shared dorm, then head to the rooftop café after a day exploring Bir Billing.
          </p>
          <p className="mb-12 font-content">
            <a className="text-primary underline" href="#rooms">Explore rooms and dorms</a> or browse our <a className="text-primary underline" href="/blogs">Bir Billing travel guides</a>.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
              <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
              <div className="mb-4 text-black flex items-center justify-center relative z-10">
                <Mountain size={48} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-black mb-3 relative z-10">
                Mountain Views
              </h3>
              <p className="text-black font-content relative z-10">
                Breathtaking monastery and mountain views from every room
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
              <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
              <div className="mb-4 text-black flex items-center justify-center relative z-10">
                <Palette size={48} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-black mb-3 relative z-10">
                Cultural Heritage
              </h3>
              <p className="text-black font-content relative z-10">
                Located opposite the historic Chokling Monastery for cultural immersion
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 relative card-bg border border-black/30">
              <div className="absolute inset-0 rounded-lg pointer-events-none opacity-20" style={{backgroundImage: 'url(/green.png)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
              <div className="mb-4 text-black flex items-center justify-center relative z-10">
                <Heart size={48} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-black mb-3 relative z-10">
                Peaceful Retreat
              </h3>
              <p className="text-black font-content relative z-10">
                Perfect location for paragliding adventures and peaceful mountain retreats
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
