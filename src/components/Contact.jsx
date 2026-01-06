import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = ({ currentLang = 'ID' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const translations = {
    ID: {
      badge: 'Hubungi Kami',
      title: 'Mari Bekerja Sama',
      subtitle: 'Kami siap membantu kebutuhan pengadaan barang dan jasa industri Anda',
      formTitle: 'Kirim Pesan',
      namePlaceholder: 'Nama Lengkap',
      emailPlaceholder: 'Email',
      phonePlaceholder: 'Nomor Telepon',
      subjectPlaceholder: 'Subjek',
      messagePlaceholder: 'Pesan Anda',
      sendButton: 'Kirim Pesan',
      successMessage: 'Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.',
      contactInfo: 'Informasi Kontak',
      officeHours: 'Jam Operasional',
      mondayFriday: 'Senin - Jumat',
      saturday: 'Sabtu',
      sunday: 'Minggu',
      closed: 'Tutup',
      visitUs: 'Kunjungi Kami',
      address: 'Kawasan Industri Jatiwangi Blok D5 No. 26, Pasir Gombong, Jatiwangi, Cikarang Barat, Bekasi, Jawa Barat 17520'
    },
    EN: {
      badge: 'Contact Us',
      title: "Let's Work Together",
      subtitle: 'We are ready to help your industrial goods and services procurement needs',
      formTitle: 'Send Message',
      namePlaceholder: 'Full Name',
      emailPlaceholder: 'Email',
      phonePlaceholder: 'Phone Number',
      subjectPlaceholder: 'Subject',
      messagePlaceholder: 'Your Message',
      sendButton: 'Send Message',
      successMessage: 'Your message has been sent! We will contact you soon.',
      contactInfo: 'Contact Information',
      officeHours: 'Office Hours',
      mondayFriday: 'Monday - Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
      closed: 'Closed',
      visitUs: 'Visit Us',
      address: 'Jatiwangi Industrial Area Block D5 No. 26, Pasir Gombong, Jatiwangi, West Cikarang, Bekasi, West Java 17520'
    },
    JP: {
      badge: 'お問い合わせ',
      title: '一緒に働きましょう',
      subtitle: '産業用品およびサービスの調達ニーズをサポートする準備ができています',
      formTitle: 'メッセージを送信',
      namePlaceholder: 'フルネーム',
      emailPlaceholder: 'メール',
      phonePlaceholder: '電話番号',
      subjectPlaceholder: '件名',
      messagePlaceholder: 'メッセージ',
      sendButton: 'メッセージを送信',
      successMessage: 'メッセージが送信されました！すぐにご連絡いたします。',
      contactInfo: '連絡先情報',
      officeHours: '営業時間',
      mondayFriday: '月曜日 - 金曜日',
      saturday: '土曜日',
      sunday: '日曜日',
      closed: '閉店',
      visitUs: '訪問',
      address: 'ジャティワンギ工業地域ブロックD5 No. 26、パシールゴンボン、ジャティワンギ、西チカラン、ブカシ、西ジャワ 17520'
    }
  };

  const t = translations[currentLang] || translations['ID'];

  const contactDetails = [
    {
      icon: MapPin,
      title: t.visitUs,
      content: t.address,
      link: 'https://maps.google.com/?q=PT.ASUKA+FEBIANS+TEKINDO'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+62 21 xxxx xxxx',
      link: 'tel:+6221xxxxxxxx'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@asukafebians.com',
      link: 'mailto:info@asukafebians.com'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.phone && formData.subject && formData.message) {
      setIsSubmitted(true);
      
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section id="contact" className="relative w-full bg-gray-50 py-20 md:py-28">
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

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Column - Contact Info & Map */}
          <div className="space-y-8">
            
            {/* Contact Cards */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t.contactInfo}
              </h3>
              
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <a
                    key={index}
                    href={detail.link}
                    target={detail.icon === MapPin ? '_blank' : undefined}
                    rel={detail.icon === MapPin ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center shrink-0 group-hover:bg-sky-500 transition-colors">
                      <Icon className="w-6 h-6 text-sky-500 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{detail.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{detail.content}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Office Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-sky-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{t.officeHours}</h3>
              </div>
              <div className="space-y-2 pl-15">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">{t.mondayFriday}</span>
                  <span className="text-gray-600">08:00 - 17:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700 font-medium">{t.saturday}</span>
                  <span className="text-gray-600">08:00 - 12:00</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 font-medium">{t.sunday}</span>
                  <span className="text-red-500 font-medium">{t.closed}</span>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15860.977820187289!2d107.08748132490214!3d-6.362399946511401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e699139a5c70da5%3A0x2a082ea7cf739db5!2sPT.ASUKA%20FEBIANS%20TEKINDO!5e0!3m2!1sid!2sid!4v1767676176950!5m2!1sid!2sid" 
                width="100%" 
                height="400" 
                style={{ border: 0 }}
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="PT. Asuka Febians Tekindo Location"
              />
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t.formTitle}
              </h3>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {currentLang === 'ID' && 'Terkirim!'}
                    {currentLang === 'EN' && 'Sent!'}
                    {currentLang === 'JP' && '送信完了！'}
                  </h4>
                  <p className="text-gray-600">{t.successMessage}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={t.phonePlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder={t.subjectPlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={t.messagePlaceholder}
                      rows="6"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-sky-500 text-white text-lg font-semibold rounded-lg hover:bg-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 group"
                  >
                    <span>{t.sendButton}</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;