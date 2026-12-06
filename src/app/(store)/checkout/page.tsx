'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Tag,
  Lock,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils';
import { PAKISTAN_CITIES } from '@/lib/constants';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    shippingFee,
    discountAmount,
    grandTotal,
    coupon,
    couponError,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();
  const { user } = useAuth();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('Karachi');
  const [postalCode, setPostalCode] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Autofill user details if logged in
  useEffect(() => {
    if (user) {
      if (!customerName && user.name) setCustomerName(user.name);
      if (!customerEmail && user.email) setCustomerEmail(user.email);
      if (!customerPhone && user.phone) setCustomerPhone(user.phone);
      if (!shippingAddress && user.address) setShippingAddress(user.address);
      if (user.city && PAKISTAN_CITIES.includes(user.city)) setCity(user.city);
      if (!postalCode && user.postalCode) setPostalCode(user.postalCode);
    }
  }, [user]);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    setIsApplyingCoupon(true);
    await applyCoupon(couponCodeInput.trim());
    setIsApplyingCoupon(false);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !shippingAddress.trim() || !city) {
      setErrorMessage('Please complete all required shipping fields.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (items.length === 0) {
      setErrorMessage('Your shopping bag is empty.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        shippingAddress: shippingAddress.trim(),
        city,
        postalCode: postalCode.trim() || null,
        orderNotes: orderNotes.trim() || null,
        paymentMethod,
        items: items.map((i) => ({
          productId: i.productId,
          variantId: i.variantId || null,
          quantity: i.quantity,
          size: i.size || null,
          color: i.color || null,
          image: i.image,
          name: i.name,
        })),
        couponCode: coupon?.code || null,
      };

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order. Please try again.');
      }

      // Order created successfully
      clearCart();
      router.push(`/order-confirmation/${data.orderNumber}`);
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please check your connection and try again.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-zinc-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mb-2">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-zinc-500 max-w-md mx-auto mb-8">
          You don&apos;t have any couture or luxury essentials to checkout right now.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center space-x-2 px-8 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-zinc-800 transition"
        >
          <span>Return to Boutique</span>
          <ChevronRight className="w-4 h-4 text-gold" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50/50 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-zinc-500 mb-8">
          <Link href="/cart" className="hover:text-black flex items-center space-x-1">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>Bag</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-400" />
          <span className="font-semibold text-zinc-900 uppercase tracking-wider">Secure Checkout</span>
        </div>

        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Finalize Acquisition</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-zinc-900 mt-1">
            Checkout & Delivery
          </h1>
        </div>

        {errorMessage && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-3 text-rose-800">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-600" />
            <div className="text-sm">{errorMessage}</div>
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Customer & Contact Info */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-6">
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider">
                    Contact Information
                  </h2>
                </div>
                {!user && (
                  <div className="text-xs text-zinc-500">
                    Have an account?{' '}
                    <Link href="/account/login" className="text-gold font-semibold hover:underline">
                      Log In
                    </Link>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1">Order receipt and tracking link will be sent here.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Mobile Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1">Required for rider delivery coordination & OTP.</p>
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm">
              <div className="flex items-center space-x-3 border-b border-zinc-100 pb-4 mb-6">
                <span className="w-7 h-7 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider">
                  Shipping Destination (Pakistan)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Street Address / House / Flat No. *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="House/Apartment #, Street address, Sector/Block, Landmark"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    City *
                  </label>
                  <select
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Postal Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="e.g. 75500"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-2">
                    Special Courier Instructions / Order Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g. Please deliver after 3 PM or leave with concierge"
                    className="w-full px-4 py-3 bg-zinc-50/50 border border-zinc-300 rounded-xl text-sm text-zinc-900 focus:bg-white focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm">
              <div className="flex items-center space-x-3 border-b border-zinc-100 pb-4 mb-6">
                <span className="w-7 h-7 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider">
                  Payment Method
                </h2>
              </div>

              {/* Cash on Delivery Card */}
              <div
                onClick={() => setPaymentMethod('COD')}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition ${
                  paymentMethod === 'COD'
                    ? 'border-black bg-zinc-50/60'
                    : 'border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                        paymentMethod === 'COD' ? 'border-black' : 'border-zinc-300'
                      }`}
                    >
                      {paymentMethod === 'COD' && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-zinc-900">Cash on Delivery (COD)</span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase rounded-full">
                          Nationwide
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                        Pay cash directly to the courier upon delivery at your doorstep. You can inspect
                        the seal and packaging before handing over payment.
                      </p>
                    </div>
                  </div>
                  <span className="text-lg">💵</span>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200/80 flex flex-wrap gap-4 text-[11px] text-zinc-600">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Zero extra convenience fee</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Doorstep receipt included</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Dispatched in tamper-evident luxury box</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-sm sticky top-28">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-100 pb-4 mb-4">
                Order Review ({items.length} {items.length === 1 ? 'item' : 'items'})
              </h3>

              {/* Items List */}
              <div className="space-y-4 max-h-72 overflow-y-auto pr-1 divide-y divide-zinc-100">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId || 'base'}`} className="flex space-x-3 pt-3 first:pt-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200 flex-shrink-0 relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-zinc-900 truncate">{item.name}</h4>
                      {(item.size || item.color) && (
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {item.size && `Size: ${item.size}`} {item.color && `• Color: ${item.color}`}
                        </p>
                      )}
                      <p className="text-xs font-bold text-black mt-1">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Code Input */}
              <div className="mt-6 pt-5 border-t border-zinc-200">
                {coupon ? (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-4 h-4 text-emerald-600" />
                      <div>
                        <span className="text-xs font-bold text-emerald-900 tracking-wider">
                          {coupon.code}
                        </span>
                        <p className="text-[10px] text-emerald-700">Promo applied (-{formatPrice(discountAmount)})</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs text-rose-600 hover:text-rose-800 font-medium px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex space-x-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Coupon Code (e.g. WELCOME10)"
                          value={couponCodeInput}
                          onChange={(e) => setCouponCodeInput(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-xs uppercase bg-zinc-50 border border-zinc-300 rounded-xl focus:bg-white focus:outline-none focus:border-black"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        disabled={isApplyingCoupon || !couponCodeInput.trim()}
                        className="px-4 py-2 bg-black text-white text-xs font-semibold rounded-xl hover:bg-zinc-800 disabled:opacity-50 transition"
                      >
                        {isApplyingCoupon ? '...' : 'Apply'}
                      </button>
                    </div>
                    {couponError && <p className="text-[11px] text-rose-600 mt-1">{couponError}</p>}
                  </div>
                )}
              </div>

              {/* Price Calculations */}
              <div className="mt-6 pt-5 border-t border-zinc-200 space-y-2.5 text-xs text-zinc-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Nationwide Express Delivery</span>
                  <span className="font-semibold text-zinc-900">
                    {shippingFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-black pt-3 border-t border-zinc-200">
                  <span>Grand Total</span>
                  <span className="text-xl text-black">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 py-4 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl shadow-xl flex items-center justify-center space-x-2 disabled:opacity-50 transition"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                    <span>Placing Your Order...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-gold" />
                    <span>Complete Order • {formatPrice(grandTotal)}</span>
                  </>
                )}
              </button>

              {/* Trust Badges */}
              <div className="mt-6 pt-4 border-t border-zinc-100 grid grid-cols-2 gap-3 text-[10px] text-zinc-500">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>2-4 Business Days Nationwide</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>100% Genuine Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
