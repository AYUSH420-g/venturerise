import React, { useState } from 'react';
import { ShieldCheck, FileText, RefreshCw, ChevronDown, Plus, Minus } from 'lucide-react';
import { faqList, siteConfig } from '../data/websiteData';

export default function LegalPage({ type = 'privacy', setCurrentRoute }) {
  const [openFaq, setOpenFaq] = useState(0);

  const nav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (type === 'faq') {
    return (
      <div className="min-h-screen bg-white text-[#111216] py-20 selection:bg-[#115cfa] selection:text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#115cfa]">HELP & GUIDANCE</span>
            <h1 className="text-3xl sm:text-5xl font-black text-[#111216]">Frequently Asked Questions</h1>
            <p className="text-base text-[#606470]">Find clear answers about our digital marketing, website development, and working process.</p>
          </div>

          <div className="space-y-4">
            {faqList.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const question = faq.question || faq.q;
              const answer = faq.answer || faq.a;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200 overflow-hidden bg-white"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-lg text-[#111216] hover:text-[#115cfa] transition-colors cursor-pointer"
                  >
                    <span>{question}</span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4 text-[#115cfa]" /> : <Plus className="w-4 h-4 text-gray-600" />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[#606470] leading-relaxed border-t border-gray-100 pt-4 text-base">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const getContent = () => {
    switch (type) {
      case 'terms':
        return {
          title: 'Terms & Conditions',
          subtitle: 'Last updated: 2025',
          icon: <FileText className="w-8 h-8 text-[#115cfa]" />,
          sections: [
            {
              h: '1. Service Engagement',
              p: `${siteConfig.name} provides digital marketing and website making services. All scopes, deliverables, timelines, and payment terms are mutually agreed upon prior to project kickoff.`
            },
            {
              h: '2. Intellectual Property',
              p: 'Upon full completion and clearance of agreed payments, all custom design assets and website code produced specifically for your project become your intellectual property.'
            },
            {
              h: '3. Client Responsibilities',
              p: 'Clients are responsible for providing necessary brand assets, access keys, and feedback in a timely manner to maintain the agreed project schedule.'
            },
            {
              h: '4. Limitation of Liability',
              p: `${siteConfig.name} strives for perfection and maximum ROI. However, we are not liable for external third-party ad network algorithm shifts (e.g. Meta or Google policy updates) outside reasonable professional control.`
            }
          ]
        };
      case 'refund':
        return {
          title: 'Refund & Cancellation Policy',
          subtitle: 'Last updated: 2025',
          icon: <RefreshCw className="w-8 h-8 text-[#115cfa]" />,
          sections: [
            {
              h: '1. Milestone-Based Clarity',
              p: 'We work on transparent milestone approvals. Payments made for completed and approved project phases or active monthly marketing campaigns are non-refundable once work has been delivered.'
            },
            {
              h: '2. Project Cancellation Prior to Kickoff',
              p: 'If you wish to cancel an engagement before any strategic design or development work has commenced, a refund minus administrative processing fees can be issued upon written notice within 48 hours.'
            },
            {
              h: '3. Scope Adjustments',
              p: 'If project requirements shift, remaining balances can be flexibly reallocated to alternative deliverables or upcoming milestones.'
            }
          ]
        };
      case 'privacy':
      default:
        return {
          title: 'Privacy Policy',
          subtitle: 'Last updated: 2025',
          icon: <ShieldCheck className="w-8 h-8 text-[#115cfa]" />,
          sections: [
            {
              h: '1. Information We Collect',
              p: `When you submit an enquiry on ${siteConfig.name}, we collect your name, email address, phone number, and project details solely to communicate with you regarding your service requirements.`
            },
            {
              h: '2. Use of Information',
              p: 'We use your details to respond to project enquiries, provide quotes, send project status updates, and improve our website experience. We do not sell or share your information with unrelated third parties.'
            },
            {
              h: '3. Data Security',
              p: 'We implement industry-standard security protocols to protect your personal information against unauthorized access, disclosure, or misuse.'
            },
            {
              h: '4. Contact for Privacy Inquiries',
              p: `For any questions about your data, contact us at ${siteConfig.email} or call ${siteConfig.phone}.`
            }
          ]
        };
    }
  };

  const content = getContent();

  return (
    <div className="min-h-screen bg-white text-[#111216] py-20 selection:bg-[#115cfa] selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gray-50 border border-gray-200 mb-12">
          <div className="w-14 h-14 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mb-6 shadow-xs">
            {content.icon}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#111216] tracking-tight">{content.title}</h1>
          <p className="text-sm font-semibold text-[#115cfa] mt-2">{content.subtitle}</p>
        </div>

        {/* Content Blocks */}
        <div className="space-y-8">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white border border-gray-200/80 shadow-xs space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111216]">{sec.h}</h2>
              <p className="text-base text-[#606470] leading-relaxed">{sec.p}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => nav('/contact')}
            className="px-8 py-3.5 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-sm shadow-btn transition cursor-pointer"
          >
            Have a Question? Contact Us
          </button>
        </div>

      </div>
    </div>
  );
}
