import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPostsData } from "@/data/blogData";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { OptimizedImage } from "@/components/ui/optimized-image";

const BlogsSection = () => {
  // Get only the first 3 blog posts for the homepage preview
  const featuredBlogs = blogPostsData.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
  <section className="py-24" style={{ backgroundColor: "hsl(var(--background))" }}>
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="mb-4 text-primary border-primary/20">
              Our Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Discover Bir Billing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Immerse yourself in the rich culture, breathtaking landscapes, and spiritual heritage of Bir Billing. 
              From ancient monasteries to adventure trails, explore the stories that make this Himalayan paradise truly unique.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {featuredBlogs.map((blog) => (
            <motion.div key={blog.id} variants={itemVariants}>
              <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-500 group border-0 shadow-md">
                <div className="relative overflow-hidden">
                  <OptimizedImage
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge 
                    variant="secondary" 
                    className="absolute top-4 left-4 bg-white/90 text-gray-800 backdrop-blur-sm"
                  >
                    {blog.category}
                  </Badge>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-semibold text-gray-900 leading-tight group-hover:text-primary transition-colors duration-300">
                    {blog.title}
                  </CardTitle>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {blog.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {blog.readTime}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <CardDescription className="text-gray-600 leading-relaxed mb-4">
                    {blog.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">By {blog.author}</span>
                    <Link to={`/blogs/${blog.id}`}>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-primary hover:text-white hover:bg-gold hover:text-primary-dark group-hover:translate-x-1 transition-transform duration-300"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="text-center"
        >
          <Link to="/blogs">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-dark text-white px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              View All Stories
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogsSection;