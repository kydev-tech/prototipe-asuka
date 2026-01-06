import { DollarSign, Zap, ShieldCheck, Target, Smartphone, Award } from 'lucide-react';

const WhyChooseUs = ({ currentLang = 'ID' }) => {
  // Translations
  const translations = {
    ID: {
      title: 'Mengapa Memilih Kami?',
      subtitle: 'Kami berkomitmen memberikan solusi engineering terbaik dengan standar kualitas tinggi dan pelayanan profesional',
      reasons: [
        {
          title: "Harga Terbaik",
          description: "Kami memberikan harga yang terjangkau kepada para konsumen dari segala bidang."
        },
        {
          title: "Pelayanan Cepat",
          description: "Kami melayani dengan sistem terbuka dan consumer centric yang berarti fokus pada output yang membuat pelanggan merasa puas."
        },
        {
          title: "Jaminan Mutu",
          description: "Selain itu kami menjamin mutu distribusi dengan sangat baik dan memberikan jaminan garansi kepada setiap mitra usaha kami termasuk anda konsumen dan juga pembeli."
        },
        {
          title: "Kinerja Maksimal",
          description: "Kami memiliki sumber daya terbaik dan selalu berbenah setiap kalinya. Dengan sumber daya manusia berkualitas, semua produk yang ada di PT Asuka Febians Tekindo akan dipastikan berkualitas dengan pengolahan dan manajemen terbaik."
        },
        {
          title: "Fleksibel",
          description: "Kami juga terus berupaya untuk memudahkan para pelanggan untuk mengakses PT Asuka Febians Tekindo seperti salah satunya adalah portal website, kemudian layanan support (CS) online yang bisa dihubungi via whatsapp, dan lain sebagainya."
        },
        {
          title: "Terpercaya",
          description: "Karena kami berencana mengembangkan bisnis ke taraf nasional, kami berjanji akan terus meningkatkan kualitas pelayanan, fasilitas, dan untuk semua pihak agar semakin mampu memberikan yang terbaik."
        }
      ]
    },
    EN: {
      title: 'Why Choose Us?',
      subtitle: 'We are committed to providing the best engineering solutions with high quality standards and professional service',
      reasons: [
        {
          title: "Best Prices",
          description: "We offer affordable prices to consumers from all industries."
        },
        {
          title: "Fast Service",
          description: "We serve with an open system and consumer-centric approach, focusing on outputs that ensure customer satisfaction."
        },
        {
          title: "Quality Assurance",
          description: "We guarantee excellent distribution quality and provide warranty guarantees to all our business partners, including you as consumers and buyers."
        },
        {
          title: "Maximum Performance",
          description: "We have the best resources and continuously improve. With quality human resources, all products at PT Asuka Febians Tekindo are guaranteed to be high-quality with the best processing and management."
        },
        {
          title: "Flexible",
          description: "We continuously strive to make it easier for customers to access PT Asuka Febians Tekindo, such as through our website portal and online customer support (CS) that can be contacted via WhatsApp, among others."
        },
        {
          title: "Trusted",
          description: "As we plan to expand our business nationally, we promise to continuously improve service quality, facilities, and everything for all parties to better deliver the best."
        }
      ]
    },
    JP: {
      title: '当社を選ぶ理由',
      subtitle: '高品質基準とプロフェッショナルなサービスで最高のエンジニアリングソリューションを提供することをお約束します',
      reasons: [
        {
          title: "最高の価格",
          description: "あらゆる業界のお客様に手頃な価格を提供しています。"
        },
        {
          title: "迅速なサービス",
          description: "オープンシステムと顧客中心のアプローチで、お客様の満足を重視したサービスを提供しています。"
        },
        {
          title: "品質保証",
          description: "優れた流通品質を保証し、すべてのビジネスパートナー、お客様、購入者に保証を提供します。"
        },
        {
          title: "最大のパフォーマンス",
          description: "最高のリソースを持ち、継続的に改善しています。質の高い人材により、PT Asuka Febians Tekindoのすべての製品は最高の処理と管理で高品質を保証します。"
        },
        {
          title: "柔軟性",
          description: "ウェブサイトポータルやWhatsAppで連絡可能なオンラインカスタマーサポート（CS）など、お客様がPT Asuka Febians Tekindoにアクセスしやすくするよう継続的に努力しています。"
        },
        {
          title: "信頼性",
          description: "全国的にビジネスを拡大する計画に伴い、すべての関係者により良いサービスを提供するため、サービス品質、施設などを継続的に向上させることをお約束します。"
        }
      ]
    }
  };

  const t = translations[currentLang] || translations['ID'];

  const icons = [DollarSign, Zap, ShieldCheck, Target, Smartphone, Award];

  return (
    <section className="relative w-full py-20 md:py-28 bg-white">
      {/* Content */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Reasons Grid - 2 columns mobile, 3 columns desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.reasons.map((reason, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="group relative bg-gray-50 border border-gray-200 rounded-2xl p-4 md:p-8 hover:bg-white hover:border-sky-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
              >
                {/* Icon */}
                <div className="mb-3 md:mb-6">
                  <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl bg-sky-100 flex items-center justify-center group-hover:bg-sky-500 transition-colors duration-300">
                    <Icon className="w-5 h-5 md:w-8 md:h-8 text-sky-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-xs md:text-base text-gray-600 leading-snug md:leading-relaxed line-clamp-4 md:line-clamp-none">
                  {reason.description}
                </p>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 bg-linear-to-br from-sky-100 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;