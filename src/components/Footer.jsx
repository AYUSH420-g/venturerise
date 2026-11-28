import React, { useState } from 'react';
import { MessageCircle, Instagram, Facebook, Linkedin, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../data/websiteData';

export default function Footer({ setCurrentRoute, onShowToast }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onShowToast?.({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setEmail('');
      onShowToast?.({ type: 'success', message: 'Thank you for connecting with venturerise!' });
    }, 600);
  };

  return (
    <footer className="bg-[#0a0b0e] text-[#a1a1aa] pt-20 pb-12 border-t border-[#1e2029]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-column footer layout exact like CodeGhost */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#1e2029]">
          
          {/* Column 1: Brand Info & Location */}
          <div className="lg:col-span-4 space-y-5">
            <button 
              onClick={() => nav('/')}
              className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-white text-[#0a0b0e] flex items-center justify-center font-bold">
                <svg className="w-5 h-5 text-[#0a0b0e]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C7.58 2 4 5.58 4 10v9.5c0 .64.77.97 1.22.53L7 18.2l2.28 1.83c.42.34 1.02.34 1.44 0L12 19l1.28 1.03c.42.34 1.02.34 1.44 0L17 18.2l1.78 1.83c.45.44 1.22.11 1.22-.53V10c0-4.42-3.58-8-8-8zm-2.5 9c-.83 0-1.5-.67-1.5-1.5S8.67 8 9.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 8 14.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                </svg>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                {siteConfig.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#84f100] inline-block mb-1"></span>
            </button>

            <div className="space-y-1.5 text-sm text-[#888c99]">
              <p className="font-medium text-white">{siteConfig.name}</p>
              <p>{siteConfig.address}</p>
              <p>{siteConfig.location}</p>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Let's Talk</p>
              <p>
                <a 
                  href={`tel:${siteConfig.phoneRaw}`} 
                  className="text-white hover:text-[#84f100] font-semibold text-base transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a 
                  href={`mailto:${siteConfig.email}`} 
                  className="text-[#a1a1aa] hover:text-white transition-colors text-sm"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-3">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#161820] hover:bg-[#185bff] text-white flex items-center justify-center transition border border-[#222530]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#161820] hover:bg-[#185bff] text-white flex items-center justify-center transition border border-[#222530]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#161820] hover:bg-[#185bff] text-white flex items-center justify-center transition border border-[#222530]"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#161820] hover:bg-[#185bff] text-white flex items-center justify-center transition border border-[#222530]"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Only 2 Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">Services</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button 
                  onClick={() => nav('/services')} 
                  className="text-[#a1a1aa] hover:text-[#84f100] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#185bff]"></span>
                  Digital Marketing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => nav('/services')} 
                  className="text-[#a1a1aa] hover:text-[#84f100] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#185bff]"></span>
                  Website Making
                </button>
              </li>
            </ul>

            <div className="pt-6">
              <button
                onClick={() => nav('/services')}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#84f100] uppercase tracking-wider hover:underline cursor-pointer"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Column 3: Navigate */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">Navigate</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => nav('/')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => nav('/services')} className="hover:text-white transition-colors cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => nav('/how-it-works')} className="hover:text-white transition-colors cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => nav('/about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => nav('/contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => nav('/privacy-policy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => nav('/terms-and-conditions')} className="hover:text-white transition-colors cursor-pointer">
                  Terms of Use
                </button>
              </li>
              <li>
                <button onClick={() => nav('/refund-policy')} className="hover:text-white transition-colors cursor-pointer">
                  Refund Policy
                </button>
              </li>
            </ul>

            {/* Quick Consultation CTA */}
            <div className="pt-4">
              <button
                onClick={() => nav('/contact')}
                className="w-full py-3 px-5 rounded-full bg-[#185bff] hover:bg-[#0047eb] text-white font-semibold text-sm transition-all duration-300 shadow-btn hover:shadow-btn-hover cursor-pointer text-center flex items-center justify-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar with playful CodeGhost microcopy */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#71717a]">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.</p>
          <p className="text-center md:text-right max-w-xl text-[11px] leading-relaxed text-[#52525b]">
            If you’re reading this tiny text, you probably know how much the little details matter. We do too! That’s why at {siteConfig.name}, we focus on every detail to deliver perfection—because even the smallest detail makes a big impact!
          </p>
        </div>

      </div>
    </footer>
  );
}
