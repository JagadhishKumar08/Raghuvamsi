import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import ProductsCarousel from './components/ProductsCarousel';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      {/* Hero Section with Video Background */}
      <HeroSection />
      
      {/* About Section with Video Background */}
      <AboutSection />
      
      {/* What We Do Section with Cards */}
      <WhatWeDoSection />
      
      {/* Products & Capabilities Carousel */}
      <ProductsCarousel />
      
      {/* Contact Section */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
