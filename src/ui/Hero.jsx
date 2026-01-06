import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = ({ currentLang = 'ID' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    '/convey/1.jpg',
    '/convey/2.jpeg',
    '/convey/3.jpg'
  ];

  // Translations
  const translations = {
    ID: {
      description: 'Solusi terpadu untuk',
      generalTrading: 'general trading',
      machineInstallation: 'machine installation',
      electricalSystems: 'electrical systems',
      wiring: 'wiring',
      and: 'dan',
      withStandard: 'dengan standar internasional',
      contactUs: 'Hubungi Kami',
      learnMore: 'Pelajari Lebih Lanjut'
    },
    EN: {
      description: 'Integrated solutions for',
      generalTrading: 'general trading',
      machineInstallation: 'machine installation',
      electricalSystems: 'electrical systems',
      wiring: 'wiring',
      and: 'and',
      withStandard: 'with international standards',
      contactUs: 'Contact Us',
      learnMore: 'Learn More'
    },
    JP: {
      description: '総合的なソリューション',
      generalTrading: '総合商社',
      machineInstallation: '機械設置',
      electricalSystems: '電気システム',
      wiring: '配線工事',
      and: 'と',
      withStandard: '国際基準に準拠',
      contactUs: 'お問い合わせ',
      learnMore: '詳細を見る'
    }
  };

  const t = (key) => translations[currentLang]?.[key] || translations['ID'][key] || key;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <section id="home" className="relative w-full h-screen">
      {/* Background Images */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl">
          <div className="max-w-3xl">
            
            {/* Company Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              PT. ASUKA FEBIANS
              <br />
              <span className="text-sky-400">TEKINDO</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 mb-6 sm:mb-8 leading-relaxed">
              {t('description')} <span className="text-sky-400 font-medium">{t('generalTrading')}</span>, <span className="text-sky-400 font-medium">{t('machineInstallation')}</span>, <span className="text-sky-400 font-medium">{t('electricalSystems')}</span>, {t('and')} <span className="text-sky-400 font-medium">{t('wiring')}</span> {t('withStandard')}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="group px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
                {t('contactUs')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/30">
                {t('learnMore')}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Slide Indicators - Bottom Center */}
      <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-8 sm:w-10 h-2 sm:h-2.5 bg-white'
                : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;