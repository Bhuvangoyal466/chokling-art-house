const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6 animate-fade-in">
            A Heritage Haven
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8" />
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up">
            Nestled in the heart of the majestic Himalayas, Chokling Art House is more than just a hotel—it's a journey into the rich tapestry of Himalayan culture and art. Our heritage property blends traditional architecture with modern luxury, offering guests an authentic experience that honors the spirit of the mountains.
          </p>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed animate-slide-up">
            Founded by the Chokling family, descendants of renowned Buddhist masters and artists, our property has been a sanctuary of cultural preservation for three generations. Each room showcases original Thangka paintings, handcrafted wooden furniture, and textiles woven by local artisans—every element tells a story of Himalayan heritage.
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed animate-slide-up">
            We welcome travelers, artists, spiritual seekers, and nature lovers from around the world, providing a sanctuary where you can reconnect with nature, explore ancient traditions, learn from master craftsmen, and create lasting memories surrounded by breathtaking mountain vistas. Our small, intimate setting ensures personalized attention and an authentic cultural immersion that larger properties cannot offer.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4">🏔️</div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                Mountain Views
              </h3>
              <p className="text-muted-foreground">
                Wake up to panoramic views of snow-capped Himalayan peaks
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                Cultural Heritage
              </h3>
              <p className="text-muted-foreground">
                Immerse yourself in authentic Himalayan art and traditions
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4">🧘</div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                Peaceful Retreat
              </h3>
              <p className="text-muted-foreground">
                Find tranquility in our serene meditation and yoga spaces
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
