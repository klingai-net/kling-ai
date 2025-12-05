import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import CookieBanner from './components/CookieBanner';
import Home from './pages/Home';
import Features from './pages/Features';
import HowItWorks from './pages/HowItWorks';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentPage === 'home') {
      document.title = 'Kling-AI.net - AI-Powered Video Creation';
    } else {
      const pageTitles: { [key: string]: string } = {
        features: 'Features - Kling-AI.net',
        'how-it-works': 'How It Works - Kling-AI.net',
        pricing: 'Pricing - Kling-AI.net',
        about: 'About Us - Kling-AI.net',
        contact: 'Contact - Kling-AI.net',
        privacy: 'Privacy Policy - Kling-AI.net',
        terms: 'Terms & Conditions - Kling-AI.net',
      };
      document.title = pageTitles[currentPage] || 'Kling-AI.net';
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'features':
        return <Features onNavigate={handleNavigate} />;
      case 'how-it-works':
        return <HowItWorks onNavigate={handleNavigate} />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      case 'privacy':
        return <Privacy onNavigate={handleNavigate} />;
      case 'terms':
        return <Terms onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="relative">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
      <ChatBot />
      <CookieBanner />
    </div>
  );
}

export default App;
