# Website Design System Documentation

## Overview
This document provides a comprehensive guide to the colors, combinations, and typography used in the Chokling Art House website. The design system is built using Tailwind CSS with custom CSS variables and follows a luxury, artistic aesthetic inspired by Himalayan culture.

## Color Palette

### Primary Color System
The website uses HSL (Hue, Saturation, Lightness) color format for consistency and better manipulation.

#### Base Colors (Light Mode)
| Color Name | CSS Variable | HSL Value | RGB Equivalent | Description | Usage |
|------------|-------------|-----------|----------------|-------------|-------|
| **Background** | `--background` | `35 20% 95%` | `rgb(247, 244, 239)` | Off-white with warm undertone | Main page background |
| **Foreground** | `--foreground` | `25 30% 20%` | `rgb(66, 56, 36)` | Dark brown | Primary text color |
| **Card** | `--card` | `0 0% 100%` | `rgb(255, 255, 255)` | Pure white | Card backgrounds |
| **Card Foreground** | `--card-foreground` | `25 30% 20%` | `rgb(66, 56, 36)` | Dark brown | Text on cards |

#### Theme Colors

##### Primary - Earthy Brown
| Variant | CSS Variable | HSL Value | RGB Equivalent | Usage |
|---------|-------------|-----------|----------------|-------|
| **Primary** | `--primary` | `25 30% 25%` | `rgb(82, 69, 45)` | Main brand color, buttons, headings |
| **Primary Foreground** | `--primary-foreground` | `35 20% 95%` | `rgb(247, 244, 239)` | Text on primary background |

##### Secondary - Forest Green
| Variant | CSS Variable | HSL Value | RGB Equivalent | Usage |
|---------|-------------|-----------|----------------|-------|
| **Secondary** | `--secondary` | `140 35% 25%` | `rgb(41, 87, 58)` | Call-to-action buttons, accents |
| **Secondary Foreground** | `--secondary-foreground` | `0 0% 100%` | `rgb(255, 255, 255)` | Text on secondary background |

##### Accent - Himalayan Blue
| Variant | CSS Variable | HSL Value | RGB Equivalent | Usage |
|---------|-------------|-----------|----------------|-------|
| **Accent** | `--accent` | `210 65% 55%` | `rgb(50, 130, 230)` | Links, interactive elements |
| **Accent Foreground** | `--accent-foreground` | `0 0% 100%` | `rgb(255, 255, 255)` | Text on accent background |

##### Gold - Luxury Accents
| Variant | CSS Variable | HSL Value | RGB Equivalent | Usage |
|---------|-------------|-----------|----------------|-------|
| **Gold** | `--gold` | `40 45% 60%` | `rgb(199, 171, 95)` | Premium highlights, active states |
| **Gold Foreground** | `--gold-foreground` | `25 30% 20%` | `rgb(66, 56, 36)` | Text on gold background |

#### Supporting Colors

##### Muted - Beige Tones
| Variant | CSS Variable | HSL Value | RGB Equivalent | Usage |
|---------|-------------|-----------|----------------|-------|
| **Muted** | `--muted` | `35 25% 90%` | `rgb(239, 231, 216)` | Subtle backgrounds, disabled states |
| **Muted Foreground** | `--muted-foreground` | `25 20% 45%` | `rgb(133, 122, 102)` | Secondary text, descriptions |

##### Utility Colors
| Color Name | CSS Variable | HSL Value | RGB Equivalent | Usage |
|------------|-------------|-----------|----------------|-------|
| **Border** | `--border` | `35 20% 85%` | `rgb(227, 220, 207)` | Component borders |
| **Input** | `--input` | `35 20% 85%` | `rgb(227, 220, 207)` | Input field borders |
| **Ring** | `--ring` | `25 30% 25%` | `rgb(82, 69, 45)` | Focus rings |
| **Destructive** | `--destructive` | `0 84.2% 60.2%` | `rgb(239, 68, 68)` | Error states, warnings |

