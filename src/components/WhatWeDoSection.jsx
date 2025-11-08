import { useState, useEffect, useRef } from 'react';

const WhatWeDoSection = () => {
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
        threshold: 0.1,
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

  const services = [
    {
      title: "Manufacturing and Infrastructure",
      description: "State-of-the-art facilities equipped for large-scale aerospace component production with advanced automation."
    },
    {
      title: "Engineering",
      description: "End-to-end design and precision engineering solutions tailored to meet complex aerospace requirements."
    },
    {
      title: "Precision Machining",
      description: "Multi-axis CNC capabilities ensuring micrometer-level accuracy in the most complex aerospace parts."
    },
    {
      title: "Electro-mechanical Assembly",
      description: "Integration of mechanical and electronic subsystems for critical aerospace applications."
    },
    {
      title: "High Precision Gears",
      description: "Design and manufacturing of aerospace-grade gear systems with exact tolerances and reliability."
    },
    {
      title: "Composites",
      description: "Lightweight composite structures engineered for optimal strength and performance in flight systems."
    },
    {
      title: "Surface Treatment",
      description: "Specialized coatings, heat treatments, and surface finishing processes for enhanced durability."
    },
    {
      title: "Sheet Metal Fabrication",
      description: "Complex sheet metal forming and structural fabrication for aircraft and aerospace components."
    },
    {
      title: "Assembly and Welding",
      description: "Certified aerospace welding and assembly services for high-reliability critical applications."
    },
    {
      title: "Fasteners",
      description: "Custom aerospace fasteners manufactured to global standards with full traceability and certification."
    },
    {
      title: "Electronic & Wire Harnesses",
      description: "High-performance wiring systems designed for flight-critical electronics and avionics."
    },
    {
      title: "UAV / Drones",
      description: "Design and manufacture of UAV structural components and propulsion systems for unmanned applications."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden py-16 md:py-20"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/assets/whatwedo-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title with Icon */}
        <div 
          className={`flex items-center gap-3 justify-center md:justify-start mb-12 md:mb-16 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Star Icon */}
          <svg 
            className="w-8 h-8 md:w-10 md:h-10 text-blue-400" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          
          <h2 
            className="text-3xl md:text-4xl font-semibold text-white/90"
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)'
            }}
          >
            What We Do
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-slate-800/70 via-slate-900/60 to-black/80 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.02] border border-slate-600/40 hover:border-blue-400/60 overflow-hidden ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 80}ms` : '0ms',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
              }}
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-600/0 group-hover:from-blue-500/10 group-hover:to-blue-600/5 transition-all duration-500 rounded-2xl"></div>
              
              {/* Card number indicator */}
              <div className="absolute top-4 right-4 text-5xl font-bold text-white/5 group-hover:text-blue-400/10 transition-all duration-500">
                {String(index + 1).padStart(2, '0')}
              </div>
              
              <div className="relative z-10">
                <h3 
                  className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300"
                  style={{
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
                  }}
                >
                  {service.title}
                </h3>
                
                {/* Decorative line */}
                <div className="w-12 h-[2px] bg-gradient-to-r from-blue-400 to-transparent mb-3 group-hover:w-20 transition-all duration-500"></div>
                
                <p 
                  className="text-sm text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300"
                  style={{
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                  }}
                >
                  {service.description}
                </p>
              </div>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
