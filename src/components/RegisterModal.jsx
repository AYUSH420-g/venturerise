import React, { useState } from 'react';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/websiteData';

export default function RegisterModal({ isOpen, onClose, onShowToast }) {
  if (!isOpen) return null;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: 'Digital Marketing'
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      onShowToast?.({ type: 'error', message: 'Name and Phone Number are required.' });
      return;
    }

    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.serviceInterest,
          message: `Consultation request for ${form.serviceInterest}`
        })
      });
    } catch (e) {
      // client fallback
    } finally {
      setSubmitting(false);
    }

    const waText = encodeURIComponent(
      `Hello ${siteConfig.name},\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nService: ${form.serviceInterest}`
    );
    window.open(`https://wa.me/918780788923?text=${waText}`, '_blank');

    onShowToast?.({ type: 'success', message: 'Request submitted! Opening WhatsApp...' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-[#101213]/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-[#111216]">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-black hover:bg-gray-100 transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#b1f520] text-black font-extrabold text-[11px] uppercase tracking-wider mb-2">
            <span>GET IN TOUCH</span>
          </div>
          <h3 className="text-2xl font-black text-[#111216]">
            Start Your Project
          </h3>
          <p className="text-sm text-[#606470]">
            Tell us about your brand and let’s discuss the right marketing and web strategy.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Service Needed *
            </label>
            <select
              value={form.serviceInterest}
              onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#115cfa] focus:ring-1 focus:ring-[#115cfa] transition text-sm text-[#111216] bg-white"
            >
              <option value="Digital Marketing">01. Digital Marketing</option>
              <option value="Website Making">02. Website Making</option>
              <option value="Both Marketing & Website">Both Marketing & Website</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 px-6 rounded-full bg-[#115cfa] hover:bg-[#044fed] text-white font-bold text-sm shadow-btn transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{submitting ? 'Submitting...' : 'Send & Chat on WhatsApp'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
