'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, MessageCircle, ExternalLink, Navigation } from 'lucide-react';

interface StoreBranch {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude?: number | null;
  longitude?: number | null;
  mapsEmbedUrl?: string | null;
  storeImage?: string | null;
  openingHours?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
}

export default function StoreLocatorSection() {
  const [stores, setStores] = useState<StoreBranch[]>([]);
  const [activeStoreIndex, setActiveStoreIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stores')
      .then((res) => res.json())
      .then((data) => {
        if (data.stores && data.stores.length > 0) {
          setStores(data.stores);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || stores.length === 0) return null;

  const currentStore = stores[activeStoreIndex] || stores[0];

  return (
    <section className="bg-zinc-900 text-white py-16 sm:py-24 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold block mb-2">
            Visit Our Boutiques
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Physical Store Locations
          </h2>
          <p className="mt-3 text-sm text-zinc-400 font-light">
            Experience our haute couture, bespoke fragrance bar, and Swiss horology in person.
            Visit our flagship destinations across Pakistan.
          </p>
        </div>

        {/* Branch Selector Tabs */}
        {stores.length > 1 && (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {stores.map((store, index) => (
              <button
                key={store.id}
                onClick={() => setActiveStoreIndex(index)}
                className={`px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                  index === activeStoreIndex
                    ? 'bg-gold text-black shadow-lg shadow-gold/20'
                    : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-700'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{store.name.split('-')[0].trim()} ({store.city})</span>
              </button>
            ))}
          </div>
        )}

        {/* Store Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
          {/* Left Column: Details & Contacts */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-widest rounded mb-3 border border-gold/30">
                  {currentStore.city} Flagship Destination
                </span>
                <h3 className="text-2xl font-serif font-bold text-white leading-snug">
                  {currentStore.name}
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-3 text-sm text-zinc-300">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span>{currentStore.address}</span>
              </div>

              {/* Opening Hours */}
              {currentStore.openingHours && (
                <div className="flex items-start space-x-3 text-sm text-zinc-300">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-medium text-white mb-0.5">Operating Hours:</span>
                    <span className="text-zinc-400">{currentStore.openingHours}</span>
                  </div>
                </div>
              )}

              {/* Store Exterior Photo */}
              {currentStore.storeImage && (
                <div className="relative h-44 rounded-xl overflow-hidden border border-zinc-800">
                  <img
                    src={currentStore.storeImage}
                    alt={currentStore.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                    <span className="text-[11px] font-medium text-zinc-200">
                      Boutique Facade & VIP Lounge
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Contact Buttons */}
            <div className="pt-4 border-t border-zinc-800/80 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentStore.phone && (
                  <a
                    href={`tel:${currentStore.phone.replace(/[^0-9+]/g, '')}`}
                    className="py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-2 transition"
                  >
                    <Phone className="w-4 h-4 text-gold" />
                    <span>Call Boutique</span>
                  </a>
                )}
                {currentStore.whatsapp && (
                  <a
                    href={`https://wa.me/${currentStore.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Clrina%20Luxe,%20I%20would%20like%20to%20inquire%20about%20a%20product%20at%20your%20${encodeURIComponent(
                      currentStore.city
                    )}%20boutique.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-2 transition shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp VIP</span>
                  </a>
                )}
              </div>

              <a
                href={
                  currentStore.latitude && currentStore.longitude
                    ? `https://maps.google.com/?q=${currentStore.latitude},${currentStore.longitude}`
                    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${currentStore.name} ${currentStore.address}`
                      )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white hover:bg-gold text-black hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center space-x-2 transition"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps / Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-full bg-zinc-900 border-t lg:border-t-0 lg:border-l border-zinc-800">
            {currentStore.mapsEmbedUrl ? (
              <iframe
                title={currentStore.name}
                src={currentStore.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-125"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-900">
                <MapPin className="w-12 h-12 text-gold mb-3 animate-bounce" />
                <h4 className="text-lg font-bold text-white mb-1">{currentStore.name}</h4>
                <p className="text-xs text-zinc-400 max-w-sm mb-4">{currentStore.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${currentStore.name} ${currentStore.address}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-gold text-black text-xs font-semibold rounded-full hover:bg-gold-light transition"
                >
                  View on Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
