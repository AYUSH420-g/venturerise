import React, { useState } from 'react';
import { 
  ArrowUpRight, Users, Compass, FileCheck, 
  Laptop, CheckCircle, Rocket, Headphones, Plus, Minus
} from 'lucide-react';
import { processSteps, faqList, siteConfig } from '../data/websiteData';

export default function HowItWorksPage({ setCurrentRoute }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const getProcessIcon = (iconName) => {
    switch (iconName) {
      case 'Users': return <Users className="w-6 h-6 text-[#115cfa]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#115cfa]" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-[#115cfa]" />;
      case 'Laptop': return <Laptop className="w-6 h-6 text-[#115cfa]" />;
      case 'CheckCircle': return <CheckCircle className="w-6 h-6 text-[#115cfa]" />;
      case 'Rocket': return <Rocket className="w-6 h-6 text-[#115cfa]" />;
      case 'Headphones':
      default: return <Headphones className="w-6 h-6 text-[#115cfa]" />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111216] selection:bg-[#115cfa] selection:text-white">
      
      {/* 1. HERO */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-white bg-grid-pattern border-b border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#b1f520] text-black font-extrabold text-xs tracking-wider uppercase shadow-xs mb-6">
            <span>OUR 7-STEP JOURNEY</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#111216] tracking-tight leading-[1.1]">
            Our Proven Process. <br />
            <span className="text-[#115cfa]">Transparent from Day One.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#606470] max-w-2xl mx-auto leading-relaxed">
            No confusion, no hidden delays. Here is how we turn your vision into high-performing websites and digital marketing campaigns.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => nav('/contact')}
              className="px-9 py-4 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-base shadow-btn transition-all duration-200 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 2. 7 PROCESS STEPS */}
      <section className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {processSteps.map((step, idx) => (
            <div 
              key={idx}
              className="group p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 hover:border-[#115cfa] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-6">
                <span className="text-4xl sm:text-5xl font-black text-[#115cfa]">
                  {step.step}.
                </span>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#111216] group-hover:text-[#115cfa] transition-colors">
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </h3>
                  <p className="text-[#606470] text-base leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-[#115cfa] text-[#115cfa] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-xs">
                {getProcessIcon(step.icon)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FAQ ACCORDION */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#115cfa]">
              FREQUENT QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">
              Everything You Need to Know
            </h2>
          </div>

          <div className="space-y-4">
            {faqList.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="rounded-2xl bg-white border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-lg text-[#111216] hover:text-[#115cfa] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4 text-[#115cfa]" /> : <Plus className="w-4 h-4 text-gray-600" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-[#606470] leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PRE-FOOTER CTA */}
      <section className="py-24 bg-[#115cfa] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Ready to Begin Step 01?
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Book a call with {siteConfig.name} and let’s discuss your digital marketing and website goals.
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
