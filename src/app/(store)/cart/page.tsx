'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, ArrowRight, Tag, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    itemCount,
    subtotal,
    shippingFee,
    discountAmount,
    grandTotal,
    coupon,
    couponError,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold,
    remainingForFreeShipping,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setIsApplying(true);
    await applyCoupon(couponCode.trim());
    setIsApplying(false);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-zinc-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mb-2">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto mb-8">
          Explore our seasonal haute couture, bespoke fragrances, Swiss horology and fine skincare.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center space-x-2 px-8 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-zinc-800 transition"
        >
          <span>Discover Catalog</span>
          <ArrowRight className="w-4 h-4 text-gold" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="border-b border-zinc-200 pb-6 mb-8 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Order Review</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-zinc-900 mt-1">
            Shopping Bag ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:underline font-medium"
        >
          Clear All Items
        </button>
      </div>

      {/* Free Shipping Progress */}
      <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 mb-8 max-w-3xl">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-700 mb-2">
          {remainingForFreeShipping > 0 ? (
            <span>
              Add <strong className="text-black">{formatPrice(remainingForFreeShipping)}</strong> more to your bag for{' '}
              <strong className="text-gold font-bold">Complimentary Express Shipping</strong>!
            </span>
          ) : (
            <span className="flex items-center text-emerald-700 font-semibold">
              <Sparkles className="w-4 h-4 text-gold mr-1.5" />
              Congratulations! Your order qualifies for FREE Express Shipping nationwide.
            </span>
          )}
          <span className="text-zinc-500">{freeShippingProgress}%</span>
        </div>
        <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              remainingForFreeShipping === 0 ? 'bg-emerald-500' : 'bg-gold'
            }`}
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Items Table (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
          <div className="divide-y divide-zinc-100">
            {items.map((item) => (
              <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-28 object-cover rounded-xl border border-zinc-200 flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-base font-semibold text-zinc-900 hover:text-gold transition line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-zinc-400 hover:text-rose-500 transition p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-zinc-500 mt-1">
                    {item.size && <span>Size: <strong className="text-zinc-700">{item.size}</strong></span>}
                    {item.size && item.color && <span>•</span>}
                    {item.color && <span>Color: <strong className="text-zinc-700">{item.color}</strong></span>}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden bg-zinc-50">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 px-3 hover:bg-zinc-200 text-zinc-700 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-zinc-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={item.quantity >= item.stock}
                        className="p-1.5 px-3 hover:bg-zinc-200 text-zinc-700 disabled:opacity-40 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-zinc-400 block">Unit: {formatPrice(item.price)}</span>
                      <span className="text-base font-bold text-black">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Order Summary Card (4 cols) */}
        <div className="lg:col-span-4 bg-zinc-50/80 rounded-2xl border border-zinc-200 p-6 space-y-6 sticky top-28">
          <h2 className="text-base font-bold uppercase tracking-wider text-black border-b border-zinc-200 pb-3">
            Order Summary
          </h2>

          {/* Coupon Code Box */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
              Promotional Voucher
            </label>
            {coupon ? (
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>
                    Coupon <strong>{coupon.code}</strong> applied (-{formatPrice(discountAmount)})
                  </span>
                </div>
                <button onClick={removeCoupon} className="text-rose-600 font-semibold hover:underline text-xs">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. WELCOME10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs uppercase bg-white border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isApplying || !couponCode.trim()}
                  className="px-5 py-2.5 bg-black text-white text-xs font-semibold rounded-xl hover:bg-zinc-800 disabled:opacity-50 transition"
                >
                  {isApplying ? '...' : 'Apply'}
                </button>
              </form>
            )}
            {couponError && <p className="text-[11px] text-rose-600 mt-1.5">{couponError}</p>}
          </div>

          {/* Calculations */}
          <div className="space-y-2 text-xs text-zinc-600 pt-4 border-t border-zinc-200">
            <div className="flex justify-between">
              <span>Bag Subtotal</span>
              <span className="font-semibold text-zinc-900">{formatPrice(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Voucher Discount</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Nationwide Shipping</span>
              <span className="font-semibold text-zinc-900">
                {shippingFee === 0 ? <span className="text-emerald-600">FREE</span> : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-zinc-200">
              <span>Grand Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={() => router.push('/checkout')}
            className="w-full py-4 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl shadow-xl flex items-center justify-center space-x-2 transition"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </button>

          <p className="text-[11px] text-zinc-400 text-center leading-relaxed">
            📦 Delivered via Express Courier. Complete inspection allowed at doorstep.
          </p>
        </div>
      </div>
    </div>
  );
}
