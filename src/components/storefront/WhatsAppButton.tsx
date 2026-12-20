'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_DIGITS } from '@/lib/constants';

export default function WhatsAppButton() {
  const [phoneDigits, setPhoneDigits] = useState(WHATSAPP_DIGITS);
  const [displayNumber, setDisplayNumber] = useState(WHATSAPP_DISPLAY);

  useEffect(() => {
    fetch('/api/website')
      .then((res) => res.json())
      .then((data) => {
        const wa = data?.settings?.whatsapp_number;
        if (wa && !wa.includes('3001234567') && !wa.includes('3587')) {
          const digits = String(wa).replace(/[^0-9]/g, '');
          if (digits.length >= 10) {
            setPhoneDigits(digits);
            setDisplayNumber(wa);
          }
        }
      })
      .catch(() => {});
  }, []);

  const href = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    'Assalam-o-Alaikum SA Boutique! I would like to inquire about your Winter Collection & products.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with SA Boutique on WhatsApp (${displayNumber})`}
      className="fixed bottom-5 right-5 z-40 group flex items-center space-x-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-2xl border border-emerald-400/40 transition-all duration-300 hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 fill-white/15 flex-shrink-0" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        WhatsApp: {displayNumber}
      </span>
    </a>
  );
}
