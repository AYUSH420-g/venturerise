import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, ArrowUpRight, Check, ChevronDown, 
  Target, Code, Star, Plus, Minus,
  Sparkles, DollarSign, Calendar, Maximize2, ShieldCheck,
  Users, Compass, FileCheck, Laptop, CheckCircle, Rocket, Headphones,
  Store, Gem, Scale, Stethoscope, Cake
} from 'lucide-react';
import { 
  siteConfig, heroContent, founderMission, 
  coreServices, techStackLogos, statsData, 
  processSteps, whyChooseUsDark, ourClients, 
  clientReviews, faqList 
} from '../data/websiteData';

export default function HomePage({ setCurrentRoute }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [currentRotatorIndex, setCurrentRotatorIndex] = useState(0);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Rotating hero title text like CodeGhost
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRotatorIndex((prev) => (prev + 1) % heroContent.headlineRotator.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const getProcessIcon = (iconName) => {
    switch (iconName) {
      case 'Users': return <Users className="w-6 h-6 text-[#185bff]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#185bff]" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-[#185bff]" />;
      case 'Laptop': return <Laptop className="w-6 h-6 text-[#185bff]" />;
      case 'CheckCircle': return <CheckCircle className="w-6 h-6 text-[#185bff]" />;
      case 'Rocket': return <Rocket className="w-6 h-6 text-[#185bff]" />;
      case 'Headphones':
      default: return <Headphones className="w-6 h-6 text-[#185bff]" />;
    }
  };

  const getWhyUsIcon = (iconName) => {
    switch (iconName) {
      case 'DollarSign': return <DollarSign className="w-7 h-7 text-[#84f100]" />;
      case 'Calendar': return <Calendar className="w-7 h-7 text-[#84f100]" />;
      case 'Maximize2': return <Maximize2 className="w-7 h-7 text-[#84f100]" />;
      case 'ShieldCheck':
      default: return <ShieldCheck className="w-7 h-7 text-[#84f100]" />;
    }
  };

  const getClientIcon = (id) => {
    switch (id) {
      case 'chocoriches': return <Cake className="w-4 h-4 text-[#185bff]" />;
      case 'jn-sons':
      case 'iraaitaa': return <Gem className="w-4 h-4 text-[#185bff]" />;
      case 'anonymous-law-firm': return <Scale className="w-4 h-4 text-[#185bff]" />;
      case 'doctor-service':
      default: return <Stethoscope className="w-4 h-4 text-[#185bff]" />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111216] overflow-x-hidden selection:bg-[#185bff] selection:text-white">
      
      {/* 1. HERO SECTION - EXACT CODEGHOST STYLE */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 bg-white bg-grid-pattern overflow-hidden border-b border-gray-100">
        
        {/* Soft radial glow in center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Lime Green Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#84f100] text-black font-extrabold text-xs tracking-wider uppercase shadow-xs mb-8">
            <span>{heroContent.badge}</span>
          </div>

          {/* Huge Main Headline with Developer Memoji / Emoji */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#111216] tracking-tight leading-[1.08] max-w-5xl mx-auto">
            {heroContent.headlinePrefix}{' '}
            <span className="inline-block transform hover:scale-110 transition-transform cursor-pointer">
              {heroContent.headlineEmoji}
            </span>
            <br />
            <span className="relative inline-block text-[#111216]">
              {heroContent.headlineRotator[currentRotatorIndex]}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 text-lg sm:text-xl text-[#606470] max-w-2xl mx-auto leading-relaxed font-normal">
            {heroContent.description}
          </p>

          {/* Primary CTA - Royal Blue Pill Button */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => nav('/contact')}
              className="px-10 py-4 rounded-full bg-[#185bff] hover:bg-[#0047eb] text-white font-bold text-base shadow-btn hover:shadow-btn-hover transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center gap-2"
            >
              <span>{heroContent.primaryCta}</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => nav('/services')}
              className="px-8 py-4 rounded-full bg-gray-100 hover:bg-gray-200 text-[#111216] font-bold text-base transition-all duration-200 cursor-pointer"
            >
              <span>{heroContent.secondaryCta}</span>
            </button>
          </div>

          {/* Scroll Down Chevron */}
          <div className="mt-16 sm:mt-20 flex justify-center">
            <a 
              href="#tech-stack" 
              className="p-2 text-gray-400 hover:text-[#185bff] transition-colors animate-bounce-subtle"
              aria-label="Scroll down"
            >
              <ChevronDown className="w-6 h-6" />
            </a>
          </div>

        </div>
      </section>

      {/* 2. OUR TECH STACK MARQUEE TICKER */}
      <section id="tech-stack" className="py-12 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
          <p className="text-xs font-bold text-[#888c99] uppercase tracking-widest">
            Platforms & Technologies We Master
          </p>
        </div>

        {/* Endless Marquee Loop */}
        <div className="relative w-full overflow-hidden flex items-center py-2">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div className="animate-marquee flex items-center gap-12 sm:gap-16">
            {[...techStackLogos, ...techStackLogos].map((tech, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-gray-50 border border-gray-200/80 text-gray-700 font-semibold text-sm hover:border-[#185bff] hover:text-[#185bff] transition-all whitespace-nowrap shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#185bff]"></span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VIBRANT ROYAL BLUE MISSION STATEMENT CARD - CO-FOUNDERS & CEOS */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl sm:rounded-4xl bg-[#185bff] text-white p-8 sm:p-14 lg:p-18 text-center relative shadow-2xl overflow-hidden">
          
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-800/40 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-relaxed sm:leading-snug tracking-tight">
              "{founderMission.quote}"
            </p>

            {/* Co-Founders & CEOs Attribution */}
            <div className="pt-4 flex flex-col items-center justify-center gap-3">
              <div className="flex items-center justify-center -space-x-3">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-white/30 bg-white/10 flex items-center justify-center shadow-lg z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" 
                    alt="Krunal Soni"
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-white/30 bg-white/10 flex items-center justify-center shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" 
                    alt="Ayush Soni"
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <div>
                <p className="text-xl font-black text-white tracking-wide">
                  {founderMission.author}
                </p>
                <p className="text-sm text-blue-100 font-semibold tracking-wide mt-0.5">
                  {founderMission.role} · {siteConfig.name}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. OUR SERVICES SECTION - ONLY 2 SERVICES EXACTLY AS REQUESTED */}
      <section id="services" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#185bff] text-xs font-extrabold uppercase tracking-wider">
              <span>OUR CORE EXPERTISE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
              Two Focused Services. <br />
              <span className="text-[#185bff]">Extraordinary Results.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#606470]">
              We specialize exclusively in digital marketing and website making so you get master-level execution without agency fluff.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {coreServices.map((service) => {
              const isMarketing = service.id === 'digital-marketing';
              return (
                <div 
                  key={service.id}
                  className="group relative rounded-3xl bg-white border border-gray-200 hover:border-[#185bff] p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                      <span className="text-4xl sm:text-5xl font-black text-[#185bff] tracking-tight">
                        {service.number}.
                      </span>
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-[#185bff] text-[#185bff] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs">
                        {isMarketing ? <Target className="w-7 h-7" /> : <Code className="w-7 h-7" />}
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111216] mt-6 group-hover:text-[#185bff] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#185bff] mt-1">
                      {service.subtitle}
                    </p>
                    <p className="text-[#606470] mt-4 leading-relaxed text-base">
                      {service.description}
                    </p>

                    <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                        What You Get:
                      </p>
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3 text-sm text-[#333]">
                          <div className="w-5 h-5 rounded-full bg-[#84f100]/30 text-[#111216] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-[#111216] stroke-[3]" />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 pt-6">
                    <button
                      onClick={() => nav('/contact')}
                      className="w-full py-4 px-6 rounded-full bg-[#111216] group-hover:bg-[#185bff] text-white font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. STATS (5+ PROJECTS COMPLETED, 99% CLIENT SATISFACTION - INDUSTRY EXPERIENCE REMOVED) */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            {statsData.map((stat, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white border border-gray-200/80 shadow-xs hover:border-[#185bff] transition-all">
                <p className="text-4xl sm:text-6xl font-black text-[#185bff] tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-base font-bold text-[#111216]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR PROVEN PROCESS (CodeGhost's 7 Steps) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-100 text-[#111216] text-xs font-extrabold uppercase tracking-wider">
              <span>HOW WE WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
              Our Proven Process
            </h2>
            <p className="text-base sm:text-lg text-[#606470]">
              From your initial consultation to deployment and ongoing growth, here is how we bring your project to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((stepItem, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-gray-50/70 border border-gray-200 hover:border-[#185bff] hover:bg-white transition-all duration-300 shadow-xs hover:shadow-lg space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-100 text-[#185bff]">
                    STEP {stepItem.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-xs">
                    {getProcessIcon(stepItem.icon)}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#111216]">
                  {stepItem.title}
                </h3>
                <p className="text-sm text-[#606470] leading-relaxed">
                  {stepItem.description}
                </p>
              </div>
            ))}

            <div className="p-8 rounded-3xl bg-[#185bff] text-white flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-white/20 text-white">
                  READY TO START?
                </span>
                <h3 className="text-2xl font-black text-white">
                  Let’s Build Something Unforgettable
                </h3>
                <p className="text-sm text-blue-100 leading-relaxed">
                  Schedule your free discovery consultation with Krunal & Ayush today.
                </p>
              </div>
              <div className="pt-6">
                <button
                  onClick={() => nav('/contact')}
                  className="w-full py-3.5 px-6 rounded-full bg-white text-[#185bff] hover:bg-[#84f100] hover:text-black font-bold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE US (DARK THEME SECTION WITH LIME GREEN OUTLINE ICONS) */}
      <section className="py-24 bg-[#0a0b0e] text-white bg-grid-pattern-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#84f100] text-black text-xs font-extrabold uppercase tracking-wider">
              <span>WHY CHOOSE US</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Engineered for Quality & Scale
            </h2>
            <p className="text-base sm:text-lg text-[#9ca3af]">
              We eliminate guesswork with transparent pricing, guaranteed timelines, and dedicated partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsDark.map((item, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-[#111318] border border-[#222530] hover:border-[#84f100]/60 transition-all duration-300 space-y-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#161820] border border-[#222530] flex items-center justify-center">
                  {getWhyUsIcon(item.icon)}
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9ca3af] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. SCROLLING MARQUEE BANNER */}
      <section className="py-6 bg-[#185bff] text-white overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 text-xl sm:text-2xl font-black uppercase tracking-wider">
              <span>Building the future of your brand, today.</span>
              <span className="w-3 h-3 rounded-full bg-[#84f100]"></span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. OUR CLIENTS & WORK SHOWCASE (FEATURING THE 5 SPECIFIED CLIENTS) */}
      <section id="work" className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#185bff] text-xs font-extrabold uppercase tracking-wider mb-3">
                <span>OUR CLIENTS & PORTFOLIO</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
                Brands That Trust Us
              </h2>
              <p className="text-[#606470] mt-2 text-base sm:text-lg max-w-2xl">
                From gourmet bakeries and luxury jewellery houses to legal practices and healthcare clinics—here are our 5 featured client projects.
              </p>
            </div>
            <div>
              <button
                onClick={() => nav('/contact')}
                className="px-6 py-3 rounded-full border border-gray-300 hover:border-[#111216] font-bold text-sm text-[#111216] transition-colors cursor-pointer"
              >
                Become Our Next Client
              </button>
            </div>
          </div>

          {/* Client Quick Directory Pills */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            {ourClients.map((client) => (
              <div 
                key={client.id}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm font-bold text-[#111216] shadow-2xs"
              >
                {getClientIcon(client.id)}
                <span>{client.name}</span>
                <span className="text-xs font-normal text-gray-500">({client.industry})</span>
              </div>
            ))}
          </div>

          {/* 5 Client Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ourClients.map((client, idx) => (
              <div 
                key={client.id}
                className={`group rounded-3xl overflow-hidden border border-gray-200 bg-white hover:border-[#185bff] transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className={`relative overflow-hidden bg-gray-100 ${idx === 0 ? 'aspect-[21/9]' : 'aspect-video'}`}>
                    <img 
                      src={client.image} 
                      alt={client.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#111216] font-bold text-xs uppercase tracking-wider shadow-sm">
                        {client.industry}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#185bff] text-white font-bold text-xs uppercase tracking-wider shadow-sm">
                        {client.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#185bff] uppercase tracking-wider">
                        Client 0{idx + 1}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-[#185bff] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </div>
                    <h3 className="text-2xl font-black text-[#111216]">
                      {client.name}
                    </h3>
                    <p className="text-sm text-[#606470] leading-relaxed">
                      {client.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-500">
                  <span>{client.tag}</span>
                  <span className="text-[#185bff] group-hover:underline cursor-pointer">View Deliverables →</span>
                </div>
              </div>
            ))}

            {/* Quick 6th card: Work with us */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-[#101213] to-[#1a1d24] text-white flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#84f100] text-black">
                  YOUR TURN
                </span>
                <h3 className="text-2xl font-black text-white">
                  Ready to Grow Your Business?
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Join our happy clients across retail, jewellery, legal, and healthcare. Let’s create something unforgettable together.
                </p>
              </div>
              <div className="pt-6">
                <button
                  onClick={() => nav('/contact')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#185bff] hover:bg-[#0047eb] text-white font-bold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 10. CLIENT TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl sm:rounded-4xl bg-[#185bff] text-white p-8 sm:p-14 lg:p-16 text-center shadow-2xl relative">
            
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-200 mb-6">
              CLIENT TESTIMONIALS
            </p>

            <div className="flex items-center justify-center gap-1.5 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-white text-white" />
              ))}
            </div>

            <p className="text-xl sm:text-2xl md:text-3xl font-bold leading-relaxed text-white max-w-3xl mx-auto">
              "{clientReviews[activeReviewIndex].quote}"
            </p>

            <div className="mt-8 pt-4">
              <p className="text-lg font-extrabold text-white">
                {clientReviews[activeReviewIndex].client}
              </p>
              <p className="text-sm text-blue-200">
                {clientReviews[activeReviewIndex].company}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 mt-8">
              {clientReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReviewIndex(i)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    activeReviewIndex === i ? 'w-8 bg-white' : 'w-2.5 bg-white/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-100 text-[#111216] text-xs font-extrabold uppercase tracking-wider">
              <span>GOT QUESTIONS?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqList.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-2xl border border-gray-200 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-lg sm:text-xl text-[#111216] hover:text-[#185bff] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4 text-[#185bff]" /> : <Plus className="w-4 h-4 text-gray-600" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-base text-[#606470] leading-relaxed border-t border-gray-100 pt-4 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 12. FINAL CALL TO ACTION */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#185bff]">
            START YOUR NEXT CHAPTER
          </p>
          <h2 className="text-4xl sm:text-6xl font-black text-[#111216] tracking-tight">
            Let’s Start a Project Together
          </h2>
          <p className="text-lg text-[#606470] max-w-xl mx-auto">
            Ready to elevate your digital presence with high-converting marketing and custom website development?
          </p>
          <div>
            <button
              onClick={() => nav('/contact')}
              className="px-10 py-4 rounded-full bg-[#185bff] hover:bg-[#0047eb] text-white font-bold text-base shadow-btn hover:shadow-btn-hover transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
