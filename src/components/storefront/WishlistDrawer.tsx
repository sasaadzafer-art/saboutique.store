'use client';

import React from 'react';
import Link from 'next/link';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

export default function WishlistDrawer() {
  const { items, isWishlistOpen, closeWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeWishlist}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-zinc-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h2 className="text-base font-semibold tracking-wider uppercase text-zinc-900">
                Saved Wishlist ({items.length})
              </h2>
            </div>
            <button
              onClick={closeWishlist}
              className="p-1 rounded-full text-zinc-400 hover:text-black transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 divide-y divide-zinc-100">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-zinc-400" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 mb-1">Your wishlist is empty</h3>
                <p className="text-xs text-zinc-500 max-w-xs mb-6">
                  Save your most cherished couture, fragrances, and watches to revisit them anytime.
                </p>
                <Link
                  href="/shop"
                  onClick={closeWishlist}
                  className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-zinc-800 transition"
                >
                  Explore Catalog
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-lg border border-zinc-200 flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeWishlist}
                          className="text-sm font-medium text-zinc-900 hover:text-gold transition line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="text-zinc-400 hover:text-rose-500 transition ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.category && (
                        <p className="text-[11px] text-zinc-500 mt-0.5">{item.category}</p>
                      )}

                      <div className="flex items-baseline space-x-2 mt-1">
                        <span className="text-sm font-bold text-black">{formatPrice(item.price)}</span>
                        {item.regularPrice && item.regularPrice > item.price && (
                          <span className="text-xs text-zinc-400 line-through">
                            {formatPrice(item.regularPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(item, undefined, 1, true);
                        removeFromWishlist(item.id);
                      }}
                      className="mt-3 w-full py-2 bg-black hover:bg-zinc-800 text-white text-xs font-semibold rounded-lg flex items-center justify-center space-x-2 transition"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-gold" />
                      <span>Move to Bag</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
