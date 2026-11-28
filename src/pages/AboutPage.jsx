import React from 'react';
import { ArrowUpRight, Check, Target, Code, ShieldCheck, Heart, Sparkles, Users } from 'lucide-react';
import { siteConfig, founderMission, statsData } from '../data/websiteData';

export default function AboutPage({ setCurrentRoute }) {
  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
            {siteConfig.name} helps ambitious businesses thrive with high-converting digital marketing and bespoke, ultra-fast websites.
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

      {/* 2. MISSION BANNER */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl sm:rounded-4xl bg-[#115cfa] text-white p-8 sm:p-14 text-center shadow-2xl space-y-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-200">
            OUR MISSION
          </span>
          <p className="text-2xl sm:text-3xl font-bold leading-relaxed">
            "{founderMission.quote}"
          </p>
          <div className="pt-2">
            <p className="text-sm text-blue-200 font-semibold">{siteConfig.name} · {siteConfig.tagline}</p>
          </div>
        </div>
      </section>

      {/* 3. OUR PHILOSOPHY (DARK THEME SECTION) */}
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

      {/* 4. PRE-FOOTER CTA */}
      <section className="py-24 bg-[#115cfa] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Ready to Take Your Brand Further?
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Schedule a conversation with {siteConfig.name} today. Let’s talk about your next big milestone.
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
