import React from 'react';
import { ArrowUpRight, Check, Target, Code, ShieldCheck, Heart, Sparkles, Users } from 'lucide-react';
import { siteConfig, founderMission, statsData } from '../data/websiteData';

export default function AboutPage({ setCurrentRoute }) {
  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leaders = [
    {
      name: "Krunal Soni",
      role: "Co-Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      bio: "Leading business strategy, client partnerships, and performance digital marketing."
    },
    {
      name: "Ayush Soni",
      role: "Co-Founder & CEO",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      bio: "Leading creative web development, UX architecture, and modern technical execution."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#111216] selection:bg-[#115cfa] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-white bg-grid-pattern border-b border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#b1f520] text-black font-extrabold text-xs tracking-wider uppercase shadow-xs mb-6">
            <span>ABOUT VENTURERISE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#111216] tracking-tight leading-[1.1]">
            We Are Creatives <br />
            <span className="text-[#115cfa]">Behind The Code & Growth.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#606470] max-w-2xl mx-auto leading-relaxed">
            Based in Ahmedabad, Gujarat, {siteConfig.name} is led by Krunal Soni and Ayush Soni to help ambitious businesses thrive with high-converting digital marketing and bespoke, ultra-fast websites.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => nav('/contact')}
              className="px-9 py-4 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-base shadow-btn transition-all duration-200 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Work With Us</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => nav('/services')}
              className="px-8 py-4 rounded-full bg-gray-100 hover:bg-gray-200 text-[#111216] font-bold text-base transition-all duration-200 cursor-pointer"
            >
              Our 2 Services
            </button>
          </div>

        </div>
      </section>

      {/* 2. LEADERSHIP TEAM: KRUNAL SONI & AYUSH SONI */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#115cfa]">
            LEADERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#111216]">
            Meet the Co-Founders & CEOs
          </h2>
          <p className="text-[#606470] text-base">
            Direct leadership and hands-on execution for every client project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leaders.map((leader, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-white border border-gray-200 hover:border-[#115cfa] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md shrink-0 border border-gray-200">
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-50 text-[#115cfa]">
                  {leader.role}
                </span>
                <h3 className="text-2xl font-black text-[#111216]">{leader.name}</h3>
                <p className="text-sm text-[#606470] leading-relaxed">{leader.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FOUNDER MISSION BANNER */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl sm:rounded-4xl bg-[#115cfa] text-white p-8 sm:p-14 text-center shadow-2xl space-y-6">
          <p className="text-2xl sm:text-3xl font-bold leading-relaxed">
            "{founderMission.quote}"
          </p>
          <div className="pt-4">
            <p className="text-lg font-bold text-white">{founderMission.author}</p>
            <p className="text-sm text-blue-200">{founderMission.role} · {siteConfig.name}</p>
          </div>
        </div>
      </section>

      {/* 4. OUR PHILOSOPHY (DARK THEME SECTION) */}
      <section className="py-24 bg-[#101213] text-white bg-grid-pattern-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#b1f520]">
                OUR PHILOSOPHY
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                Simplicity, Speed & Transparent Partnership.
              </h2>
              <p className="text-[#a1a1aa] leading-relaxed text-base">
                We believe digital agencies have made online growth unnecessarily complex. We strip away the vanity jargon and focus relentlessly on what actually moves your needle: high-converting design, seamless code, and profitable customer acquisition.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-7 rounded-3xl bg-[#16181b] border border-[#24272b] space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#115cfa] flex items-center justify-center font-bold">
                  01
                </div>
                <h3 className="text-xl font-bold text-white">No Generic Templates</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  Every website and campaign strategy is tailor-crafted from scratch for your specific business goals.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-[#16181b] border border-[#24272b] space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#115cfa] flex items-center justify-center font-bold">
                  02
                </div>
                <h3 className="text-xl font-bold text-white">Outcome-First Focus</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  We don't measure success by clicks alone; we measure it by actual enquiries, qualified leads, and revenue.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-[#16181b] border border-[#24272b] space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#115cfa] flex items-center justify-center font-bold">
                  03
                </div>
                <h3 className="text-xl font-bold text-white">Direct Communication</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  You work directly with specialists who execute your project, not account managers who pass messages.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-[#16181b] border border-[#24272b] space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#115cfa] flex items-center justify-center font-bold">
                  04
                </div>
                <h3 className="text-xl font-bold text-white">Long-Term Scalability</h3>
                <p className="text-sm text-[#a1a1aa] leading-relaxed">
                  Our websites and marketing architectures are built on modern stacks that effortlessly adapt as your business expands.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. PRE-FOOTER CTA */}
      <section className="py-24 bg-[#115cfa] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Ready to Take Your Brand Further?
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Schedule a conversation with Krunal Soni & Ayush Soni today. Let’s talk about your next big milestone.
          </p>
          <div className="pt-4">
            <button
              onClick={() => nav('/contact')}
              className="px-10 py-4 rounded-full bg-[#b1f520] hover:bg-[#a4e813] text-[#101213] font-bold text-base shadow-btn-lime transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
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
