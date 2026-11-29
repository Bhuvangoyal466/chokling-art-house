import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPostsData } from "@/data/blogData";
import { Calendar, Clock, ArrowLeft, User, Tag } from "lucide-react";
import { OptimizedImage } from "@/components/ui/optimized-image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useAnimations";
import { useState, useMemo, useEffect, useLayoutEffect } from "react";

const Blogs = () => {
  const { id } = useParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(6);

  // Scroll to top when component mounts or id changes
  useScrollToTop(id);

  // Additional scroll to top effect with immediate execution
  useLayoutEffect(() => {
    // Use layoutEffect for synchronous scroll before paint
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    // Additional async scroll for safety
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [id]);

  // Get unique categories for filtering
  const categories = ["All", ...Array.from(new Set(blogPostsData.map(blog => blog.category)))].sort();

  // Filter and slice blogs based on selected category and visible count
  const filteredBlogs = useMemo(() => {
    const filtered = selectedCategory === "All" 
      ? blogPostsData 
      : blogPostsData.filter(blog => blog.category === selectedCategory);
    return filtered.slice(0, visibleCount);
  }, [selectedCategory, visibleCount]);

  // Check if there are more blogs to load
  const hasMoreBlogs = useMemo(() => {
    const totalFiltered = selectedCategory === "All" 
      ? blogPostsData.length 
      : blogPostsData.filter(blog => blog.category === selectedCategory).length;
    return visibleCount < totalFiltered;
  }, [selectedCategory, visibleCount]);

  const loadMoreBlogs = () => {
    setVisibleCount(prev => prev + 6);
  };

  // If viewing a specific blog post
  if (id) {
    const blog = blogPostsData.find(post => post.id === id);
    
    if (!blog) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
            <Link to="/blogs">
              <Button>Return to Blogs</Button>
            </Link>
          </div>
        </div>
      );
    }

    return (
      <>
        <Navbar />
        <article className="min-h-screen bg-white pt-20">
          {/* Hero Section */}
          <div className="relative h-96 overflow-hidden">
            <OptimizedImage
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
              priority={true}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-8 left-0 right-0 container mx-auto px-4">
              <Link to="/blogs" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Stories
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                {blog.title}
              </h1>
              <Badge variant="secondary" className="bg-white/90 text-gray-800">
                {blog.category}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>By {blog.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{blog.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{blog.readTime}</span>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-line text-gray-700 leading-relaxed text-lg">
                  {blog.content.fullContent}
                </div>
              </div>

              <aside className="mt-10 border-l-2 border-primary pl-5">
                <h2 className="text-xl font-semibold text-primary">Planning a stay in Bir?</h2>
                <p className="mt-2">Explore <Link to="/" className="text-primary underline">Chokling Art House near Chokling Monastery</Link> or <a className="text-primary underline" href="https://bookingengine.stayflexi.com/?hotel_id=23963">check room availability</a>.</p>
              </aside>

              {/* Tags */}
              {blog.content.tags && blog.content.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.content.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Posts */}
              {blog.content.relatedPosts && blog.content.relatedPosts.length > 0 && (
                <div className="mt-16">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">Related Stories</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {blog.content.relatedPosts.map((relatedId) => {
                      const relatedPost = blogPostsData.find(post => post.id === relatedId);
                      if (!relatedPost) return null;
                      
                      return (
                        <Card key={relatedPost.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="relative h-32 overflow-hidden">
                            <OptimizedImage
                              src={relatedPost.image}
                              alt={relatedPost.title}
                              className="w-full h-full object-cover"
                              priority={false}
                            />
                          </div>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-lg">
                              <Link to={`/blogs/${relatedPost.id}`} className="hover:text-primary transition-colors">
                                {relatedPost.title}
                              </Link>
                            </CardTitle>
                            <CardDescription>{relatedPost.excerpt}</CardDescription>
                          </CardHeader>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
        <Footer />
      </>
    );
  }

  // Main blogs listing page
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-20">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Stories from the Himalayas
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Immerse yourself in the rich tapestry of Bir Billing's culture, adventures, and spiritual heritage. 
                From ancient monastery traditions to modern paragliding adventures, discover what makes this 
                Himalayan paradise truly extraordinary.
              </p>
              <div className="flex items-center justify-center gap-2 text-lg text-gray-500">
                <span className="font-semibold text-primary">{blogPostsData.length}</span>
                <span>stories</span>
                <span>•</span>
                <span className="font-semibold text-primary">{categories.length - 1}</span>
                <span>categories</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(6); // Reset visible count when changing category
                }}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </motion.div>
        </div>

        {/* Blogs Grid */}
        <div className="container mx-auto px-4 pb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredBlogs.map((blog) => (
              <motion.div key={blog.id} variants={itemVariants}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-500 group border-0 shadow-md">
                  <Link to={`/blogs/${blog.id}`}>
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
                        <span className="text-sm text-primary font-medium">Read Story →</span>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Load More Button */}
          {hasMoreBlogs && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-center mt-12"
            >
              <Button 
                onClick={loadMoreBlogs}
                size="lg" 
                className="bg-primary hover:bg-primary-dark text-white px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Load More Stories
              </Button>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Blogs;