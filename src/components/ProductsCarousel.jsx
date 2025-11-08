import { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const ProductsCarousel = () => {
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

  const products = [
    {
      title: "Aerospace",
      image: "/assets/products/aerospace.png",
      description: "Advanced aerospace components and subsystems ensuring precision and reliability."
    },
    {
      title: "Defence",
      image: "/assets/products/defence.png",
      description: "Manufacturing of defense-grade mechanical and electronic assemblies."
    },
    {
      title: "Robotics",
      image: "/assets/products/robotics.png",
      description: "Intelligent robotic solutions for automation and aerospace integration."
    },
    {
      title: "Space",
      image: "/assets/products/space.png",
      description: "High-performance structural and propulsion components for space systems."
    },
    {
      title: "UAVs",
      image: "/assets/products/uavs.png",
      description: "Custom UAV and drone platforms with integrated flight control systems."
    },
    {
      title: "Oil & Gas",
      image: "/assets/products/oilgas.png",
      description: "Engineering solutions for oilfield and offshore component manufacturing."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full bg-black text-white py-20 md:py-28 overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <h2 
          className={`text-3xl md:text-4xl font-semibold text-center mb-12 tracking-wide transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)'
          }}
        >
          Products & Capabilities
        </h2>

        {/* Carousel */}
        <div 
          className={`transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: isVisible ? '200ms' : '0ms' }}
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="products-swiper"
          >
            {products.map((product, index) => (
              <SwiperSlide key={index}>
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10 hover:border-white/30 transition-all duration-500">
                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110 opacity-90"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="320" viewBox="0 0 400 320"%3E%3Crect fill="%23374151" width="400" height="320"/%3E%3Ctext fill="%239CA3AF" font-family="sans-serif" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + product.title + '%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/60"></div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <h3 
                      className="text-2xl font-semibold mb-3 text-white group-hover:translate-y-[-6px] transition-all duration-500 relative inline-block"
                      style={{
                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                        textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)'
                      }}
                    >
                      {product.title}
                      {/* Blue underline on hover */}
                      <span className="absolute left-0 bottom-[-4px] h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-500"></span>
                    </h3>
                    
                    <p 
                      className="text-sm text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                      }}
                    >
                      {product.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Custom Swiper Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .products-swiper {
          padding-bottom: 50px;
        }
        
        .products-swiper .swiper-pagination-bullet {
          background: rgba(96, 165, 250, 0.5);
          width: 10px;
          height: 10px;
          opacity: 0.6;
        }
        
        .products-swiper .swiper-pagination-bullet-active {
          background: #60a5fa;
          opacity: 1;
          width: 12px;
          height: 12px;
        }
        
        .products-swiper .swiper-button-next,
        .products-swiper .swiper-button-prev {
          color: #60a5fa;
          background: rgba(0, 0, 0, 0.5);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          opacity: 0;
          transition: all 0.3s ease;
        }
        
        .products-swiper:hover .swiper-button-next,
        .products-swiper:hover .swiper-button-prev {
          opacity: 1;
        }
        
        .products-swiper .swiper-button-next:hover,
        .products-swiper .swiper-button-prev:hover {
          background: rgba(96, 165, 250, 0.2);
          color: #60a5fa;
          transform: scale(1.1);
        }
        
        .products-swiper .swiper-button-next::after,
        .products-swiper .swiper-button-prev::after {
          font-size: 20px;
        }
      `}} />
    </section>
  );
};

export default ProductsCarousel;