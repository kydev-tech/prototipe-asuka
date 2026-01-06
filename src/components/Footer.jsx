import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  ArrowUp,
  Clock,
  ChevronRight,
  Send
} from 'lucide-react';

const Footer = ({ currentLang = 'ID' }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const translations = {
    ID: {
      companyName: 'PT. ASUKA FEBIANS TEKINDO',
      tagline: 'Mitra Terpercaya dalam Pengadaan Barang dan Jasa',
      description: 'Kami berkomitmen memberikan solusi terbaik untuk kebutuhan industri Anda dengan standar kualitas internasional dan pelayanan profesional.',
      quickLinks: 'Menu Cepat',
      services: 'Layanan Kami',
      contactInfo: 'Hubungi Kami',
      followUs: 'Ikuti Kami',
      copyright: '2026 PT. Asuka Febians Tekindo. Hak Cipta Dilindungi.',
      links: {
        home: 'Beranda',
        about: 'Tentang Kami',
        gallery: 'Galeri',
        content: 'Konten',
        customer: 'Customer',
        contact: 'Kontak'
      },
      servicesList: [
        'Garment',
        'Machining Parts',
        'Technical Engineering',
        'Fabrication',
        'Kontraktor'
      ],
      address: 'Kawasan Industri Jatiwangi Blok D5 No. 26, Pasir Gombong, Jatiwangi, Cikarang Barat, Bekasi, Jawa Barat 17520',
      phone: '+62 21 xxxx xxxx',
      email: 'info@asukafebians.com',
      officeHours: 'Senin - Jumat: 08:00 - 17:00',
      scrollTop: 'Kembali ke Atas'
    },
    EN: {
      companyName: 'PT. ASUKA FEBIANS TEKINDO',
      tagline: 'Trusted Partner in Goods and Services Procurement',
      description: 'We are committed to providing the best solutions for your industrial needs with international quality standards and professional service.',
      quickLinks: 'Quick Links',
      services: 'Our Services',
      contactInfo: 'Contact Us',
      followUs: 'Follow Us',
      copyright: '2026 PT. Asuka Febians Tekindo. All Rights Reserved.',
      links: {
        home: 'Home',
        about: 'About Us',
        gallery: 'Gallery',
        content: 'Content',
        customer: 'Customer',
        contact: 'Contact'
      },
      servicesList: [
        'Garment',
        'Machining Parts',
        'Technical Engineering',
        'Fabrication',
        'Contractor'
      ],
      address: 'Jatiwangi Industrial Area Block D5 No. 26, Pasir Gombong, Jatiwangi, West Cikarang, Bekasi, West Java 17520',
      phone: '+62 21 xxxx xxxx',
      email: 'info@asukafebians.com',
      officeHours: 'Monday - Friday: 08:00 - 17:00',
      scrollTop: 'Back to Top'
    },
    JP: {
      companyName: 'PT. ASUKA FEBIANS TEKINDO',
      tagline: '商品とサービス調達における信頼できるパートナー',
      description: '国際品質基準とプロフェッショナルなサービスで、お客様の産業ニーズに最適なソリューションを提供することをお約束します。',
      quickLinks: 'クイックリンク',
      services: '私たちのサービス',
      contactInfo: 'お問い合わせ',
      followUs: 'フォロー',
      copyright: '2026 PT. Asuka Febians Tekindo. 全著作権所有。',
      links: {
        home: 'ホーム',
        about: '会社概要',
        gallery: 'ギャラリー',
        content: 'コンテンツ',
        customer: 'お客様',
        contact: 'お問い合わせ'
      },
      servicesList: [
        'アパレル',
        '機械部品',
        '技術工学',
        '製造',
        '請負'
      ],
      address: 'ジャティワンギ工業地域ブロックD5 No. 26、パシールゴンボン、ジャティワンギ、西チカラン、ブカシ、西ジャワ 17520',
      phone: '+62 21 xxxx xxxx',
      email: 'info@asukafebians.com',
      officeHours: '月曜日 - 金曜日: 08:00 - 17:00',
      scrollTop: 'トップへ戻る'
    }
  };

  const t = translations[currentLang] || translations['ID'];

  const quickLinks = [
    { name: t.links.home, href: '#home' },
    { name: t.links.about, href: '#about' },
    { name: t.links.gallery, href: '#gallery' },
    { name: t.links.content, href: '#content' },
    { name: t.links.customer, href: '#customer' },
    { name: t.links.contact, href: '#contact' }
  ];

  const socialMedia = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <>
      <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20px 20px, white 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl"></div>

        {/* Main Content */}
        <div className="relative py-16 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
            
            {/* Top Section - Company Highlight */}
            <div className="text-center mb-16">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="h-20 w-auto object-contain mx-auto mb-6"
              />
              <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">
                {t.companyName}
              </h3>
              <p className="text-sky-400 text-lg mb-4">{t.tagline}</p>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Middle Section - Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              
              {/* Quick Links */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-sky-500/50 transition-all duration-300">
                <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-sky-500 to-blue-500 rounded-full"></div>
                  {t.quickLinks}
                </h4>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      <a 
                        href={link.href}
                        className="text-gray-300 hover:text-sky-400 transition-all duration-200 text-sm flex items-center gap-3 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-sky-500/10 group-hover:bg-sky-500/20 flex items-center justify-center transition-all">
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-sky-500/50 transition-all duration-300">
                <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-sky-500 to-blue-500 rounded-full"></div>
                  {t.services}
                </h4>
                <ul className="space-y-3">
                  {t.servicesList.map((service, index) => (
                    <li key={index} className="text-gray-300 text-sm flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center">
                        <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                      </div>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-sky-500/50 transition-all duration-300">
                <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-sky-500 to-blue-500 rounded-full"></div>
                  {t.contactInfo}
                </h4>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-gray-300 text-sm group">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-all">
                      <MapPin className="w-4 h-4 text-sky-400" />
                    </div>
                    <span className="leading-relaxed">{t.address}</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-sm group">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-all">
                      <Phone className="w-4 h-4 text-sky-400" />
                    </div>
                    <a href={`tel:${t.phone}`} className="hover:text-sky-400 transition-colors">
                      {t.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-sm group">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-all">
                      <Mail className="w-4 h-4 text-sky-400" />
                    </div>
                    <a href={`mailto:${t.email}`} className="hover:text-sky-400 transition-colors">
                      {t.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-gray-300 text-sm group">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-all">
                      <Clock className="w-4 h-4 text-sky-400" />
                    </div>
                    <span>{t.officeHours}</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Section */}
            <div className="border-t border-white/10 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                
                {/* Copyright */}
                <p className="text-gray-400 text-sm text-center md:text-left">
                  © {t.copyright}
                </p>

                {/* Social Media */}
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 text-sm">{t.followUs}:</span>
                  <div className="flex gap-2">
                    {socialMedia.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          aria-label={social.label}
                          className="w-10 h-10 rounded-lg bg-white/5 hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-500 flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10 hover:border-transparent group"
                        >
                          <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </footer>

      {/* Enhanced Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 group z-50 transition-all duration-500 ${
          showScrollTop 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-20 pointer-events-none'
        }`}
        aria-label={t.scrollTop}
      >
        {/* Main Button */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
          
          {/* Button Body */}
          <div className="relative w-14 h-14 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-sky-500/50 transition-all duration-300 group-hover:scale-110">
            <ArrowUp className="w-6 h-6 text-white group-hover:-translate-y-1 transition-transform duration-300" />
          </div>

          {/* Ripple Effect */}
          <div className="absolute inset-0 rounded-2xl border-2 border-sky-400 opacity-0 group-hover:opacity-100 animate-ping"></div>
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          {t.scrollTop}
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      </button>
    </>
  );
};

export default Footer;