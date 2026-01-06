import { Award, Users, TrendingUp, Star } from 'lucide-react';

const Customer = ({ currentLang = 'ID' }) => {
  const translations = {
    ID: {
      badge: 'Klien Kami',
      title: 'Dipercaya oleh Perusahaan Terkemuka',
      subtitle: 'Kami bangga telah bekerja sama dengan berbagai perusahaan industri ternama di Indonesia',
      stats: [
        { number: '50+', label: 'Klien Aktif' },
        { number: '200+', label: 'Proyek Selesai' },
        { number: '15+', label: 'Tahun Pengalaman' },
        { number: '100%', label: 'Kepuasan Klien' }
      ],
      trustedBy: 'Dipercaya Oleh',
      testimonialTitle: 'Apa Kata Mereka',
      testimonials: [
        {
          name: 'PT. Daikin Indonesia',
          position: 'Procurement Manager',
          text: 'Kerjasama yang sangat profesional dengan hasil berkualitas tinggi. Tim yang responsive dan delivery tepat waktu.',
          rating: 5
        },
        {
          name: 'PT. Denso Indonesia',
          position: 'Engineering Head',
          text: 'Solusi engineering terbaik yang kami pernah dapatkan. Sangat merekomendasikan untuk proyek-proyek besar.',
          rating: 5
        }
      ]
    },
    EN: {
      badge: 'Our Clients',
      title: 'Trusted by Leading Companies',
      subtitle: 'We are proud to have partnered with various leading industrial companies in Indonesia',
      stats: [
        { number: '50+', label: 'Active Clients' },
        { number: '200+', label: 'Completed Projects' },
        { number: '15+', label: 'Years Experience' },
        { number: '100%', label: 'Client Satisfaction' }
      ],
      trustedBy: 'Trusted By',
      testimonialTitle: 'What They Say',
      testimonials: [
        {
          name: 'PT. Daikin Indonesia',
          position: 'Procurement Manager',
          text: 'Very professional cooperation with high quality results. Responsive team and on-time delivery.',
          rating: 5
        },
        {
          name: 'PT. Denso Indonesia',
          position: 'Engineering Head',
          text: 'The best engineering solution we have ever received. Highly recommended for large projects.',
          rating: 5
        }
      ]
    },
    JP: {
      badge: '私たちのクライアント',
      title: '大手企業から信頼されています',
      subtitle: 'インドネシアのさまざまな大手産業企業とパートナーシップを結んでいることを誇りに思います',
      stats: [
        { number: '50+', label: 'アクティブクライアント' },
        { number: '200+', label: '完了プロジェクト' },
        { number: '15+', label: '年の経験' },
        { number: '100%', label: 'クライアント満足度' }
      ],
      trustedBy: '信頼されています',
      testimonialTitle: '彼らの声',
      testimonials: [
        {
          name: 'PT. Daikin Indonesia',
          position: '調達マネージャー',
          text: '高品質な結果を伴う非常にプロフェッショナルな協力。対応の良いチームと時間通りの配送。',
          rating: 5
        },
        {
          name: 'PT. Denso Indonesia',
          position: 'エンジニアリング責任者',
          text: '私たちが今まで受けた中で最高のエンジニアリングソリューション。大規模プロジェクトに強くお勧めします。',
          rating: 5
        }
      ]
    }
  };

  const t = translations[currentLang] || translations['ID'];

  // Customer logos
  const customers = [
    { name: 'Daikin', logo: '/pelanggan/daikin.png' },
    { name: 'Denso', logo: '/pelanggan/denso.png' },
    { name: 'HY', logo: '/pelanggan/hy.png' },
    { name: 'TMMIN', logo: '/pelanggan/tmmin.png' }
  ];

  // Duplicate for seamless infinite scroll
  const duplicatedCustomers = [...customers, ...customers, ...customers];

  return (
    <section id="customer" className="relative w-full bg-linear-to-br from-gray-50 to-white py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-sky-100 rounded-full text-sky-700 text-sm font-medium">
            <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></span>
            {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {t.stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="text-3xl md:text-4xl font-bold text-sky-500 mb-2">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trusted By Label */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
            {t.trustedBy}
          </h3>
        </div>
      </div>

      {/* Logo Marquee Section */}
      <div className="relative w-full bg-white py-12 overflow-hidden border-y border-gray-200">
        {/* Gradient Fade Edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Marquee Container */}
        <div className="marquee-wrapper">
          <div className="marquee-content">
            {duplicatedCustomers.map((customer, index) => (
              <div key={index} className="marquee-item">
                <div className="customer-logo-card">
                  <img
                    src={customer.logo}
                    alt={customer.name}
                    className="customer-logo"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl mt-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.testimonialTitle}
          </h3>
          <div className="w-20 h-1 bg-sky-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {t.testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-6xl text-sky-100 font-serif leading-none">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6 relative z-10">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.position}</div>
              </div>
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
          animation: scroll 40s linear infinite;
          will-change: transform;
        }

        .marquee-item {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          padding: 0 2rem;
        }

        .customer-logo-card {
          width: 200px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 1rem;
          padding: 1.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb;
        }

        .customer-logo-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          border-color: #0ea5e9;
        }

        .customer-logo {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          filter: grayscale(100%);
          transition: filter 0.3s ease;
        }

        .customer-logo-card:hover .customer-logo {
          filter: grayscale(0%);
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

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .customer-logo-card {
            width: 160px;
            height: 100px;
            padding: 1rem;
          }

          .marquee-item {
            padding: 0 1rem;
          }

          .marquee-content {
            animation-duration: 30s;
          }
        }
      `}</style>
    </section>
  );
};

export default Customer;