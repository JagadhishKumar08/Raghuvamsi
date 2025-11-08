import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // Trigger fade-up animation on mount
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleVideoError = () => {
    setVideoError(true);
    console.warn('Video failed to load. Using fallback background.');
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      {!videoError && (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/hero-poster.png"
          onError={handleVideoError}
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ aspectRatio: '16/9' }}
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Fallback Background (if video fails to load) */}
      {videoError && (
        <div 
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-800"
          style={{
            backgroundImage: 'url(/assets/hero-poster.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
      )}

      {/* Gradient Overlay - Bottom to Top (subtle darkening) */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/40 via-black/20 to-transparent"></div>

      {/* Hero Content - No Blur Background */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 py-20">
        <div className="text-center max-w-4xl">
          {/* Main Heading with Fade-up Animation */}
          <h1
            className={`text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight transition-all duration-1000 ease-out ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
              fontFamily: "'Poppins', 'Inter', sans-serif"
            }}
          >
            Creating value with precision.
          </h1>
          
          {/* Subheading with Delayed Fade-up Animation */}
          <p
            className={`mt-4 sm:mt-6 text-base sm:text-lg md:text-xl font-light text-white/95 leading-relaxed transition-all duration-1000 ease-out ${
              isVisible 
                ? 'opacity-100 translate-y-0 delay-200' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
              fontFamily: "'Inter', 'Poppins', sans-serif",
              transitionDelay: isVisible ? '200ms' : '0ms'
            }}
          >
            Excellence in manufacturing and innovation.
          </p>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce opacity-60">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
