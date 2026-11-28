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
              A Heritage Heaven
            </h2>
          </div>
          <div className="w-24 h-1 bg-gold mx-auto mb-8" />
          {/* <p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up">
            Situated directly opposite the beautiful Chokling Monastery in Bir, Himachal Pradesh, our property offers guests a unique opportunity to experience Himalayan spirituality and culture. Located just 3 minutes walk to Bir Billing Paragliding and 650m from the famous paragliding landing area, we provide the perfect base for adventure enthusiasts and peace seekers alike.
          </p>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up">
            Hosted by Mandeep since 2022, our property has earned recognition as a nominee for "Hostel of the Year, 2024" with an excellent rating of 4.4 from 283 guest reviews. Guests consistently praise our spectacular monastery views, peaceful atmosphere, clean accommodations, and the warm hospitality that makes every stay memorable.
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed animate-slide-up">
            We offer a range of accommodation options from shared dormitories to luxury studios, all featuring stunning monastery and mountain views. Our location provides easy walking access to local markets, cafés, and the famous Bir landing site, making it ideal for solo travelers, couples, families, and groups seeking both adventure and tranquility in the Himalayas.
          </p> */}
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up font-content">
  Directly opposite the beautiful Chokling Monastery in Bir, our property is the perfect base for both adventure and peace. Experience Himalayan culture just a 3-minute walk from the world-famous Bir Billing paragliding site.
</p>
<p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up font-content">
  Recognized as a nominee for "Hostel of the Year, 2024," we hold an excellent 4.4 rating from over 280 reviews. Guests consistently praise our spectacular monastery views, peaceful atmosphere, and warm, memorable hospitality.
</p>
<p className="text-lg text-muted-foreground mb-12 leading-relaxed animate-slide-up font-content">
  We offer a range of accommodations from shared dorms to luxury studios, all with stunning mountain views. Our prime location is within easy walking distance of local markets and cafés, making us ideal for all travelers.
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
