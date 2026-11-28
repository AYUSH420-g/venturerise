import React from 'react';
import { 
  ArrowRight, ArrowUpRight, Check, Target, 
  Code, ShieldCheck, Zap, Sparkles, MessageSquare,
  BarChart3, Globe, Search, Smartphone, Layers
} from 'lucide-react';
import { coreServices, siteConfig } from '../data/websiteData';

export default function ServicesPage({ setCurrentRoute }) {
  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marketingDeliverables = [
    { title: "Meta & Instagram Ads", desc: "High-converting visual creatives, lookalike audiences, and granular retargeting." },
    { title: "Google Search & Intent Ads", desc: "Capturing high-intent customer search queries right when they are looking to buy." },
    { title: "Conversion Rate Optimization (CRO)", desc: "Fine-tuning landing pages, copy, and forms to maximize lead volume per rupee spent." },
    { title: "Search Engine Optimization (SEO)", desc: "Technical on-page SEO, keyword targeting, and local Google Business profile ranking." },
    { title: "Transparent ROI Reporting", desc: "Weekly analytics dashboard showing clicks, CPA (cost per acquisition), and actual enquiries." }
  ];

  const websiteDeliverables = [
    { title: "Bespoke Modern UI/UX", desc: "Custom designed in Figma and tailored to match your brand identity with zero generic templates." },
    { title: "Lightning-Fast Performance", desc: "Optimized for Google Core Web Vitals with sub-second page loads to minimize bounce rates." },
    { title: "Mobile-First Responsiveness", desc: "Flawless user experience across iPhones, Androids, tablets, laptops, and ultra-wide screens." },
    { title: "Direct Lead & WhatsApp Integration", desc: "Instant form notifications, automated email alerts, and one-click WhatsApp chat triggers." },
    { title: "Secure & Scalable Tech Stack", desc: "Built with React, Next.js, WordPress, or Shopify, backed by clean code and SSL security." }
  ];

  return (
    <div className="min-h-screen bg-white text-[#111216] selection:bg-[#115cfa] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-white bg-grid-pattern border-b border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Lime Green Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#b1f520] text-black font-extrabold text-xs tracking-wider uppercase shadow-xs mb-6">
            <span>OUR TWO CORE SERVICES</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#111216] tracking-tight leading-[1.1]">
            We Do Two Things. <br />
            <span className="text-[#115cfa]">And We Do Them Exceptionally.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#606470] max-w-2xl mx-auto leading-relaxed">
            By focusing strictly on digital marketing and website making, we provide unparalleled attention to craft, strategy, and business growth.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => nav('/contact')}
              className="px-9 py-4 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-base shadow-btn transition-all duration-200 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
            <a
              href="#service-1"
              className="px-8 py-4 rounded-full bg-gray-100 hover:bg-gray-200 text-[#111216] font-bold text-base transition-all duration-200"
            >
              Explore Breakdown
            </a>
          </div>

        </div>
      </section>

      {/* 2. DEEP DIVE: SERVICE 01 - DIGITAL MARKETING */}
      <section id="service-1" className="py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-5xl sm:text-6xl font-black text-[#115cfa]">
                  01.
                </span>
                <span className="px-3.5 py-1 rounded-full bg-blue-50 text-[#115cfa] font-extrabold text-xs uppercase tracking-wider">
                  GROWTH & ACQUISITION
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
                Digital Marketing
              </h2>

              <p className="text-lg text-[#606470] leading-relaxed">
                Reach targeted buyers right when they are searching or browsing. We craft data-driven Meta and Google ad campaigns paired with conversion funnels that transform impressions into loyal paying customers.
              </p>

              {/* Deliverable Cards */}
              <div className="space-y-4 pt-4">
                {marketingDeliverables.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#115cfa]/10 text-[#115cfa] flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-4 h-4 text-[#115cfa]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111216] text-base">{item.title}</h4>
                      <p className="text-sm text-[#606470] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <button
                  onClick={() => nav('/contact')}
                  className="px-8 py-4 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-sm shadow-btn transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Launch Digital Marketing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl p-8 sm:p-10 bg-[#101213] text-white relative shadow-2xl overflow-hidden border border-[#24272b]">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500"></span>
                      <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                      <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    </div>
                    <span className="text-xs font-mono text-[#b1f520]">ROI_OPTIMIZER.LIVE</span>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Campaign Impact</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-[#16181b] border border-white/10">
                        <p className="text-3xl font-black text-[#b1f520]">4.2x</p>
                        <p className="text-xs text-gray-400 mt-1">Average ROAS Achieved</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#16181b] border border-white/10">
                        <p className="text-3xl font-black text-white">-38%</p>
                        <p className="text-xs text-gray-400 mt-1">Lower Cost Per Lead</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs text-gray-300">
                      <span>Meta Ads Setup & Daily Optimization</span>
                      <span className="text-[#b1f520]">Active</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-300">
                      <span>Google Search & Call Extensions</span>
                      <span className="text-[#b1f520]">Active</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-300">
                      <span>Conversion Landing Page Funnel</span>
                      <span className="text-[#b1f520]">Optimized</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. DEEP DIVE: SERVICE 02 - WEBSITE MAKING */}
      <section id="service-2" className="py-24 bg-gray-50/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Visual Card */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl p-8 sm:p-10 bg-white border border-gray-200 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#115cfa]">
                      <Code className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111216]">Custom Web Architecture</h4>
                      <p className="text-xs text-[#606470]">Engineered for speed & beauty</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">
                    100 / 100 Speed
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-2xl font-black text-[#115cfa]">&lt; 0.8s</p>
                    <p className="text-xs text-[#606470] mt-1">Page Load Time</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-2xl font-black text-[#111216]">100%</p>
                    <p className="text-xs text-[#606470] mt-1">Mobile Responsive</p>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-[#333]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#115cfa]" />
                    <span>Clean modern UI/UX matching your industry standards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#115cfa]" />
                    <span>Seamless lead capture & WhatsApp click-to-chat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#115cfa]" />
                    <span>Full SEO metadata & structured data schemas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-5xl sm:text-6xl font-black text-[#115cfa]">
                  02.
                </span>
                <span className="px-3.5 py-1 rounded-full bg-blue-50 text-[#115cfa] font-extrabold text-xs uppercase tracking-wider">
                  DESIGN & DEVELOPMENT
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
                Website Making
              </h2>

              <p className="text-lg text-[#606470] leading-relaxed">
                Your website is your most valuable digital asset. We craft bespoke, responsive, and blazing-fast websites that captivate your visitors, elevate your brand authority, and turn traffic into revenue.
              </p>

              {/* Deliverable Cards */}
              <div className="space-y-4 pt-4">
                {websiteDeliverables.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white border border-gray-200/80 flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#115cfa]/10 text-[#115cfa] flex items-center justify-center shrink-0 mt-0.5">
                      <Code className="w-4 h-4 text-[#115cfa]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111216] text-base">{item.title}</h4>
                      <p className="text-sm text-[#606470] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <button
                  onClick={() => nav('/contact')}
                  className="px-8 py-4 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-sm shadow-btn transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Start Website Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. PRE-FOOTER FULL-BLEED CTA BANNER EXACT LIKE CODEGHOST */}
      <section className="py-24 bg-[#115cfa] text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-200">
            HAVE A PROJECT IN MIND?
          </p>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Let’s Build Something Extraordinary
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Get in touch today for a free discovery call and quote tailored to your business goals.
          </p>
          <div className="pt-4">
            <button
              onClick={() => nav('/contact')}
              className="px-10 py-4 rounded-full bg-[#b1f520] hover:bg-[#a4e813] text-[#101213] font-bold text-base shadow-btn-lime transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-5 h-5 text-[#101213]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
