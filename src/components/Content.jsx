import { useState } from 'react';
import { Calendar, Clock, Tag, ArrowRight, Play, User } from 'lucide-react';

const Content = ({ currentLang = 'ID' }) => {
  const [activeTab, setActiveTab] = useState('all');

  const translations = {
    ID: {
      badge: 'Konten & Update',
      title: 'Berita, Acara & Video',
      subtitle: 'Informasi terbaru seputar kegiatan, proyek, dan perkembangan perusahaan kami',
      tabs: {
        all: 'Semua',
        news: 'Berita',
        events: 'Acara',
        videos: 'Video'
      },
      readMore: 'Baca Selengkapnya',
      watchVideo: 'Tonton Video',
      noContent: 'Belum ada konten di kategori ini',
      author: 'Oleh',
      duration: 'Durasi'
    },
    EN: {
      badge: 'Content & Updates',
      title: 'News, Events & Videos',
      subtitle: 'Latest information about our activities, projects, and company developments',
      tabs: {
        all: 'All',
        news: 'News',
        events: 'Events',
        videos: 'Videos'
      },
      readMore: 'Read More',
      watchVideo: 'Watch Video',
      noContent: 'No content in this category yet',
      author: 'By',
      duration: 'Duration'
    },
    JP: {
      badge: 'コンテンツ＆アップデート',
      title: 'ニュース、イベント＆ビデオ',
      subtitle: '当社の活動、プロジェクト、および企業の発展に関する最新情報',
      tabs: {
        all: 'すべて',
        news: 'ニュース',
        events: 'イベント',
        videos: 'ビデオ'
      },
      readMore: '続きを読む',
      watchVideo: 'ビデオを見る',
      noContent: 'このカテゴリにはまだコンテンツがありません',
      author: '投稿者',
      duration: '期間'
    }
  };

  const t = translations[currentLang] || translations['ID'];

  const contentData = {
    ID: [
      {
        id: 1,
        type: 'news',
        image: '/convey/1.jpg',
        title: 'Ekspansi Layanan PT. Asuka Febians Tekindo di Sektor Industri',
        excerpt: 'Kami dengan bangga mengumumkan perluasan layanan kami ke berbagai sektor industri baru, termasuk automotive dan manufacturing.',
        date: '15 Januari 2026',
        author: 'Tim Marketing',
        category: 'Company News',
        readTime: '5 menit'
      },
      {
        id: 2,
        type: 'event',
        image: '/convey/2.jpeg',
        title: 'Workshop Teknik Engineering untuk Mitra Industri',
        excerpt: 'Acara pelatihan teknis yang dihadiri oleh lebih dari 50 profesional dari berbagai perusahaan mitra kami.',
        date: '10 Januari 2026',
        author: 'Tim Events',
        category: 'Workshop',
        readTime: '3 menit'
      },
      {
        id: 3,
        type: 'video',
        image: '/convey/3.jpg',
        title: 'Company Profile PT. Asuka Febians Tekindo 2026',
        excerpt: 'Video profil perusahaan yang menampilkan fasilitas, tim profesional, dan berbagai proyek yang telah kami selesaikan.',
        date: '5 Januari 2026',
        author: 'Media Team',
        category: 'Company Profile',
        duration: '5:32'
      },
      {
        id: 4,
        type: 'news',
        image: '/convey/1.jpg',
        title: 'Kerjasama Strategis dengan Perusahaan Multinasional',
        excerpt: 'Penandatanganan MoU dengan partner internasional untuk pengembangan teknologi dan inovasi di bidang engineering.',
        date: '28 Desember 2025',
        author: 'Tim Corporate',
        category: 'Partnership',
        readTime: '4 menit'
      },
      {
        id: 5,
        type: 'event',
        image: '/convey/2.jpeg',
        title: 'Safety Training dan Sertifikasi K3',
        excerpt: 'Program pelatihan keselamatan kerja dan sertifikasi K3 untuk seluruh karyawan dan partner kontraktor.',
        date: '20 Desember 2025',
        author: 'HRD Department',
        category: 'Training',
        readTime: '4 menit'
      },
      {
        id: 6,
        type: 'video',
        image: '/convey/3.jpg',
        title: 'Proses Instalasi Mesin Industri - Behind The Scenes',
        excerpt: 'Dokumentasi lengkap proses instalasi dan commissioning mesin industri di salah satu proyek terbesar kami.',
        date: '15 Desember 2025',
        author: 'Technical Team',
        category: 'Documentation',
        duration: '8:15'
      }
    ],
    EN: [
      {
        id: 1,
        type: 'news',
        image: '/convey/1.jpg',
        title: 'PT. Asuka Febians Tekindo Service Expansion in Industrial Sector',
        excerpt: 'We proudly announce the expansion of our services to various new industrial sectors, including automotive and manufacturing.',
        date: 'January 15, 2026',
        author: 'Marketing Team',
        category: 'Company News',
        readTime: '5 min'
      },
      {
        id: 2,
        type: 'event',
        image: '/convey/2.jpeg',
        title: 'Engineering Technical Workshop for Industry Partners',
        excerpt: 'Technical training event attended by more than 50 professionals from our various partner companies.',
        date: 'January 10, 2026',
        author: 'Events Team',
        category: 'Workshop',
        readTime: '3 min'
      },
      {
        id: 3,
        type: 'video',
        image: '/convey/3.jpg',
        title: 'PT. Asuka Febians Tekindo Company Profile 2026',
        excerpt: 'Company profile video showcasing our facilities, professional team, and various projects we have completed.',
        date: 'January 5, 2026',
        author: 'Media Team',
        category: 'Company Profile',
        duration: '5:32'
      },
      {
        id: 4,
        type: 'news',
        image: '/convey/1.jpg',
        title: 'Strategic Cooperation with Multinational Company',
        excerpt: 'MoU signing with international partners for technology development and innovation in the engineering field.',
        date: 'December 28, 2025',
        author: 'Corporate Team',
        category: 'Partnership',
        readTime: '4 min'
      },
      {
        id: 5,
        type: 'event',
        image: '/convey/2.jpeg',
        title: 'Safety Training and K3 Certification',
        excerpt: 'Occupational safety training and K3 certification program for all employees and contractor partners.',
        date: 'December 20, 2025',
        author: 'HRD Department',
        category: 'Training',
        readTime: '4 min'
      },
      {
        id: 6,
        type: 'video',
        image: '/convey/3.jpg',
        title: 'Industrial Machine Installation Process - Behind The Scenes',
        excerpt: 'Complete documentation of the installation and commissioning process of industrial machinery in one of our largest projects.',
        date: 'December 15, 2025',
        author: 'Technical Team',
        category: 'Documentation',
        duration: '8:15'
      }
    ],
    JP: [
      {
        id: 1,
        type: 'news',
        image: '/convey/1.jpg',
        title: 'PT. Asuka Febians Tekindo 産業部門でのサービス拡大',
        excerpt: '自動車および製造業を含む、さまざまな新しい産業部門へのサービス拡大を誇りを持って発表いたします。',
        date: '2026年1月15日',
        author: 'マーケティングチーム',
        category: '企業ニュース',
        readTime: '5分'
      },
      {
        id: 2,
        type: 'event',
        image: '/convey/2.jpeg',
        title: '業界パートナー向けエンジニアリング技術ワークショップ',
        excerpt: 'さまざまなパートナー企業から50人以上の専門家が参加した技術トレーニングイベント。',
        date: '2026年1月10日',
        author: 'イベントチーム',
        category: 'ワークショップ',
        readTime: '3分'
      },
      {
        id: 3,
        type: 'video',
        image: '/convey/3.jpg',
        title: 'PT. Asuka Febians Tekindo 会社紹介 2026',
        excerpt: '当社の施設、プロフェッショナルチーム、完成したさまざまなプロジェクトを紹介する会社プロフィールビデオ。',
        date: '2026年1月5日',
        author: 'メディアチーム',
        category: '会社紹介',
        duration: '5:32'
      },
      {
        id: 4,
        type: 'news',
        image: '/convey/1.jpg',
        title: '多国籍企業との戦略的協力',
        excerpt: 'エンジニアリング分野における技術開発と革新のための国際パートナーとのMoU署名。',
        date: '2025年12月28日',
        author: '企業チーム',
        category: 'パートナーシップ',
        readTime: '4分'
      },
      {
        id: 5,
        type: 'event',
        image: '/convey/2.jpeg',
        title: '安全トレーニングとK3認証',
        excerpt: 'すべての従業員および請負パートナー向けの労働安全トレーニングとK3認証プログラム。',
        date: '2025年12月20日',
        author: 'HRD部門',
        category: 'トレーニング',
        readTime: '4分'
      },
      {
        id: 6,
        type: 'video',
        image: '/convey/3.jpg',
        title: '産業機械設置プロセス - 舞台裏',
        excerpt: '当社最大のプロジェクトの1つにおける産業機械の設置および試運転プロセスの完全なドキュメント。',
        date: '2025年12月15日',
        author: '技術チーム',
        category: 'ドキュメント',
        duration: '8:15'
      }
    ]
  };

  const contents = contentData[currentLang] || contentData['ID'];

  const filteredContent = activeTab === 'all' 
    ? contents 
    : contents.filter(item => item.type === activeTab);

  const getCategoryColor = (type) => {
    switch(type) {
      case 'news': return 'bg-blue-100 text-blue-700';
      case 'event': return 'bg-green-100 text-green-700';
      case 'video': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="content" className="relative w-full bg-white py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-sky-100 rounded-full text-sky-700 text-sm font-medium">
            <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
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

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['all', 'news', 'events', 'videos'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-sky-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t.tabs[tab]}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        {filteredContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredContent.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-gray-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Category Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(item.type)}`}>
                    {item.category}
                  </div>

                  {/* Video Play Button */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-sky-500 ml-1" fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{item.date}</span>
                    </div>
                    {item.type === 'video' ? (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.duration}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.readTime}</span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 pb-4 border-b border-gray-100">
                    <User className="w-4 h-4" />
                    <span>{t.author} {item.author}</span>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-500 hover:text-white transition-all duration-300 font-semibold group/btn">
                    <span>{item.type === 'video' ? t.watchVideo : t.readMore}</span>
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg">{t.noContent}</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Content;