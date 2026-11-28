import React, { useState, useEffect } from 'react';
import { MessageSquare, Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/websiteData';

export default function Navbar({ currentRoute, setCurrentRoute }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path) => {
    setCurrentRoute(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs py-3.5' 
        : 'bg-white/95 backdrop-blur-sm border-b border-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo - CodeGhost style (icon + bold name) */}
          <button 
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
            aria-label="venturerise home"
          >
            {/* Ghost-inspired modern geometric mark */}
            <div className="w-9 h-9 rounded-xl bg-[#111216] group-hover:bg-[#185bff] text-white flex items-center justify-center transition-all duration-300 shadow-xs">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C7.58 2 4 5.58 4 10v9.5c0 .64.77.97 1.22.53L7 18.2l2.28 1.83c.42.34 1.02.34 1.44 0L12 19l1.28 1.03c.42.34 1.02.34 1.44 0L17 18.2l1.78 1.83c.45.44 1.22.11 1.22-.53V10c0-4.42-3.58-8-8-8zm-2.5 9c-.83 0-1.5-.67-1.5-1.5S8.67 8 9.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 8 14.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#111216]">
                {siteConfig.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#84f100] inline-block mb-1"></span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-[#111216] font-bold bg-gray-100' 
                      : 'text-[#555] hover:text-[#111216] hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right CTA Button - "Let's Talk" with chat bubble icon exact like CodeGhost */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('/contact')}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-white hover:border-[#111216] hover:bg-[#111216] text-[#111216] hover:text-white transition-all duration-200 font-semibold text-sm cursor-pointer shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-[#185bff] group-hover:text-[#84f100] transition-colors" />
              <span>Let's Talk</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('/contact')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#185bff] hover:bg-[#0047eb] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Talk</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-gray-100 bg-white rounded-2xl p-4 shadow-xl space-y-2 animate-fadeIn">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.path)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition cursor-pointer ${
                    isActive 
                      ? 'bg-gray-100 text-[#185bff]' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('/contact')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#185bff] text-white font-bold text-sm shadow-btn cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Let's Talk</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
