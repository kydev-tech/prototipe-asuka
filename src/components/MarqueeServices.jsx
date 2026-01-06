const MarqueeServices = ({ currentLang = 'ID' }) => {
  // Translations for services
  const translations = {
    ID: {
      services: [
        "General Trading",
        "Machine Installation",
        "Electrical System",
        "Wiring & Cabling"
      ]
    },
    EN: {
      services: [
        "General Trading",
        "Machine Installation",
        "Electrical System",
        "Wiring & Cabling"
      ]
    },
    JP: {
      services: [
        "総合商社",
        "機械設置",
        "電気システム",
        "配線工事"
      ]
    }
  };

  const services = translations[currentLang]?.services || translations['ID'].services;

  // Duplikasi services untuk infinite loop yang seamless
  const duplicatedServices = [...services, ...services, ...services];

  return (
    <section className="relative w-full bg-sky-600 py-6 overflow-hidden">
      {/* linear Fade Edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-sky-600 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-sky-600 to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="marquee-wrapper">
        <div className="marquee-content">
          {duplicatedServices.map((service, index) => (
            <div key={index} className="marquee-item">
              <span className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold whitespace-nowrap">
                {service}
              </span>
              <span className="text-white/60 text-2xl sm:text-3xl md:text-4xl mx-8">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-wrapper {
          display: flex;
          width: 100%;
        }

        .marquee-content {
          display: flex;
          animation: scroll 30s linear infinite;
          will-change: transform;
        }

        .marquee-item {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        /* Pause on hover */
        .marquee-wrapper:hover .marquee-content {
          animation-play-state: paused;
        }

        /* Smooth performance optimization */
        .marquee-content {
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default MarqueeServices;