### Dark Mode Colors

#### Base Colors (Dark Mode)
| Color Name | CSS Variable | HSL Value | RGB Equivalent | Description |
|------------|-------------|-----------|----------------|-------------|
| **Background** | `--background` | `25 30% 15%` | `rgb(49, 41, 27)` | Dark brown background |
| **Foreground** | `--foreground` | `35 20% 95%` | `rgb(247, 244, 239)` | Light text |
| **Card** | `--card` | `25 30% 20%` | `rgb(66, 56, 36)` | Darker card backgrounds |
| **Muted** | `--muted` | `25 25% 25%` | `rgb(80, 70, 48)` | Dark muted backgrounds |

## Color Combinations & Usage Patterns

### Primary Combinations
1. **Hero Section Gradient**: `from-black/30 via-primary/60 to-secondary/40`
   - Creates depth and atmosphere over background images
   
2. **Navigation Buttons**: `bg-gradient-to-r from-gold to-primary`
   - Premium gradient for call-to-action elements
   
3. **Active Navigation**: `text-gold bg-gold/15`
   - Subtle highlighting for current page/section

### Opacity Variations
The design system heavily uses opacity variants for layering and depth:
- `/5` (5% opacity) - Very subtle backgrounds
- `/10` (10% opacity) - Light overlays
- `/15` (15% opacity) - Moderate transparency
- `/20` (20% opacity) - Noticeable but subtle
- `/30` (30% opacity) - Medium transparency
- `/50` (50% opacity) - Semi-transparent
- `/60` (60% opacity) - More opaque
- `/95` (95% opacity) - Nearly opaque

## Typography System

### Font Families

#### Primary Fonts
| Font Name | CSS Class | Usage | Characteristics |
|-----------|-----------|-------|-----------------|
| **Playfair Display** | `font-heading` | Headings (h1-h6) | Elegant serif font for luxury feel |
| **Poppins** | `font-body` | Body text, UI elements | Clean sans-serif for readability |
| **Lobster** | `lobster-regular` | Logo/Brand name | Decorative script font |

#### Font Configuration
```css
fontFamily: {
  heading: ['Playfair Display', 'serif'],
  body: ['Poppins', 'sans-serif'],
}
```

### Typography Hierarchy

#### Heading Sizes
| Level | Tailwind Classes | Usage Example |
|-------|-----------------|---------------|
| **H1** | `text-4xl md:text-6xl lg:text-7xl` | Hero titles |
| **H2** | `text-4xl md:text-5xl` | Section headers |
| **H3** | `text-2xl md:text-3xl` | Subsection headers |
| **H4** | `text-xl md:text-2xl` | Card titles |
| **H5** | `text-lg md:text-xl` | Small headers |

#### Body Text Sizes
| Size | Tailwind Class | Usage |
|------|---------------|-------|
| **Large** | `text-xl md:text-2xl` | Hero descriptions |
| **Medium** | `text-base md:text-lg` | Standard body text |
| **Small** | `text-sm md:text-base` | Secondary text |
| **Extra Small** | `text-xs` | Captions, metadata |

#### Font Weights
- `font-light` (300) - Subtle text, captions
- `font-normal` (400) - Standard body text
- `font-medium` (500) - Emphasized text
- `font-semibold` (600) - Subheadings
- `font-bold` (700) - Main headings

## Gradients & Effects

### Pre-defined Gradients
| Name | CSS Variable | Gradient Definition | Usage |
|------|-------------|-------------------|-------|
| **Hero Gradient** | `--gradient-hero` | `linear-gradient(135deg, hsl(25 30% 25%) 0%, hsl(140 35% 25%) 100%)` | Hero overlays |
| **Earth Gradient** | `--gradient-earth` | `linear-gradient(180deg, hsl(35 25% 90%) 0%, hsl(35 20% 95%) 100%)` | Subtle backgrounds |
| **Gold Gradient** | `--gradient-gold` | `linear-gradient(135deg, hsl(40 45% 60%) 0%, hsl(40 55% 70%) 100%)` | Premium elements |

