'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND_LOGO,
  WHATSAPP_DISPLAY,
  WHATSAPP_DIGITS,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from '@/lib/constants';

export default function Footer() {
  const [settings, setSettings] = useState<any>({});
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/website')
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings) setSettings(data.settings);
      })
      .catch(() => {});

    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (data?.categories) setCategories(data.categories);
      })
      .catch(() => {});
  }, []);

  const rawWhatsapp =
    settings.whatsapp_number && !String(settings.whatsapp_number).includes('3001234567')
      ? settings.whatsapp_number
      : WHATSAPP_DISPLAY;
  const whatsappDigits = String(rawWhatsapp).replace(/[^0-9]/g, '') || WHATSAPP_DIGITS;
  const contactPhone =
    settings.contact_phone && !String(settings.contact_phone).includes('3587')
      ? settings.contact_phone
      : WHATSAPP_DISPLAY;
  const contactEmail =
    settings.contact_email && !String(settings.contact_email).includes('clrina.com')
      ? settings.contact_email
      : 'info@saboutique.store';
  const instagramUrl =
    settings.social_instagram && !String(settings.social_instagram).includes('clrinaluxe')
      ? settings.social_instagram
      : INSTAGRAM_URL;
  const facebookUrl =
    settings.social_facebook && !String(settings.social_facebook).includes('clrinaluxe')
      ? settings.social_facebook
      : FACEBOOK_URL;

  return (
    <footer className="bg-black text-white border-t border-zinc-800">
      {/* Service Highlights / Value Propositions */}
      <div className="border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  Express Nationwide Delivery
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">Complimentary shipping on orders over Rs. 3,500.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  100% Authentic Guarantee
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">Every piece crafted with certified pure materials.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  Effortless 7-Day Exchange
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">Hassle-free size and product exchanges guaranteed.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                <Headphones className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  Dedicated VIP Concierge
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">Bespoke styling and personalized assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <img
                src={BRAND_LOGO}
                alt="SA Boutique & Cosmetics"
                className="w-14 h-14 rounded-xl object-cover border border-gold/60 shadow-md"
              />
              <div>
                <span className="block text-2xl font-serif font-bold tracking-[0.22em] text-white">
                  {settings.site_name || 'SA BOUTIQUE'}
                </span>
                <span className="block text-[10px] tracking-[0.35em] uppercase text-gold font-medium">
                  BOUTIQUE &amp; COSMETICS
                </span>
              </div>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              SA Boutique &amp; Cosmetics brings you curated Pakistani winter collections, embroidered
              Dhanak &amp; Khaddar 3-piece suits, luxury cosmetics, skincare, and footwear delivered
              across Pakistan.
            </p>

            <div className="pt-2 text-xs text-zinc-300 space-y-2.5">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 hover:text-emerald-400 transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>WhatsApp: {rawWhatsapp}</span>
              </a>
              <a
                href={`tel:${contactPhone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center space-x-2 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{contactPhone}</span>
              </a>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{contactEmail}</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-gold text-zinc-300 hover:text-black flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-gold text-zinc-300 hover:text-black flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="hover:text-white transition">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="text-gold font-medium hover:underline">
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Client Services
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/track-order" className="hover:text-white transition">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition">
                  My Profile &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/category/womens-clothing-unstitched-winter-suits" className="hover:text-white transition">
                  Winter Collection
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Shopping Bag &amp; Checkout
                </Link>
              </li>
              <li>
                <Link href="/category/sale-discounts" className="hover:text-white transition text-rose-400">
                  Sale & Promotional Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment & Security */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Payment & Security
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Enjoy complete peace of mind with our verified <strong>Cash on Delivery (COD)</strong>{' '}
              option. Inspect your parcel at delivery.
            </p>
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl space-y-1">
              <span className="text-[11px] font-bold text-white block">
                💵 Cash on Delivery (COD)
              </span>
              <span className="text-[10px] text-zinc-400 block">
                Available throughout Pakistan with doorstep cash collection.
              </span>
            </div>

            <div className="mt-4">
              <Link
                href="/admin/login"
                className="text-[11px] text-zinc-500 hover:text-gold transition flex items-center space-x-1"
              >
                <span>Staff Portal</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} SA Boutique &amp; Cosmetics. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <span>Nationwide Cash on Delivery</span>
            <span>WhatsApp: {rawWhatsapp}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
