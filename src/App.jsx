import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './ui/Hero';
import MarqueeServices from './components/MarqueeServices';
import WhyChooseUs from './components/WhyChooseUs';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';
import Content from './components/Content';
import Customer from './components/Customer';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // State untuk bahasa yang dipilih
  const [currentLang, setCurrentLang] = useState('ID');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Pass currentLang dan setCurrentLang sebagai props */}
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />
      <Hero currentLang={currentLang} />
      <MarqueeServices currentLang={currentLang} />
      <WhyChooseUs currentLang={currentLang} />
      <AboutUs currentLang={currentLang} />
      <Gallery currentLang={currentLang} />
      <Content currentLang={currentLang} />
      <Customer currentLang={currentLang} />
      <Contact currentLang={currentLang} />
      <Footer currentLang={currentLang} />
    </div>
  );
}

export default App;