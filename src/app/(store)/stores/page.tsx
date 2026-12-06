'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, MessageCircle, Clock, ExternalLink, ArrowRight, Store } from 'lucide-react';

export default function StoresPage() {
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeStore, setActiveStore] = useState<any>(null);

  useEffect(() => {
    fetch('/api/stores')
      .then((res) => res.json())
      .then((data) => {
        if (data.stores) {
          setStores(data.stores);
          if (data.stores.length > 0) setActiveStore(data.stores[0]);
        }
      })
      .catch((err) => console.error('Fetch stores error:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50/50 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Physical Ateliers</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-zinc-900 mt-2 mb-4">
            Boutique & Showroom Locations
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
            Step into the world of SA BOUTIQUE Haute Couture. Experience our silk swatches, bespoke tailoring
            consultations, Cambodian oud bar, and Swiss timepiece exhibitions in person.
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Flagship Locations...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stores List */}
            <div className="lg:col-span-5 space-y-4">
              {stores.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setActiveStore(st)}
                  className={`p-6 rounded-3xl border-2 transition cursor-pointer ${
                    activeStore?.id === st.id
                      ? 'border-black bg-white shadow-xl'
                      : 'border-zinc-200 bg-white/70 hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold block mb-1">
                        {st.city} Boutique
                      </span>
                      <h3 className="text-lg font-serif font-bold text-zinc-900">{st.name}</h3>
                      <p className="text-xs text-zinc-500 mt-1 flex items-start space-x-1.5">
                        <MapPin className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                        <span>{st.address}</span>
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0">
                      <Store className="w-4 h-4 text-zinc-700" />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-100 flex flex-wrap gap-4 text-xs text-zinc-600">
                    {st.openingHours && (
                      <div className="flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold" />
                        <span>{st.openingHours}</span>
                      </div>
                    )}
                    {st.phone && (
                      <div className="flex items-center space-x-1.5">
                        <Phone className="w-3.5 h-3.5 text-gold" />
                        <span>{st.phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center space-x-3">
                    {st.whatsapp && (
                      <a
                        href={`https://wa.me/${st.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp VIP Concierge</span>
                      </a>
                    )}

                    {st.phone && (
                      <a
                        href={`tel:${st.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Store</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Store Showcase & Map */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-lg sticky top-28">
              {activeStore ? (
                <div>
                  {activeStore.storeImage && (
                    <div className="h-64 sm:h-80 w-full overflow-hidden relative">
                      <img
                        src={activeStore.storeImage}
                        alt={activeStore.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                          Exclusive Showroom
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                          {activeStore.name}
                        </h2>
                        <p className="text-xs text-zinc-200 mt-1">{activeStore.address}</p>
                      </div>
                    </div>
                  )}

                  <div className="p-6 sm:p-8 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                        <span className="font-bold uppercase tracking-wider text-zinc-400 block text-[10px] mb-1">
                          Boutique Hours
                        </span>
                        <p className="font-semibold text-zinc-900">{activeStore.openingHours || '11:00 AM – 10:00 PM (Daily)'}</p>
                      </div>

                      <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                        <span className="font-bold uppercase tracking-wider text-zinc-400 block text-[10px] mb-1">
                          Direct Concierge
                        </span>
                        <p className="font-semibold text-zinc-900">{activeStore.phone || '+92 (21) 3587-9100'}</p>
                      </div>
                    </div>

                    {/* Google Maps Embed or Link */}
                    {activeStore.mapsEmbedUrl ? (
                      <div className="rounded-2xl overflow-hidden border border-zinc-200 aspect-video w-full">
                        <iframe
                          src={activeStore.mapsEmbedUrl}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen={false}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={activeStore.name}
                        />
                      </div>
                    ) : (
                      <div className="p-8 text-center bg-zinc-50 rounded-2xl border border-zinc-200">
                        <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
                        <h4 className="text-xs font-bold text-zinc-900">Get Navigation Directions</h4>
                        <p className="text-[11px] text-zinc-500 mt-1 mb-3">
                          Visit us directly at {activeStore.address}.
                        </p>
                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(`${activeStore.name} ${activeStore.address} ${activeStore.city}`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-black text-white text-xs font-semibold rounded-xl hover:bg-zinc-800 transition"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3.5 h-3.5 text-gold" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center text-zinc-400 text-xs">
                  Select a store on the left to view boutique details.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
