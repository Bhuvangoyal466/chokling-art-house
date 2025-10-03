import { useState } from "react";
import { Button } from "./ui/button";
import meditationImage from "@/assets/meditation.jpg";
import trekkingImage from "@/assets/trekking.jpg";
import { DetailPopup } from "./ui/detail-popup";
import { ContactPopup } from "./ui/contact-popup";
import { experiencesData, getExperienceDetailContent } from "@/data/experiencesData";
import { 
  Compass, 
  Church, 
  Heart, 
  Mountain, 
  Sunrise, 
  Flower, 
  Clock, 
  MapPin,
  Camera,
  TreePine,
  Bike,
  Tent,
  Coffee,
  Star,
  Users,
  Leaf,
  Phone
} from "lucide-react";
import paraglidingImage from "@/assets/paragliding.png";
import natureWalksImage from "@/assets/naturewalks.png";
import bikingImage from "@/assets/biking.png";
import campingImage from "@/assets/camping.png";  
import choklingMonasteryImage from "@/assets/monastery.jpg";
import nearbyMonasteriesTourImage from "@/assets/nearbymonastery.png";
import localMarketImage from "@/assets/localmarket.png";
import teaGardenImage from "@/assets/teagarden.png";
import roofTopImage from "@/assets/rooftop.png"; 
import peacefulImage from "@/assets/peacefulquiet.png";
import stargazingImage from "@/assets/stargazing.png";
import yogaImage from "@/assets/yoga.png";


const experienceCategories = [
  {
    category: "Adventure & Nature",
    icon: Mountain,
    color: "from-emerald-500 to-teal-600",
    experiences: [
      {
        title: "Paragliding Adventure",
        description: "Tandem paragliding flights from Bir-Billing with short walks to take-off points",
        duration: "Half day",
        image: paraglidingImage,
        icon: Compass,
      },
      {
        title: "Nature Walks & Short Treks",
        description: "Gentle forest or village walks with beautiful ridgelines, ideal for sunrise/sunset",
        duration: "1-2 hours",
        image: natureWalksImage,
        icon: TreePine,
      },
      {
        title: "Mountain Biking & Cycling",
        description: "Ride through local trails and village roads toward Billing with scenic offroad routes",
        duration: "2-4 hours",
        image: bikingImage,
        icon: Bike,
      },
      {
        title: "Camping & Glamping",
        description: "Overnight nature stays with bonfire, stargazing and rural immersion experiences",
        duration: "Overnight",
        image: campingImage,
        icon: Tent,
      },
    ],
  },
  {
    category: "Cultural & Spiritual",
    icon: Church,
    color: "from-amber-500 to-orange-600",
    experiences: [
      {
        title: "Chokling Monastery Visit",
        description: "Located directly opposite the property - observe monastery life, rituals, and chants",
        duration: "1-2 hours",
        image: choklingMonasteryImage,
        icon: Church,
      },
      {
        title: "Nearby Monasteries & Spiritual Sites",
        description: "Explore Paplung Sherabling and other monasteries to understand Buddhist culture",
        duration: "Half day",
        image: nearbyMonasteriesTourImage,
        icon: Flower,
      },
      {
        title: "Local Market & Village Walks",
        description: "Walk through Tibetan Colony, Bir Chowgan, interact with artisans and local life",
        duration: "2-3 hours",
        image: localMarketImage,
        icon: Users,
      },
      {
        title: "Tea Garden & Factory Visit",
        description: "Explore local tea gardens and Bir Tea Factory, observe processing among plantations",
        duration: "Half day",
        image: teaGardenImage,
        icon: Leaf,
      },
    ],
  },
  {
    category: "Relaxation & Comfort",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    experiences: [
      {
        title: "Rooftop Café Scenic Dining",
        description: "Eat and drink while enjoying mountain views and Chokling Monastery vistas",
        duration: "All day",
        image: roofTopImage,
        icon: Coffee,
      },
      {
        title: "Peaceful Quiet Environment",
        description: "Tranquil surroundings with less traffic, natural sounds, and clean mountain air",
        duration: "Always",
        image: peacefulImage,
        icon: Sunrise,
      },
      {
        title: "Stargazing & Evening Atmosphere",
        description: "Clear mountain skies with low light pollution for relaxing evenings",
        duration: "Evening",
        image: stargazingImage,
        icon: Star,
      },
      {
        title: "Yoga & Meditation Workshops",
        description: "Spiritual retreat opportunities, meditation, and quiet time in monastery spaces",
        duration: "1-3 hours",
        image: yogaImage,
        icon: Heart,
      },
    ],
  },
];

