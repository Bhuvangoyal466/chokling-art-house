import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "./ui/button";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "An absolutely magical experience! The views are breathtaking, the rooms are beautifully decorated with traditional art, and the staff made us feel like family. The meditation sessions at sunrise were transformative.",
    date: "November 2024",
  },
  {
    name: "James Wilson",
    location: "London, UK",
    rating: 5,
    text: "Chokling Art House exceeded all expectations. The cultural experiences, especially the monastery tour and art workshops, gave us deep insights into Himalayan heritage. The food was exceptional too!",
    date: "October 2024",
  },
  {
    name: "Anita Desai",
    location: "Delhi, India",
    rating: 5,
    text: "Perfect retreat for anyone seeking peace and cultural immersion. The trekking trails are stunning, and coming back to such cozy, well-appointed rooms made it even better. Will definitely return!",
    date: "September 2024",
  },
  {
    name: "Robert Chen",
    location: "Singapore",
    rating: 5,
    text: "A hidden gem in the Himalayas! The attention to detail in preserving cultural authenticity while providing modern comfort is impressive. The yoga sessions with mountain views were incredible.",
    date: "August 2024",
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
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Guest Experiences
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
              <p className="font-heading font-semibold text-primary text-lg">
                {currentTestimonial.name}
              </p>
              <p className="text-muted-foreground">
                {currentTestimonial.location}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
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
