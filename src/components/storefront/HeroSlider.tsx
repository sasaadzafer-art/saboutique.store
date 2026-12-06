'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface Banner {
  id: string;
  title: string;
  subtitle?: string | null;
  tag?: string | null;
  imageUrl: string;
  linkUrl?: string | null;
  buttonText?: string | null;
}

export default function HeroSlider() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.banners && data.banners.length > 0) {
          setBanners(data.banners);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Autoplay slider every 6 seconds
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  if (loading) {
    return (
      <div className="w-full h-[60vh] sm:h-[75vh] bg-zinc-900 animate-pulse flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full h-[65vh] sm:h-[80vh] overflow-hidden bg-black select-none">
      {/* Slides */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none z-0'
          }`}
        >
          {/* Background Image with Zoom animation */}
          <div
            className={`w-full h-full bg-cover bg-center transition-transform duration-[6000ms] ease-out ${
              index === currentIndex ? 'scale-105' : 'scale-100'
            }`}
            style={{ backgroundImage: `url(${banner.imageUrl})` }}
          />

          {/* Luxury Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent sm:from-black/75 sm:via-black/30" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full">
              <div className="max-w-xl text-white space-y-4 sm:space-y-6">
                {banner.tag && (
                  <span className="inline-block py-1 px-3 text-[11px] uppercase tracking-[0.3em] font-semibold text-gold bg-black/40 backdrop-blur-md rounded border border-gold/40">
                    {banner.tag}
                  </span>
                )}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight text-white drop-shadow-md">
                  {banner.title}
                </h1>
                {banner.subtitle && (
                  <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-lg">
                    {banner.subtitle}
                  </p>
                )}
                <div className="pt-2">
                  <Link
                    href={banner.linkUrl || '/shop'}
                    className="inline-flex items-center space-x-3 px-8 py-4 bg-white hover:bg-gold text-black hover:text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full shadow-2xl transition duration-300 group"
                  >
                    <span>{banner.buttonText || 'Explore Collection'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md transition border border-white/20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md transition border border-white/20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 transition-all rounded-full ${
                  i === currentIndex ? 'w-8 bg-gold' : 'w-2 bg-white/50 hover:bg-white'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
