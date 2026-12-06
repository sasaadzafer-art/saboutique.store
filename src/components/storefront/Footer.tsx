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
  MapPin,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';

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
            <Link href="/" className="inline-block">
              <span className="text-2xl font-serif font-bold tracking-[0.25em] text-white">
                {settings.site_name || 'SA BOUTIQUE'}
              </span>
              <span className="block text-[10px] tracking-[0.4em] uppercase text-gold font-medium">
                {settings.site_tagline || 'HAUTE COUTURE & LUXURY'}
              </span>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              SA BOUTIQUE is Pakistan&apos;s premier multi-category luxury atelier, showcasing bespoke
              tailoring, pure silks, rare Cambodian oud, fine Swiss timepieces, and botanical skincare.
            </p>

            <div className="pt-2 text-xs text-zinc-300 space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{settings.contact_phone || '+92 (21) 3587-9100'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{settings.contact_email || 'concierge@clrina.com'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Flagship: Clifton, Karachi | Gulberg, Lahore | Beverly, Islamabad</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href={settings.social_instagram || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-gold text-zinc-300 hover:text-black flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.social_facebook || 'https://facebook.com'}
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
                  My Profile & Orders
                </Link>
              </li>
              <li>
                <Link href="/stores" className="hover:text-white transition">
                  Physical Store Locator
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Shopping Bag & Checkout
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
          <p>© {new Date().getFullYear()} SA BOUTIQUE. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <span>Karachi • Lahore • Islamabad</span>
            <span>Made with precision</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