### Utility Gradient Classes
- `.gradient-hero` - Main hero gradient
- `.gradient-earth` - Earth tone gradient
- `.gradient-gold` - Gold luxury gradient
- `.text-gradient` - Gradient text effect using gold and blue

## Shadow System

### Pre-defined Shadows
| Name | CSS Variable | Shadow Definition | Usage |
|------|-------------|-------------------|-------|
| **Elegant** | `--shadow-elegant` | `0 10px 40px -10px hsl(25 30% 25% / 0.15)` | Premium cards, modals |
| **Card** | `--shadow-card` | `0 4px 20px -4px hsl(25 30% 25% / 0.1)` | Standard cards |
| **Gold** | `--shadow-gold` | `0 0 30px hsl(40 45% 60% / 0.3)` | Gold element glow |

### Shadow Utility Classes
- `.shadow-elegant` - Sophisticated drop shadow
- `.shadow-card` - Standard card shadow
- `hover:shadow-xl` - Enhanced shadow on hover

## Animation & Transitions

### Transition Properties
| Property | Value | Usage |
|----------|-------|-------|
| **Smooth** | `--transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1)` | Smooth animations |
| **Standard** | `transition-all duration-300` | Quick interactions |
| **Slow** | `transition-all duration-500` | Emphasis animations |

### Animation Classes
- `.animate-fade-in` - Fade in with slide up
- `.animate-slide-up` - Slide up animation
- `.animate-float` - Floating motion (6s cycle)
- `.animate-pulse-glow` - Pulsing glow effect
- `.hover-zoom` - Scale on hover (1.05x)

## Glass & Blur Effects

### Backdrop Effects
| Class | Effect | Usage |
|-------|--------|-------|
| `.glass-effect` | `backdrop-blur-md bg-white/10 border border-white/20` | Glass morphism |
| `backdrop-blur-md` | Medium blur | Navigation overlays |
| `backdrop-blur-sm` | Subtle blur | Light overlays |

## Responsive Design Patterns

### Breakpoint Usage
- **Mobile First**: All styles default to mobile
- **Tablet** (`md:`): 768px and up
- **Desktop** (`lg:`): 1024px and up
- **Large Desktop** (`xl:`): 1280px and up
- **iPad Pro** (`ipad-pro:`): Custom 1024px-1366px range

### Common Responsive Patterns
```css
/* Text sizing */
text-base sm:text-lg md:text-xl lg:text-2xl

/* Padding/Margin */
px-4 sm:px-6 lg:px-8

/* Grid layouts */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

## Accessibility Considerations

### Color Contrast
- All text maintains WCAG AA contrast ratios
- Dark mode provides alternative high contrast
- Color is never the only way to convey information

### Focus States
- All interactive elements have visible focus rings
- Focus rings use the `--ring` color variable
- Keyboard navigation is fully supported

### Reduced Motion
- `prefers-reduced-motion` media query respected
- Complex animations disabled for accessibility
- Alternative static states provided

## Best Practices

### Color Usage
1. **Consistency**: Use CSS variables for all colors
2. **Hierarchy**: Primary colors for main elements, secondary for accents
3. **Contrast**: Ensure sufficient contrast for readability
4. **Opacity**: Use opacity variants for depth and layering

### Typography
1. **Hierarchy**: Clear distinction between heading levels
2. **Readability**: Appropriate line height and spacing
3. **Responsive**: Scale text appropriately across devices
4. **Performance**: Limit to essential font weights and styles

### Implementation
1. **CSS Variables**: All colors defined as HSL variables
2. **Tailwind Integration**: Custom utilities extend base classes
3. **Component Consistency**: Reuse design tokens across components
4. **Performance**: Optimize for minimal CSS bundle size

---

*This design system ensures consistency, accessibility, and maintainability across the entire website while providing a luxurious, culturally-inspired aesthetic that reflects the Chokling Art House brand.*