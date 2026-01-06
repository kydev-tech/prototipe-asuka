import { Calendar, TrendingUp, Users, Award, Target, Briefcase } from 'lucide-react';

const AboutUs = ({ currentLang = 'ID' }) => {
  const translations = {
    ID: {
      badge: 'Tentang Kami',
      title: 'PT. ASUKA FEBIANS TEKINDO',
      subtitle: 'Mitra Terpercaya dalam Pengadaan Barang dan Jasa',
      foundedLabel: 'Didirikan',
      foundedDate: '13 Maret 2021',
      experienceLabel: 'Pengalaman Sejak',
      experienceYear: '2013',
      paragraph1: 'Berawal dari pengalaman di bidang garment sejak tahun 2013, kami terus berkembang dan memperluas lini usaha untuk memberikan solusi terbaik bagi industri.',
      paragraph2: 'Saat ini, PT. ASUKA FEBIANS TEKINDO bergerak dalam pengadaan barang dan jasa yang meliputi Garment, Machining Parts, Technical Engineering, Fabrication, serta Kontraktor.',
      paragraph3: 'Kami berkomitmen untuk mendukung berbagai kegiatan proses produksi, baik pada industri skala besar maupun industri kecil, dengan mengutamakan kualitas, ketepatan, dan profesionalisme.',
      ourServicesTitle: 'Layanan Kami',
      services: [
        { name: 'Garment', desc: 'Produksi pakaian industri berkualitas' },
        { name: 'Machining Parts', desc: 'Komponen mesin presisi tinggi' },
        { name: 'Technical Engineering', desc: 'Solusi teknik profesional' },
        { name: 'Fabrication', desc: 'Fabrikasi metal dan struktur' },
        { name: 'Kontraktor', desc: 'Layanan kontraktor terpercaya' }
      ],
      visionTitle: 'Visi Kami',
      visionText: 'Menjadi perusahaan pengadaan barang dan jasa terdepan yang dikenal akan kualitas, inovasi, dan kepercayaan di Indonesia',
      missionTitle: 'Misi Kami',
      missions: [
        'Memberikan produk dan layanan berkualitas tinggi',
        'Membangun kemitraan jangka panjang dengan klien',
        'Terus berinovasi dan beradaptasi dengan teknologi',
        'Mendukung pertumbuhan industri nasional'
      ],
      ctaButton: 'Hubungi Kami'
    },
    EN: {
      badge: 'About Us',
      title: 'PT. ASUKA FEBIANS TEKINDO',
      subtitle: 'Trusted Partner in Goods and Services Procurement',
      foundedLabel: 'Founded',
      foundedDate: 'March 13, 2021',
      experienceLabel: 'Experience Since',
      experienceYear: '2013',
      paragraph1: 'Starting from experience in the garment industry since 2013, we continue to grow and expand our business lines to provide the best solutions for the industry.',
      paragraph2: 'Currently, PT. ASUKA FEBIANS TEKINDO operates in the procurement of goods and services including Garment, Machining Parts, Technical Engineering, Fabrication, and Contracting.',
      paragraph3: 'We are committed to supporting various production process activities, both in large-scale and small industries, prioritizing quality, accuracy, and professionalism.',
      ourServicesTitle: 'Our Services',
      services: [
        { name: 'Garment', desc: 'Quality industrial clothing production' },
        { name: 'Machining Parts', desc: 'High-precision machine components' },
        { name: 'Technical Engineering', desc: 'Professional technical solutions' },
        { name: 'Fabrication', desc: 'Metal and structure fabrication' },
        { name: 'Contractor', desc: 'Trusted contractor services' }
      ],
      visionTitle: 'Our Vision',
      visionText: 'To become a leading goods and services procurement company known for quality, innovation, and trust in Indonesia',
      missionTitle: 'Our Mission',
      missions: [
        'Provide high-quality products and services',
        'Build long-term partnerships with clients',
        'Continuously innovate and adapt with technology',
        'Support national industrial growth'
      ],
      ctaButton: 'Contact Us'
    },
    JP: {
      badge: '会社概要',
      title: 'PT. ASUKA FEBIANS TEKINDO',
      subtitle: '商品とサービス調達における信頼できるパートナー',
      foundedLabel: '設立',
      foundedDate: '2021年3月13日',
      experienceLabel: '経験年数',
      experienceYear: '2013年より',
      paragraph1: '2013年からアパレル業界での経験を活かし、業界に最適なソリューションを提供するためにビジネスラインを拡大し続けています。',
      paragraph2: '現在、PT. ASUKA FEBIANS TEKINDOは、アパレル、機械部品、技術工学、製造、および請負を含む商品とサービスの調達を行っています。',
      paragraph3: '大規模および小規模産業の両方において、品質、正確性、プロフェッショナリズムを優先し、さまざまな生産プロセス活動をサポートすることに尽力しています。',
      ourServicesTitle: '私たちのサービス',
      services: [
        { name: 'アパレル', desc: '高品質な産業用衣料生産' },
        { name: '機械部品', desc: '高精度機械コンポーネント' },
        { name: '技術工学', desc: 'プロフェッショナル技術ソリューション' },
        { name: '製造', desc: '金属および構造物の製造' },
        { name: '請負', desc: '信頼できる請負サービス' }
      ],
      visionTitle: '私たちのビジョン',
      visionText: '品質、革新、信頼で知られるインドネシアの主要な商品・サービス調達会社になること',
      missionTitle: '私たちのミッション',
      missions: [
        '高品質な製品とサービスを提供',
        'クライアントとの長期的なパートナーシップを構築',
        '技術革新と適応を継続',
        '国内産業の成長をサポート'
      ],
      ctaButton: 'お問い合わせ'
    }
  };

  const t = translations[currentLang] || translations['ID'];

  return (
    <section id="about" className="relative w-full bg-white">
      {/* Hero Section with Image */}
      <div className="relative h-[50vh] min-h-100 max-h-150">
        <img 
          src="/convey/1.jpg" 
          alt="PT Asuka Febians Tekindo" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/40" />
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium">
              <span className="w-2 h-2 bg-sky-400 rounded-full"></span>
              {t.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-3xl">
              {t.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 font-light max-w-2xl">
              {t.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl py-16 md:py-24">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 -mt-32 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
            <Calendar className="w-8 h-8 text-sky-500 mb-3" />
            <div className="text-sm text-gray-600 mb-1">{t.foundedLabel}</div>
            <div className="text-lg md:text-xl font-bold text-gray-900">{t.foundedDate}</div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
            <TrendingUp className="w-8 h-8 text-sky-500 mb-3" />
            <div className="text-sm text-gray-600 mb-1">{t.experienceLabel}</div>
            <div className="text-lg md:text-xl font-bold text-gray-900">{t.experienceYear}</div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
            <Users className="w-8 h-8 text-sky-500 mb-3" />
            <div className="text-sm text-gray-600 mb-1">Industri</div>
            <div className="text-lg md:text-xl font-bold text-gray-900">Semua Skala</div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
            <Award className="w-8 h-8 text-sky-500 mb-3" />
            <div className="text-sm text-gray-600 mb-1">Komitmen</div>
            <div className="text-lg md:text-xl font-bold text-gray-900">Profesional</div>
          </div>
        </div>

        {/* Company Story */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              {t.paragraph1}
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              {t.paragraph2}
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t.paragraph3}
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.ourServicesTitle}
            </h2>
            <div className="w-24 h-1 bg-sky-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {t.services.map((service, index) => (
              <div 
                key={index}
                className="group bg-gray-50 rounded-xl p-6 hover:bg-sky-50 hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-sky-300"
              >
                <Briefcase className="w-10 h-10 text-sky-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <div className="bg-linear-to-br from-sky-500 to-blue-600 rounded-2xl p-8 md:p-10 text-white">
            <Target className="w-12 h-12 mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">{t.visionTitle}</h3>
            <p className="text-lg leading-relaxed opacity-95">
              {t.visionText}
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gray-900 rounded-2xl p-8 md:p-10 text-white">
            <Award className="w-12 h-12 mb-6 text-sky-400" />
            <h3 className="text-2xl md:text-3xl font-bold mb-6">{t.missionTitle}</h3>
            <ul className="space-y-3">
              {t.missions.map((mission, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-gray-900 text-sm font-bold">{index + 1}</span>
                  </span>
                  <span className="text-base leading-relaxed">{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="px-10 py-4 bg-sky-500 text-white text-lg font-semibold rounded-xl hover:bg-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            {t.ctaButton}
          </button>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;