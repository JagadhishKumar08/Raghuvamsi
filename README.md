# Raghuvamsi Aerospace & Defense Website

A modern, responsive corporate website for Raghuvamsi Group - a leading aerospace and defense manufacturing company. Built with React, Vite, and Tailwind CSS, featuring smooth animations, video backgrounds, and an elegant dark theme with blue accents.

![Website Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-6.0.1-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-cyan)

## 🌟 Features

### ✨ Modern Design
- **Dark Theme**: Sophisticated black and gray color palette with blue accents
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in, slide-in, and scroll-triggered animations using Intersection Observer API
- **Video Backgrounds**: Dynamic video backgrounds with fallback support

### 🎯 Key Sections
1. **Hero Section**: Full-screen video background with compelling tagline
2. **About Section**: Company history and background with dual-column layout
3. **What We Do**: 12 service cards showcasing manufacturing capabilities
4. **Products & Capabilities**: Interactive Swiper carousel featuring 6 product categories
5. **Contact Section**: Animated contact form with decorative plane illustration
6. **Footer**: Company links, social media, and copyright information

### 🚀 Technical Highlights
- **React 18** with functional components and hooks
- **Vite** for lightning-fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **Swiper.js** for touch-enabled product carousel
- **Intersection Observer API** for scroll-triggered animations
- **Responsive Navigation** with mobile hamburger menu

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## 🛠️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/raghuvamsi-website.git
cd raghuvamsi-website
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React & React DOM
- Vite
- Tailwind CSS
- Swiper
- PostCSS & Autoprefixer

### Step 3: Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

### Step 4: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Step 5: Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
raghuvamsi-website/
├── public/
│   └── assets/
│       ├── products/          # Product category images
│       │   ├── aerospace.png
│       │   ├── defence.png
│       │   ├── robotics.png
│       │   ├── space.png
│       │   ├── uavs.png
│       │   └── oilgas.png
│       ├── hero-video.mp4     # Hero section background video
│       ├── about-bg.mp4       # About section background video
│       ├── whatwedo-bg.mp4    # What We Do section background video
│       ├── hero-poster.png    # Video fallback poster
│       └── logo 1.png         # Company logo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation bar with mobile menu
│   │   ├── HeroSection.jsx    # Hero section with video background
│   │   ├── AboutSection.jsx   # Company history section
│   │   ├── WhatWeDoSection.jsx # Services grid (12 cards)
│   │   ├── ProductsCarousel.jsx # Product categories carousel
│   │   ├── ContactSection.jsx  # Contact form with animations
│   │   └── Footer.jsx         # Footer with links and social media
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles and Tailwind imports
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#000000` (Black)
- **Secondary Background**: `#111827` (Gray-900)
- **Accent Color**: `#60A5FA` (Blue-400)
- **Text Primary**: `#FFFFFF` (White)
- **Text Secondary**: `#D1D5DB` (Gray-300)

### Typography
- **Font Family**: 'Inter', 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif
- **Headings**: Bold, 3xl-6xl sizes with text shadows
- **Body Text**: Regular, sm-lg sizes with relaxed line height

### Animations
- **Fade-in**: Opacity 0 → 1 with translateY
- **Slide-in**: TranslateX animations from sides
- **Hover Effects**: Scale, translate, and color transitions
- **Scroll Triggers**: Intersection Observer with 0.1-0.2 threshold

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS with custom configuration in `tailwind.config.js`:
- Extended color palette
- Custom animations
- Responsive breakpoints

### Vite
Configured for React with fast refresh and optimized builds.

### Swiper
Product carousel uses Swiper with:
- Autoplay (3s delay)
- Pagination with dynamic bullets
- Navigation arrows
- Responsive breakpoints (1, 2, or 3 slides)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column layouts)
- **Tablet**: 640px - 1024px (2 column layouts)
- **Desktop**: > 1024px (3 column layouts, full features)

## 🎯 Key Components

### Navbar
- Sticky navigation with logo
- Desktop: Horizontal menu with blue underline on active/hover
- Mobile: Hamburger menu with full-screen overlay
- Smooth scroll to sections

### Hero Section
- Full-screen video background with fallback
- Gradient overlay for text readability
- Fade-up animations on load
- Animated scroll indicator

### Products Carousel
- 6 product categories with images
- Auto-play with manual controls
- Blue-themed navigation arrows and dots
- Hover effects with blue underlines on titles
- Touch-enabled for mobile

### Contact Form
- Animated plane illustration
- Form validation
- Success message feedback
- Blue-themed submit button
- Hover effects on inputs

## 🚀 Deployment

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist/` folder to Netlify:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is proprietary and confidential. All rights reserved by Raghuvamsi Group.

## 👥 Authors

- **Development Team** - Initial work and design implementation

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Swiper.js for the carousel component
- Vite for the blazing-fast build tool

## 📞 Contact

For questions or support, please contact:
- **Email**: info@raghuvamsi.com
- **Website**: [www.raghuvamsi.com](https://www.raghuvamsi.com)

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Built with ❤️ for Raghuvamsi Group - Excellence in Aerospace & Defense Manufacturing**
