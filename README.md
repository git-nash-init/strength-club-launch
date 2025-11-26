# The Strength Club - Landing Page

A premium fitness landing page for The Strength Club gym located in Sakinaka, Mumbai. This single-page application features a modern, responsive design with dark mode as the default theme and smooth animations.

## Tech Stack

- **React 18** - Modern React with hooks for component state and effects
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Framer Motion** - Animation library for smooth transitions and scroll effects
- **Vite** - Fast build tool and development server
- **shadcn/ui** - High-quality UI components (Button, Card, Input, Textarea)
- **Lucide React** - Beautiful icon library

## Project Information

- **Company**: The Strength Club
- **Location**: 5th Floor, Dilkap Center, Sakinaka, Andheri East, Mumbai 400072
- **Phone**: 8369948566
- **Tagline**: "THE BIGGEST PREMIUM FITNESS DESTINATION AT SAKINAKA"
- **Grand Opening**: November 2025

## Main Components

### 1. **Navbar**
Navigation bar component with logo, phone number, and CTA button.

**Features**:
- Sticky positioning with scroll-based background change
- Responsive design
- Call-to-action button

---

### 2. **HeroSection**
Main hero section with headline and call-to-action buttons.

**Props**:
- `opacity` (MotionValue) - Framer Motion scroll-based opacity value

**Features**:
- Animated text entrance
- Gradient background
- Dual CTA buttons
- Responsive typography

---

### 3. **AboutSection**
Section explaining functional fitness with feature cards.

**Props**:
- `fadeInUp` (Variants) - Framer Motion animation variants
- `staggerContainer` (Variants) - Staggered animation container variants

**Features**:
- Three feature cards (Strength Training, Expert Coaching, Goal Achievement)
- Icon-based visual elements
- Hover effects on cards

---

### 4. **TeamSection**
Displays the team of expert coaches with their specialties.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  name: string;        // Coach name
  title: string;       // Coach title/role
  specialty: string;   // Area of expertise
}
```

---

### 5. **ReviewsSection**
Customer testimonials and reviews section.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  name: string;    // Reviewer name
  rating: number;  // Star rating (1-5)
  text: string;    // Review text
}
```

---

### 6. **BMISection**
Interactive BMI calculator for users.

**Props**:
- `fadeInUp` (Variants) - Animation variants

**State**:
- `weight` (string) - User's weight in kg
- `height` (string) - User's height in cm
- `bmi` (number | null) - Calculated BMI value

**Features**:
- Real-time BMI calculation
- BMI category display (Underweight, Normal, Overweight, Obese)

---

### 7. **ProgramsSection**
Displays available fitness programs.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  title: string;         // Program name
  description: string;   // Program description
  icon: ReactNode;       // Lucide icon component
}
```

---

### 8. **ScheduleSection**
Weekly class schedule with timing information.

**Props**:
- `fadeInUp` (Variants) - Animation variants

**Data Structure**:
```typescript
{
  day: string;         // Day of the week
  classes: string[];   // Array of class times and names
}
```

---

### 9. **GallerySection**
Photo gallery showcasing gym facilities.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  src: string;   // Image source (imported from assets)
  alt: string;   // Image alt text/description
}
```

**Features**:
- 2x2 responsive grid layout
- Hover zoom effect on images
- Overlay text on hover

---

### 10. **BlogSection**
Latest blog posts section.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  title: string;    // Blog post title
  date: string;     // Publication date
  excerpt: string;  // Blog post excerpt/summary
}
```

---

### 11. **AdditionalProgramsSection**
Additional specialized fitness programs.

**Props**:
- `fadeInUp` (Variants) - Animation variants
- `staggerContainer` (Variants) - Staggered animation variants

**Data Structure**:
```typescript
{
  title: string;         // Program name
  description: string;   // Short program description
}
```

---

### 12. **ContactSection**
Contact information and contact form.

**Props**:
- `fadeInUp` (Variants) - Animation variants

**Features**:
- Contact information display (Address, Phone, Email)
- Contact form with fields: Name, Email, Phone, Message
- Icon-based visual elements

---

### 13. **Footer**
Site footer with links and contact information.

**Features**:
- Four-column layout (About, Quick Links, Programs, Contact)
- Gym logo
- Social links placeholder
- Copyright information

---

## Design System

### Color Palette

**Dark Mode (Default)**:
- Background: `#1c1b17` (HSL: 34, 14%, 10%)
- Accent: `#f99400` (HSL: 35, 100%, 49%)
- Text: White/Light gray

### Typography
- Headings: Bold, large sizes (4xl-7xl)
- Body: Regular weight, muted colors for secondary text
- Accent text uses primary orange color

### Animations
- Fade-in-up animations on scroll
- Staggered children animations
- Hover effects on cards and images
- Smooth scroll-based opacity changes
- Scale and transition effects

## Assets

All images are stored in `src/assets/`:
- `gym-logo.png` - Company logo
- `gym-image-2.png` - Yoga & Wellness Area
- `gym-image-3.png` - Main Training Floor
- `gym-image-4.png` - Spa & Recovery Room

## Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Features

1. **Responsive Design** - Fully responsive across mobile, tablet, and desktop
2. **Dark Mode Only** - Dark mode is now the default and only theme
3. **Smooth Animations** - Framer Motion scroll and entrance animations
4. **Interactive BMI Calculator** - Real-time calculation with category display
5. **Contact Form** - Functional contact form with validation ready
6. **Photo Gallery** - Hover effects and zoom on gym facility images
7. **SEO Optimized** - Proper meta tags and semantic HTML

## Backend Integration Notes

For backend developers integrating this frontend:

### Form Endpoints Needed
- **Contact Form** (`ContactSection`): POST endpoint for name, email, phone, message
- **BMI Calculator**: Can be kept client-side or POST endpoint for storing user data

### Data Fetching
Currently using static data. Replace with API calls for:
- Team members/coaches
- Customer reviews
- Blog posts
- Class schedule
- Programs information

### Recommended API Structure
```typescript
// Example API endpoints
GET /api/coaches          // Fetch all coaches
GET /api/reviews          // Fetch customer reviews
GET /api/schedule         // Fetch class schedule
GET /api/blogs            // Fetch blog posts
GET /api/programs         // Fetch programs
POST /api/contact         // Submit contact form
POST /api/bmi             // Store BMI calculation (optional)
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Built & Managed by Fitness Enthusiasts (Owner's Operated Gym)

---

**Project URL**: https://lovable.dev/projects/2c807fab-c23a-41b6-9a5f-22ef39a67c70