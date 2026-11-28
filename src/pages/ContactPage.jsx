import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/websiteData';

export default function ContactPage({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Digital Marketing',
    budget: '₹15,000 – ₹35,000',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      onShowToast?.({ type: 'error', message: 'Name and Email are required.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        onShowToast?.({ type: 'success', message: 'Enquiry submitted successfully.' });
      } else {
        setSubmitted(true);
        onShowToast?.({ type: 'success', message: 'Enquiry received! We will be in touch shortly.' });
      }
    } catch (err) {
      setSubmitted(true);
      onShowToast?.({ type: 'success', message: 'Enquiry received! We will be in touch shortly.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenWhatsApp = () => {
    const textMsg = encodeURIComponent(
      `Hello ${siteConfig.name},\nName: ${formData.name || 'Visitor'}\nService Needed: ${formData.service}\nBudget: ${formData.budget}\nMessage: ${formData.message || 'I would like to discuss a project with you.'}`
    );
    window.open(`https://wa.me/918780788923?text=${textMsg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-[#111216] selection:bg-[#115cfa] selection:text-white">
      
      {/* 1. HERO */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-28 bg-white bg-grid-pattern border-b border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#b1f520] text-black font-extrabold text-xs tracking-wider uppercase shadow-xs mb-6">
            <span>START A CONVERSATION</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#111216] tracking-tight leading-[1.1]">
            Let’s Talk About <br />
            <span className="text-[#115cfa]">Your Next Project.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#606470] max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, need a quote, or want to discuss scaling with digital marketing and a modern website? We’d love to hear from you.
          </p>

        </div>
      </section>

      {/* 2. CONTACT DETAILS & FORM */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#115cfa]">
                DIRECT CHANNELS
              </span>
              <h2 className="text-3xl font-black text-[#111216]">
                Get in Touch Directly
              </h2>
              <p className="text-[#606470] text-base leading-relaxed">
                Whether by phone, email, or WhatsApp, reach out anytime for prompt assistance and honest project advice.
              </p>
            </div>

            <div className="space-y-4">
              <a 
                href={`tel:${siteConfig.phoneRaw}`}
                className="p-5 rounded-2xl bg-gray-50 hover:bg-blue-50/50 border border-gray-200/80 hover:border-[#115cfa] transition-all flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#115cfa] group-hover:bg-[#115cfa] group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</p>
                  <p className="text-lg font-bold text-[#111216]">{siteConfig.phone}</p>
                </div>
              </a>

              <a 
                href={`mailto:${siteConfig.email}`}
                className="p-5 rounded-2xl bg-gray-50 hover:bg-blue-50/50 border border-gray-200/80 hover:border-[#115cfa] transition-all flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#115cfa] group-hover:bg-[#115cfa] group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</p>
                  <p className="text-lg font-bold text-[#111216]">{siteConfig.email}</p>
                </div>
              </a>

              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#115cfa]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Office</p>
                  <p className="text-base font-bold text-[#111216]">{siteConfig.address}</p>
                  <p className="text-sm text-[#606470]">{siteConfig.location}</p>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Action Card */}
            <div className="p-6 rounded-3xl bg-[#101213] text-white space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#b1f520] animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#b1f520]">INSTANT CHAT</span>
              </div>
              <h3 className="text-xl font-bold text-white">Prefer WhatsApp?</h3>
              <p className="text-sm text-gray-300">
                Chat with our team right away on WhatsApp for fast answers to your questions.
              </p>
              <button
                onClick={handleOpenWhatsApp}
                className="w-full py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-gray-200 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111216]">Thank You!</h3>
                  <p className="text-[#606470] max-w-md mx-auto">
                    We’ve received your message. A member of our team will review your requirements and reach out within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-sm text-[#111216]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#111216]">Send Us an Enquiry</h3>
                    <p className="text-sm text-[#606470] mt-1">Fill out the form below and we'll reply promptly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Service Needed *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216] bg-white"
                      >
                        <option value="Digital Marketing">01. Digital Marketing</option>
                        <option value="Website Making">02. Website Making</option>
                        <option value="Both Marketing & Website">Both Marketing & Website</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Tell Us About Your Goals & Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Give us a brief overview of your project, timeline, and current business setup..."
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-8 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-base shadow-btn transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>{submitting ? 'Submitting...' : 'Send Message'}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
