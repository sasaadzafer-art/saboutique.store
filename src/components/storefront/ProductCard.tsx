'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    regularPrice: number;
    salePrice?: number | null;
    brand?: string | null;
    stock: number;
    isFeatured?: boolean;
    isBestSeller?: boolean;
    isNewArrival?: boolean;
    category?: { name: string; slug: string };
    images?: Array<{ url: string; alt?: string | null }>;
    variants?: Array<{ size?: string | null; color?: string | null; stock: number; price?: number | null }>;
    rating?: number;
    reviewCount?: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);

  const primaryImage = product.images?.[0]?.url || '/placeholder.jpg';
  const secondaryImage = product.images?.[1]?.url || primaryImage;

  const inWishlist = isInWishlist(product.id);
  const hasDiscount = product.salePrice && product.salePrice < product.regularPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
    : 0;

  const currentPrice = selectedVariant?.price || product.salePrice || product.regularPrice;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedVariant || product.variants?.[0], 1, true);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-zinc-200/80 hover:border-black/30 hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Badges & Action Buttons */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-100">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* Primary image */}
          <img
            src={isHovered && secondaryImage ? secondaryImage : primaryImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="bg-black text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              -{discountPercent}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-zinc-900 text-gold text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow border border-gold/30">
              Best Seller
            </span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              Only {product.stock} left
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-zinc-800 text-zinc-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Button (Always visible on top right) */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-zinc-700 hover:text-rose-600 shadow-md backdrop-blur-sm transition z-10"
          aria-label="Toggle Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition ${
              inWishlist ? 'fill-rose-500 text-rose-500' : 'text-zinc-700'
            }`}
          />
        </button>

        {/* Quick Add To Cart Button (Slides up on desktop hover) */}
        {product.stock > 0 && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10 hidden sm:block">
            <button
              onClick={handleQuickAdd}
              className="w-full py-2.5 px-4 bg-black/90 hover:bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow-lg backdrop-blur-sm flex items-center justify-center space-x-2 transition"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-gold" />
              <span>Quick Add to Bag</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Details Section */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1">
            <span className="uppercase tracking-widest font-medium">
              {product.brand || product.category?.name || 'Exclusive'}
            </span>
            {product.rating && (
              <span className="flex items-center text-amber-500 font-semibold space-x-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </span>
            )}
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.slug}`} className="block group-hover:text-gold transition">
            <h3 className="text-sm font-medium text-zinc-900 line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Size / Color Preview Pills */}
          {product.variants && product.variants.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {product.variants.slice(0, 4).map((v, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-1.5 py-0.5 bg-zinc-100 text-zinc-600 rounded border border-zinc-200"
                >
                  {v.size || v.color}
                </span>
              ))}
              {product.variants.length > 4 && (
                <span className="text-[10px] text-zinc-400 self-center">
                  +{product.variants.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-base font-bold text-black tracking-tight">
              {formatPrice(currentPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-zinc-400 line-through">
                {formatPrice(product.regularPrice)}
              </span>
            )}
          </div>

          {/* Mobile direct add button */}
          <button
            onClick={handleQuickAdd}
            disabled={product.stock === 0}
            className="sm:hidden p-2 bg-black text-white rounded-full hover:bg-zinc-800 disabled:opacity-50"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-gold" />
          </button>
        </div>
      </div>
    </div>
  );
}
