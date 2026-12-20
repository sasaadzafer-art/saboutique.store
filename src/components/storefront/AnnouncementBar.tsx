'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_DIGITS,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from '@/lib/constants';

export default function AnnouncementBar() {
  const [text, setText] = useState<string>(
    '✨ Complimentary Express Delivery across Pakistan on orders over Rs. 3,500 | Cash on Delivery (COD) Available'
  );
  const [whatsappDisplay, setWhatsappDisplay] = useState<string>(WHATSAPP_DISPLAY);
  const [whatsappDigits, setWhatsappDigits] = useState<string>(WHATSAPP_DIGITS);

  useEffect(() => {
    fetch('/api/website')
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings?.announcement_bar) {
          setText(data.settings.announcement_bar);
        }
        const wa = data?.settings?.whatsapp_number;
        if (wa && !wa.includes('3001234567') && !wa.includes('3587')) {
          const digits = String(wa).replace(/[^0-9]/g, '');
          if (digits.length >= 10) {
            setWhatsappDisplay(wa);
            setWhatsappDigits(digits);
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-black text-white text-xs tracking-wider border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-3 text-zinc-300">
          <a
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1.5 hover:text-emerald-400 transition font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp: {whatsappDisplay}</span>
          </a>
          <span className="text-zinc-700">|</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hover:text-gold transition"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="hover:text-gold transition"
          >
            <Facebook className="w-3.5 h-3.5" />
          </a>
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
