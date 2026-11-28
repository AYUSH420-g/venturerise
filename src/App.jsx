import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RegisterModal from './components/RegisterModal';
import Toast from './components/Toast';
import { MessageSquare, ChevronUp } from 'lucide-react';
import { siteConfig } from './data/websiteData';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.pathname || '/');
  const [registerOpen, setRegisterOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync route with browser history & manage page title/meta
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track scroll position for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let title = `${siteConfig.name} - Creatives Behind The Web`;
    let metaDesc = 'venturerise crafts high-converting digital marketing and modern, fast websites—built around your business goals.';

    switch (currentRoute) {
      case '/about':
        title = `About Us | ${siteConfig.name}`;
        break;
      case '/services':
        title = `Our Services | ${siteConfig.name}`;
        break;
      case '/how-it-works':
        title = `How We Work | ${siteConfig.name}`;
        break;
      case '/contact':
        title = `Contact Us | ${siteConfig.name}`;
        break;
      case '/privacy-policy':
        title = `Privacy Policy | ${siteConfig.name}`;
        break;
      case '/terms-and-conditions':
        title = `Terms of Use | ${siteConfig.name}`;
        break;
      case '/refund-policy':
        title = `Refund Policy | ${siteConfig.name}`;
        break;
      default:
        break;
    }

    document.title = title;
    const metaTag = document.querySelector('meta[name="description"]');
    if (metaTag) {
      metaTag.setAttribute('content', metaDesc);
    }
  }, [currentRoute]);

  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (toastData) => {
    setToast(toastData);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFloatingChat = () => {
    const msg = encodeURIComponent(`Hello ${siteConfig.name}, I would like to discuss a project with you!`);
    window.open(`https://wa.me/918780788923?text=${msg}`, '_blank');
  };

  const renderCurrentPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage setCurrentRoute={navigateTo} />;
      case '/services':
      case '/campaigns':
        return <ServicesPage setCurrentRoute={navigateTo} />;
      case '/how-it-works':
        return <HowItWorksPage setCurrentRoute={navigateTo} />;
      case '/contact':
        return <ContactPage onShowToast={showToast} />;
      case '/privacy-policy':
        return <LegalPage type="privacy" setCurrentRoute={navigateTo} />;
      case '/terms-and-conditions':
        return <LegalPage type="terms" setCurrentRoute={navigateTo} />;
      case '/refund-policy':
        return <LegalPage type="refund" setCurrentRoute={navigateTo} />;
      case '/faq':
        return <LegalPage type="faq" setCurrentRoute={navigateTo} />;
      case '/':
      default:
        return <HomePage setCurrentRoute={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111216] flex flex-col font-sans selection:bg-[#115cfa] selection:text-white">
      
      {/* Clean Sticky Header exact like CodeGhost */}
      <Navbar
        currentRoute={currentRoute}
        setCurrentRoute={navigateTo}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* 4-Column Dark Footer exact like CodeGhost */}
      <Footer
        setCurrentRoute={navigateTo}
        onShowToast={showToast}
      />

      {/* FLOATING CONTROLS (BOTTOM-RIGHT) EXACT LIKE CODEGHOST */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Scroll to Top circular button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-[#101213] hover:bg-black text-white flex items-center justify-center shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer border border-white/10"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating "Chat with us" pill button exact like CodeGhost (#1f93ff / #115cfa) */}
        <button
          onClick={handleFloatingChat}
          className="group flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-semibold text-sm shadow-xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Chat with us"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#b1f520]"></div>
          <span className="tracking-wide">Chat with us</span>
        </button>

      </div>

      {/* Register / Consultation Modal */}
      <RegisterModal
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onShowToast={showToast}
      />

      {/* Toast notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
