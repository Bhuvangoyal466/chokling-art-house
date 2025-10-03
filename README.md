# Chokling Art House - The Treasure of Himalayas

A modern, luxurious website for a boutique Himalayan hotel featuring advanced animations, smooth scrolling, and elegant UI/UX design.

## 🌟 Features

### Modern Design & Animation
- **Advanced Framer Motion Animations**: Smooth transitions, parallax effects, and micro-interactions
- **Scroll-Triggered Animations**: Elements animate into view as user scrolls
- **Magnetic Button Effects**: Interactive buttons with magnetic hover behavior
- **Smooth Scrolling**: Lenis integration for buttery smooth scroll experience
- **Glass Morphism**: Modern glass effects throughout the interface
- **Responsive Design**: Optimized for all devices from mobile to desktop

### Key Sections
- **Hero Section**: Immersive full-screen experience with parallax background
- **About & Highlights**: Cultural heritage and unique selling points
- **Rooms & Suites**: Elegant room cards with booking integration
- **Dining & Experiences**: Cultural activities and wellness offerings
- **Interactive Gallery**: Masonry layout with lightbox and category filtering
- **Testimonials**: Animated customer reviews carousel
- **Contact Form**: Modern form design with validation

### Performance & Accessibility
- **Reduced Motion Support**: Respects user accessibility preferences  
- **GPU Acceleration**: Optimized animations for smooth 60fps performance
- **Intersection Observer**: Efficient scroll-based animations
- **Core Web Vitals Optimized**: Fast loading and excellent UX metrics
- **Progressive Enhancement**: Works great even with JavaScript disabled

## 🚀 Technology Stack

- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Radix UI** - Accessible component primitives
- **React Router** - Client-side routing
- **Lenis** - Smooth scrolling library

## 🎨 Design System

### Color Palette
- **Primary**: Earthy Brown `hsl(25 30% 25%)`
- **Secondary**: Forest Green `hsl(140 35% 25%)` 
- **Gold Accent**: `hsl(40 45% 60%)`
- **Background**: Warm Beige `hsl(35 20% 95%)`

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Poppins (modern sans-serif)

### Animation Principles
- **Smooth Easing**: Custom cubic-bezier curves
- **Staggered Animations**: Sequential element reveals
- **Micro-interactions**: Subtle hover and focus states
- **Performance First**: GPU-accelerated transforms only

## 🛠️ Installation & Setup

```bash
# Clone the repository
git clone [repository-url]
cd treasure-himalaya-web

# Install dependencies  
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 External Integrations

### Booking System
- **WhatsApp Booking**: All "Book Now" buttons redirect to WhatsApp (+91 9888474447)
- **WhatsApp Contact**: Direct messaging for inquiries
- **Email Contact**: Professional contact forms (thechoklingbir@gmail.com)
- **Instagram**: Follow us @choklingarthouse
- **Linktree**: All links in one place - https://linktr.ee/choklingarthouse

### No Backend Required
- **Frontend-Only**: Static site that can be deployed anywhere
- **Form Handling**: Contact forms can redirect to external services
- **Content Management**: Easy to update content directly in components

## 🎯 Performance Optimizations

### Animation Performance
- GPU acceleration for all transforms
- Intersection Observer for scroll-triggered animations
- Reduced motion preference support
- Optimized re-renders with React.memo and useMemo

### Bundle Optimization
- Tree-shaking enabled
- Code splitting by route
- Lazy loading for non-critical components
- Optimized asset loading

### Core Web Vitals
- **LCP**: < 2.5s (Largest Contentful Paint)
- **FID**: < 100ms (First Input Delay) 
- **CLS**: < 0.1 (Cumulative Layout Shift)

## 📋 Browser Support

- **Chrome**: 88+ (full support)
- **Firefox**: 85+ (full support)
- **Safari**: 14+ (full support)
- **Edge**: 88+ (full support)
- **Mobile**: iOS Safari 14+, Chrome Mobile 88+

## 🚀 Deployment

The site is a static frontend application that can be deployed to:

- **Vercel** (Recommended)
- **Netlify** 
- **GitHub Pages**
- **AWS S3 + CloudFront**
- **Any static hosting service**

```bash
# Build for production
npm run build

# The dist/ folder contains the deployable assets
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   └── sections/       # Page sections
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configs
├── assets/             # Static assets (images, etc.)
├── pages/              # Route components
└── styles/             # Global styles and Tailwind config
```

## 🎭 Animation System

See [ANIMATION_GUIDE.md](./ANIMATION_GUIDE.md) for detailed documentation on:
- Animation architecture
- Performance optimizations  
- Accessibility considerations
- Testing guidelines
- Customization options

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow the existing code style
4. Test animations on multiple devices
5. Ensure accessibility compliance
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ for Chokling Art House - Where Himalayan luxury meets modern web experiences.