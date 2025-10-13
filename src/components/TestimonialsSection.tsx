import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "./ui/button";

const testimonials = [
  {
    name: "Komal H.",
    location: "Solo Traveler",
    rating: 5,
    text: "Situated right in front of the Chokling monastery is a highlight, spectacular view, neat and clean property, courteous and helpful staff. The food they serve is delicious plus affordable, walkable distance from the market, cafés and bir landing site. Peaceful and serene. Hope to visit again",
    date: "May 2025",
  },
  {
    name: "Divyansh S.",
    location: "Group Travel",
    rating: 5,
    text: "The location of property is perfect with mesmerizing morning views of Chokling Monastery. Amenities like parking and Wifi were also good. Overall, the experience was nice..!",
    date: "Sep 2025",
  },
  {
    name: "Baljinder B.",
    location: "Solo Traveler",
    rating: 5,
    text: "Amazing stay here, it was peaceful, quiet, clean. Met some amazing people here. The view from my room as well as the location was amazing Will definitely come back",
    date: "Jul 2025",
  },
  {
    name: "Deepanshu K.",
    location: "Group Travel",
    rating: 4,
    text: "Rooms are neat and clean and so the washrooms. Staff is very helpful. View from the balcony is pretty good. Location is pretty good and surrounding is soothing to the eyes. In short, calm clean and peaceful place to stay.",
    date: "Jun 2025",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-baron font-bold text-primary mb-6">
            Guest Experiences
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-futura body-text">
            Hear from our guests about their unforgettable stays
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-8 md:p-12 rounded-lg shadow-elegant">
            {/* Rating Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="fill-gold text-gold" size={24} />
              ))}
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-lg md:text-xl text-foreground text-center mb-8 leading-relaxed italic">
              "{currentTestimonial.text}"
            </blockquote>

            {/* Author Info */}
            <div className="text-center">
              <p className="font-baron font-semibold text-primary text-lg">
                {currentTestimonial.name}
              </p>
              <p className="text-muted-foreground font-futura body-text">
                {currentTestimonial.location}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-futura body-text">
                {currentTestimonial.date}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full"
              >
                <ChevronLeft size={20} />
              </Button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-gold w-8"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full"
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
