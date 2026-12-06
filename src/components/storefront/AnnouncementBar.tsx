'use client';

import React, { useEffect, useState } from 'react';
import { Phone, MapPin, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AnnouncementBar() {
  const [text, setText] = useState<string>(
    '✨ Complimentary Express Delivery across Pakistan on orders over Rs. 3,500 | Cash on Delivery (COD) Available'
  );

  useEffect(() => {
    fetch('/api/website')
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings?.announcement_bar) {
          setText(data.settings.announcement_bar);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-black text-white text-xs tracking-wider border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-6 text-zinc-400">
          <span className="flex items-center space-x-1 hover:text-white transition">
            <Phone className="w-3.5 h-3.5 text-gold" />
            <a href="tel:+922135879100">+92 (21) 3587-9100</a>
          </span>
          <Link href="/stores" className="flex items-center space-x-1 hover:text-white transition">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>Store Locator</span>
          </Link>
        </div>

        <div className="mx-auto md:mx-0 text-center flex items-center justify-center space-x-2 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse hidden sm:inline" />
          <span className="text-zinc-200">{text}</span>
        </div>

        <div className="hidden md:flex items-center space-x-4 text-zinc-300">
          <Link href="/track-order" className="hover:text-gold transition">
            Track Order
          </Link>
          <span className="text-zinc-600">|</span>
          <span className="font-semibold text-gold">PKR (Rs.)</span>
        </div>
      </div>
    </div>
  );
}