const EnhancedExperiencesSection = () => {
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const [contactPopupTitle, setContactPopupTitle] = useState("");
  const [contactPopupDescription, setContactPopupDescription] = useState("");

  const handleLearnMore = (experienceId: string) => {
    setSelectedExperience(experienceId);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedExperience(null);
  };

  const handlePlanActivities = () => {
    setContactPopupTitle("Plan Your Activities");
    setContactPopupDescription("Let us help you create the perfect itinerary with meditation sessions, cultural workshops, and trekking adventures customized to your preferences.");
    setIsContactPopupOpen(true);
  };

  const handleSpeakWithGuide = () => {
    setContactPopupTitle("Speak with Local Guide");
    setContactPopupDescription("Connect directly with our experienced local guides to discuss your interests and get personalized recommendations.");
    setIsContactPopupOpen(true);
  };

  return (
    <section id="experiences" className="py-24 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Hero Section */}
        <div className="text-center mb-20">
          <div className="relative inline-block mb-8">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-primary relative z-10">
              Authentic Experiences
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-gold via-primary to-gold rounded-full"></div>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              Immerse yourself in carefully curated experiences that connect you with the soul of the Himalayas
            </p>
            <div className="flex justify-center">
              <span className="text-sm font-medium text-primary">Adventure • Culture • Relaxation</span>
            </div>
          </div>
        </div>

        <div className="space-y-20">
          {experienceCategories.map((category, catIndex) => {
            const CategoryIcon = category.icon;
            return (
              <div key={catIndex} className="relative">
                {/* Category Header with Enhanced Design */}
                <div className="text-center mb-12">
                  <div className={`inline-flex items-center gap-4 px-8 py-4 rounded-full mb-6`}>
                    <div className={`w-14 h-14 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <CategoryIcon className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary">
                      {category.category}
                    </h3>
                  </div>
                </div>

                {/* Enhanced Experiences Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.experiences.map((exp, expIndex) => {
                    const ExpIcon = exp.icon;
                    return (
                      <div
                        key={expIndex}
                        className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 group border border-border/50"
                      >
                        {/* Image Section with Overlay */}
                        <div className="relative overflow-hidden h-44">
                          <img
                            src={exp.image}
                            alt={exp.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent`} />
                          
                          {/* Duration Badge */}
                          <div className="absolute top-3 right-3">
                            <div className="bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                              <Clock size={12} className="text-gold" />
                              <span className="font-medium">{exp.duration}</span>
                            </div>
                          </div>

                          

                          {/* Bottom Icon */}
                          <div className="absolute bottom-3 left-3">
                            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <ExpIcon className="text-white" size={20} />
                            </div>
                          </div>
                        </div>
                        
                        {/* Content Section */}
                        <div className="p-5">
                          <h4 className="text-lg font-heading font-semibold text-primary mb-2 line-clamp-2">
                            {exp.title}
                          </h4>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                            {exp.description}
                          </p>
                          <div className="mt-4">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-xs p-2 h-auto text-primary hover:text-gold"
                              onClick={() => {
                                // Map experience titles to IDs for detailed data
                                const experienceMap: { [key: string]: string } = {
                                  "Paragliding Adventure": "paragliding-adventure",
                                  "Nature Walks & Short Treks": "nature-walks-short-treks", 
                                  "Mountain Biking & Cycling": "mountain-biking-cycling",
                                  "Camping & Glamping": "camping-glamping",
                                  "Chokling Monastery Visit": "chokling-monastery-visit",
                                  "Nearby Monasteries & Spiritual Sites": "nearby-monasteries-spiritual-sites",
                                  "Local Market & Village Walks": "local-market-village-walks",
                                  "Tea Garden & Factory Visit": "tea-garden-factory-visit",
                                  "Rooftop Café Scenic Dining": "rooftop-cafe-scenic-dining",
                                  "Peaceful Quiet Environment": "peaceful-quiet-environment",
                                  "Stargazing & Evening Atmosphere": "stargazing-evening-atmosphere",
                                  "Yoga & Meditation Workshops": "yoga-meditation-workshops"
                                };
                                const mappedId = experienceMap[exp.title] || "paragliding-adventure";
                                handleLearnMore(mappedId);
                              }}
                            >
                              Learn More →
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Category Separator */}
                {catIndex < experienceCategories.length - 1 && (
                  <div className="mt-16 flex justify-center">
                    <div className="w-32 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Enhanced CTA Section */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-primary/5 via-gold/5 to-primary/5 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 left-4"><Mountain size={24} /></div>
              <div className="absolute top-8 right-8"><Church size={20} /></div>
              <div className="absolute bottom-6 left-8"><TreePine size={18} /></div>
              <div className="absolute bottom-4 right-4"><Star size={22} /></div>
            </div>
            
            <div className="relative z-10">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Camera size={16} />
                  Personalized Adventures
                </div>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
                Create Your Perfect Himalayan Experience
              </h3>
              <p className="text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                Our local team can help arrange paragliding sessions, monastery visits, tea garden tours, 
                and trekking adventures. We'll customize activities based on weather, your preferences, 
                and seasonal availability.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  onClick={handlePlanActivities}
                >
                  <Users size={18} className="mr-2" />
                  Plan My Activities
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleSpeakWithGuide}
                >
                  <Phone className="mr-2" size={18} />
                  Speak with Local Guide
                </Button>
              </div>
              
              <div className="mt-6 text-sm text-muted-foreground">
                <span className="italic">*Durations may vary based on individual pace, weather, and season</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Popup */}
      {selectedExperience && (
        <DetailPopup
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
          content={getExperienceDetailContent(selectedExperience)!}
        />
      )}
      
      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
        title={contactPopupTitle}
        description={contactPopupDescription}
      />
    </section>
  );
};

export default EnhancedExperiencesSection;
