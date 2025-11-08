import { useState, useEffect, useRef } from 'react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden flex items-center mt-12 md:mt-16"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      >
        <source src="/assets/about-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gradient Overlay for Better Blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 mix-blend-multiply"></div>

      {/* Content Wrapper - Aligned Layout */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 w-full items-start">
        
        {/* Left Column - Raghuvamsi */}
        <div className="max-w-md">
          <h2 
            className={`text-3xl md:text-4xl font-semibold text-white/90 underline underline-offset-4 decoration-blue-400 mb-4 transition-all duration-700 ease-out hover:text-white hover:decoration-blue-300 ${
              isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-8'
            }`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)'
            }}
          >
            Raghuvamsi
          </h2>
          <p 
            className={`text-sm sm:text-base md:text-lg text-white/85 leading-relaxed md:leading-snug transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)',
              transitionDelay: isVisible ? '200ms' : '0ms'
            }}
          >
            Raghu Vamsi Group has carved a space for itself in the Aerospace & Defense industry worldwide over the past two decades since its inception in the year 2004. The Company and its subsidiaries have gained the trust and built lasting relationships over these years by delivering High Precision Engineering Components and Sub-Assemblies to some of the largest Global Corporations.
          </p>
        </div>

        {/* Right Column - History */}
        <div className="max-w-md">
          <h2 
            className={`text-3xl md:text-4xl font-semibold text-white/90 underline underline-offset-4 decoration-blue-400 mb-4 transition-all duration-700 ease-out hover:text-white hover:decoration-blue-300 ${
              isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-8'
            }`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)',
              transitionDelay: isVisible ? '100ms' : '0ms'
            }}
          >
            History
          </h2>
          <p 
            className={`text-sm sm:text-base md:text-lg text-white/85 leading-relaxed md:leading-snug transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)',
              transitionDelay: isVisible ? '400ms' : '0ms'
            }}
          >
            The early foundations of the business started by Mr. G. Thirmurthulu in 1992 in the area of Power Transmission and initiated cast iron castings and machining in 1998 led the group into gaining expertise and developing the capabilities in precision engineering.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
