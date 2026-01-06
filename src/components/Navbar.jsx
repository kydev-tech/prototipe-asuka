import { useState } from 'react';
import { X, Globe } from 'lucide-react';

const Navbar = ({ currentLang = 'ID', setCurrentLang }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const languages = [
    { code: 'ID', name: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'JP', name: '日本語', flag: '🇯🇵' }
  ];

  // Sistem Translate Manual
  const translations = {
    ID: {
      home: 'Beranda',
      about: 'Tentang Kami',
      gallery: 'Galeri',
      content: 'Konten',
      customer: 'Customer',
      contact: 'Kontak',
      cta: 'Mulai Sekarang'
    },
    EN: {
      home: 'Home',
      about: 'About Us',
      gallery: 'Gallery',
      content: 'Content',
      customer: 'Customer',
      contact: 'Contact',
      cta: 'Get Started'
    },
    JP: {
      home: 'ホーム',
      about: '私たちについて',
      gallery: 'ギャラリー',
      content: 'コンテンツ',
      customer: 'お客様',
      contact: 'お問い合わせ',
      cta: '今すぐ始める'
    }
  };

  // Fungsi untuk mendapatkan terjemahan
  const t = (key) => translations[currentLang][key] || key;

  const menuItems = [
    { key: 'home', href: '#home' },
    { key: 'about', href: '#about' },
    { key: 'gallery', href: '#gallery' },
    { key: 'content', href: '#content' },
    { key: 'customer', href: '#customer' },
    { key: 'contact', href: '#contact' }
  ];

  const handleLanguageChange = (langCode) => {
    if (setCurrentLang) {
      setCurrentLang(langCode); // Update parent state
    }
    setIsLangOpen(false);
  };

  return (
    <>
      {/* Backdrop with Blur Effect */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-md z-40 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <nav className="fixed w-full top-0 z-50 bg-linear-to-b from-black/50 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="shrink-0 flex items-center">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="h-16 w-auto object-contain"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {menuItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="px-4 py-2 text-white hover:text-sky-400 hover:bg-white/10 rounded-md transition-all duration-200 font-medium"
                >
                  {t(item.key)}
                </a>
              ))}
            </div>

            {/* Right Side - Language Switcher & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center space-x-2 px-3 py-2 text-white hover:text-sky-400 hover:bg-white/10 rounded-md transition-all duration-200"
                >
                  <Globe size={18} />
                  <span className="font-medium">{currentLang}</span>
                </button>

                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-black/90 backdrop-blur-md rounded-lg shadow-lg py-2 border border-white/20">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full text-left px-4 py-2 flex items-center space-x-3 hover:bg-white/10 transition-colors ${
                          currentLang === lang.code ? 'bg-white/10 text-sky-400' : 'text-white'
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <button className="px-5 py-2 bg-sky-500 text-white rounded-md hover:bg-sky-600 transition-colors duration-200 font-medium shadow-sm">
                {t('cta')}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              {/* Mobile Language Switcher */}
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 text-white hover:text-sky-400 hover:bg-white/10 rounded-md"
              >
                <Globe size={20} />
              </button>

              {/* Custom Hamburger Menu */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 hover:bg-white/10 rounded-md group relative w-10 h-10 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <div className="relative w-6 h-6">
                    {/* Top line */}
                    <span
                      className={`absolute left-0 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out group-hover:bg-sky-400 ${
                        isMenuOpen 
                          ? 'w-6 top-1/2 -translate-y-1/2 rotate-45' 
                          : 'w-6 top-1'
                      }`}
                    />
                    {/* Middle line */}
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out group-hover:bg-sky-400 ${
                        isMenuOpen ? 'w-0 opacity-0' : 'w-4 opacity-100'
                      }`}
                    />
                    {/* Bottom line */}
                    <span
                      className={`absolute left-0 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out group-hover:bg-sky-400 ${
                        isMenuOpen 
                          ? 'w-6 top-1/2 -translate-y-1/2 -rotate-45' 
                          : 'w-5 bottom-1'
                      }`}
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Language Dropdown */}
        {isLangOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/20">
            <div className="px-4 py-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full text-left px-4 py-3 flex items-center space-x-3 rounded-md ${
                    currentLang === lang.code ? 'bg-white/10 text-sky-400' : 'text-white'
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className="font-medium">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu - Slide from Right */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 hover:bg-sky-50 rounded-md text-gray-700 hover:text-sky-500 transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="px-6 py-4 space-y-2">
          {menuItems.map((item, index) => (
            <a
              key={item.key}
              href={item.href}
              className="block px-4 py-3 text-gray-700 hover:text-sky-500 hover:bg-sky-50 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
              style={{
                animation: isMenuOpen ? `slideIn 0.3s ease-out ${index * 0.05}s both` : 'none'
              }}
            >
              {t(item.key)}
            </a>
          ))}
          
          {/* CTA Button */}
          <button 
            className="w-full mt-6 px-4 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors duration-200 font-medium shadow-sm"
            style={{
              animation: isMenuOpen ? `slideIn 0.3s ease-out ${menuItems.length * 0.05}s both` : 'none'
            }}
          >
            {t('cta')}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;