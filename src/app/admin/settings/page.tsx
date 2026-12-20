'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Save, CheckCircle2, AlertCircle, Shield, Globe, Truck, Phone } from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Settings state
  const [siteName, setSiteName] = useState('SA BOUTIQUE');
  const [siteTagline, setSiteTagline] = useState('BOUTIQUE & COSMETICS');
  const [announcementText, setAnnouncementText] = useState('COMPLIMENTARY EXPRESS NATIONWIDE DELIVERY ON ALL ORDERS OVER RS. 3,500');
  const [contactPhone, setContactPhone] = useState('+92 331 9578048');
  const [contactEmail, setContactEmail] = useState('info@saboutique.store');
  const [whatsappNumber, setWhatsappNumber] = useState('+92 331 9578048');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('3500');
  const [socialInstagram, setSocialInstagram] = useState('https://www.instagram.com/saboutique135/');
  const [socialFacebook, setSocialFacebook] = useState('https://www.facebook.com/profile.php?id=61597661528139');

  // Admin Profile state
  const [adminName, setAdminName] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          const s = data.settings;
          if (s.site_name) setSiteName(s.site_name);
          if (s.site_tagline) setSiteTagline(s.site_tagline);
          if (s.announcement_text) setAnnouncementText(s.announcement_text);
          if (s.contact_phone) setContactPhone(s.contact_phone);
          if (s.contact_email) setContactEmail(s.contact_email);
          if (s.whatsapp_number) setWhatsappNumber(s.whatsapp_number);
          if (s.free_shipping_threshold) setFreeShippingThreshold(s.free_shipping_threshold);
          if (s.social_instagram) setSocialInstagram(s.social_instagram);
          if (s.social_facebook) setSocialFacebook(s.social_facebook);
        }
        if (data.admin) {
          setAdminName(data.admin.name || '');
          setAdminPhone(data.admin.phone || '');
        }
      })
      .catch((err) => console.error('Fetch settings error:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: '', type: '' });

    try {
      const payload: any = {
        settings: {
          site_name: siteName,
          site_tagline: siteTagline,
          announcement_text: announcementText,
          contact_phone: contactPhone,
          contact_email: contactEmail,
          whatsapp_number: whatsappNumber,
          free_shipping_threshold: freeShippingThreshold,
          social_instagram: socialInstagram,
          social_facebook: socialFacebook,
        },
        profile: {
          name: adminName,
          phone: adminPhone,
        },
      };

      if (currentPassword && newPassword) {
        payload.passwordUpdate = {
          currentPassword,
          newPassword,
        };
      }

      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update settings');

      setCurrentPassword('');
      setNewPassword('');
      setMessage({ text: 'Configuration and parameters saved successfully.', type: 'success' });
    } catch (err: any) {
      setMessage({ text: err.message || 'Error updating settings', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Configuration Parameters...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Master Configuration</span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
          Store & Atelier Parameters
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">
          Brand identity, announcement tickers, customer concierge contacts, and security credentials.
        </p>
      </div>

      {message.text && (
        <div
          className={`p-4 rounded-2xl text-xs flex items-center space-x-2 ${
            message.type === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border border-rose-200 text-rose-800'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. Brand Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-100 pb-4 mb-2">
            <Globe className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Brand & Storefront Identity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Brand Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Brand Subtitle / Tagline
              </label>
              <input
                type="text"
                value={siteTagline}
                onChange={(e) => setSiteTagline(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
              Top Bar Announcement Text (Ticker)
            </label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
            />
          </div>
        </div>

        {/* 2. Concierge & Client Communications */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-100 pb-4 mb-2">
            <Phone className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Concierge Contact Channels
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Official Phone
              </label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Official Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                WhatsApp VIP Concierge
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                value={socialInstagram}
                onChange={(e) => setSocialInstagram(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Facebook URL
              </label>
              <input
                type="url"
                value={socialFacebook}
                onChange={(e) => setSocialFacebook(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>
          </div>
        </div>

        {/* 3. Shipping Threshold */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-100 pb-4 mb-2">
            <Truck className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Complimentary Shipping Threshold
            </h2>
          </div>

          <div className="max-w-xs">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
              Free Delivery Spend Target (PKR)
            </label>
            <input
              type="number"
              value={freeShippingThreshold}
              onChange={(e) => setFreeShippingThreshold(e.target.value)}
              className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
            />
            <p className="text-[11px] text-zinc-400 mt-1">
              Orders equal to or above this amount qualify for zero courier fees nationwide.
            </p>
          </div>
        </div>

        {/* 4. Administrator Profile & Password */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-100 pb-4 mb-2">
            <Shield className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Executive Administrator Profile
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Staff Name
              </label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Staff Phone
              </label>
              <input
                type="text"
                value={adminPhone}
                onChange={(e) => setAdminPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-100">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 block mb-3">
              Change Security Password (Optional)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-600 mb-1">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-600 mb-1">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-4 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-2xl shadow-xl transition flex items-center space-x-2 disabled:opacity-50"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4 text-gold" />
                <span>Save All Parameters</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
