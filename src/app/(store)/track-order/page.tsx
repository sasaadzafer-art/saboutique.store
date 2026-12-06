'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  Truck,
  Package,
  CheckCircle2,
  Clock,
  MapPin,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { ORDER_STATUSES } from '@/lib/constants';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderNumber = searchParams.get('orderNumber') || '';

  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [contact, setContact] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTracking = async (num: string, contactInfo?: string) => {
    if (!num.trim()) {
      setError('Please enter a valid order number.');
      return;
    }

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      let url = `/api/orders/track?orderNumber=${encodeURIComponent(num.trim())}`;
      if (contactInfo?.trim()) {
        url += `&contact=${encodeURIComponent(contactInfo.trim())}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Order not found. Please double check your order number.');
      }

      setOrder(data.order);
    } catch (err: any) {
      setError(err.message || 'Failed to locate order.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderNumber) {
      fetchTracking(initialOrderNumber);
    }
  }, [initialOrderNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTracking(orderNumber, contact);
  };

  // Timeline steps
  const steps = [
    { key: 'PENDING', title: 'Order Placed', desc: 'Received & queued for processing' },
    { key: 'CONFIRMED', title: 'Confirmed', desc: 'Verified by SA BOUTIQUE concierge' },
    { key: 'PROCESSING', title: 'Atelier Preparation', desc: 'Bespoke packing & luxury seal' },
    { key: 'SHIPPED', title: 'Dispatched', desc: 'In transit with nationwide express courier' },
    { key: 'DELIVERED', title: 'Delivered', desc: 'Handed over at doorstep' },
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 0;
      case 'CONFIRMED':
        return 1;
      case 'PROCESSING':
        return 2;
      case 'SHIPPED':
        return 3;
      case 'DELIVERED':
        return 4;
      default:
        return 0;
    }
  };

  const currentStep = order ? getStepIndex(order.status) : 0;
  const isCancelled = order?.status === 'CANCELLED';
  const isReturned = order?.status === 'RETURNED';

  return (
    <div className="min-h-screen bg-zinc-50/50 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Real-time Logistics</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-zinc-900 mt-1 mb-3">
            Track Your Delivery
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Enter your SA BOUTIQUE order ID (e.g. <span className="font-mono font-semibold text-black">SA-2026-XXXXXX</span>)
            to view live courier status, dispatch timeline, and expected arrival.
          </p>
        </div>

        {/* Tracking Search Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-zinc-200 shadow-sm mb-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2">
                Order Number *
              </label>
              <div className="relative">
                <Package className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. CLR-2026-123456"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-300 rounded-xl text-sm font-mono uppercase tracking-wider focus:bg-white focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2">
                Email or Mobile (Optional)
              </label>
              <input
                type="text"
                placeholder="Phone or email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
              />
            </div>

            <div className="sm:col-span-2 flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 bg-black text-white hover:bg-zinc-800 rounded-xl text-xs font-bold uppercase tracking-widest transition flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4 text-gold" />
                    <span>Track</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Live Order Results */}
        {order && (
          <div className="bg-white rounded-3xl border border-zinc-200 shadow-md overflow-hidden animate-in fade-in duration-300">
            {/* Order Top Bar */}
            <div className="p-6 sm:p-8 border-b border-zinc-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-50/50">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">Order ID</span>
                <h2 className="text-xl font-bold font-mono text-zinc-900">{order.orderNumber}</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-PK', { dateStyle: 'long' })}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    order.status === 'DELIVERED'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : order.status === 'SHIPPED'
                      ? 'bg-purple-100 text-purple-800 border border-purple-300'
                      : order.status === 'PROCESSING'
                      ? 'bg-indigo-100 text-indigo-800 border border-indigo-300'
                      : order.status === 'CANCELLED'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}
                >
                  {order.status}
                </span>

                <span className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-full text-xs font-semibold">
                  {order.paymentMethod} • {order.paymentStatus}
                </span>
              </div>
            </div>

            {/* Timeline Progress */}
            {isCancelled ? (
              <div className="p-8 text-center bg-rose-50/60 border-b border-rose-100">
                <AlertCircle className="w-10 h-10 text-rose-600 mx-auto mb-2" />
                <h3 className="text-base font-bold text-rose-900">Order Cancelled</h3>
                <p className="text-xs text-rose-700 max-w-md mx-auto mt-1">
                  This consignment has been cancelled. If you have questions or require concierge support,
                  please contact client services.
                </p>
              </div>
            ) : isReturned ? (
              <div className="p-8 text-center bg-zinc-100 border-b border-zinc-200">
                <AlertCircle className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
                <h3 className="text-base font-bold text-zinc-900">Consignment Returned</h3>
                <p className="text-xs text-zinc-600 max-w-md mx-auto mt-1">
                  This parcel has been processed as returned to our central distribution hub.
                </p>
              </div>
            ) : (
              <div className="p-6 sm:p-10 border-b border-zinc-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-8">
                  Consignment Status Timeline
                </h3>
                <div className="relative">
                  {/* Progress Line */}
                  <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-1 bg-zinc-100 -translate-y-1/2 z-0" />
                  <div
                    className="hidden sm:block absolute top-1/2 left-0 h-1 bg-black -translate-y-1/2 transition-all duration-500 z-0"
                    style={{
                      width: `${(currentStep / (steps.length - 1)) * 100}%`,
                    }}
                  />

                  {/* Steps */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 relative z-10">
                    {steps.map((st, idx) => {
                      const isCompleted = idx <= currentStep;
                      const isCurrent = idx === currentStep;

                      return (
                        <div key={st.key} className="flex sm:flex-col items-center sm:text-center space-x-4 sm:space-x-0">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition duration-300 flex-shrink-0 ${
                              isCompleted
                                ? 'bg-black text-white shadow-md'
                                : 'bg-zinc-100 text-zinc-400 border border-zinc-300'
                            } ${isCurrent ? 'ring-4 ring-gold/40' : ''}`}
                          >
                            {isCompleted ? <CheckCircle2 className="w-5 h-5 text-gold" /> : idx + 1}
                          </div>
                          <div className="sm:mt-3">
                            <h4
                              className={`text-xs font-bold ${
                                isCompleted ? 'text-zinc-900' : 'text-zinc-400'
                              }`}
                            >
                              {st.title}
                            </h4>
                            <p className="text-[10px] text-zinc-500 mt-0.5">{st.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Delivery Destination & Details */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-b border-zinc-100 bg-zinc-50/30">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  <span>Destination Address</span>
                </h4>
                <div className="text-xs text-zinc-700 space-y-0.5">
                  <p className="font-semibold text-zinc-900">{order.customerName}</p>
                  <p>{order.shippingAddress}</p>
                  <p>
                    {order.city} {order.postalCode && `• ${order.postalCode}`}
                  </p>
                  <p className="text-zinc-500 pt-1">
                    Phone: {order.customerPhone} | Email: {order.customerEmail}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center space-x-1.5">
                  <Truck className="w-3.5 h-3.5 text-gold" />
                  <span>Financial Breakdown</span>
                </h4>
                <div className="text-xs text-zinc-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium text-zinc-900">{formatPrice(order.subtotal)}</span>
                  </div>
                  {order.discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Voucher Discount:</span>
                      <span>-{formatPrice(order.discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Charges:</span>
                    <span className="font-medium text-zinc-900">
                      {order.shippingCharges === 0 ? 'FREE' : formatPrice(order.shippingCharges)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-black pt-2 border-t border-zinc-200">
                    <span>Payable on Delivery:</span>
                    <span>{formatPrice(order.grandTotal)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Consignment Items */}
            <div className="p-6 sm:p-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">
                Consignment Contents ({order.items?.length || 0})
              </h4>
              <div className="divide-y divide-zinc-100">
                {order.items?.map((item: any) => (
                  <div key={item.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center space-x-3">
                      {item.productImage && (
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-12 h-12 object-cover rounded-xl border border-zinc-200"
                        />
                      )}
                      <div>
                        <h5 className="text-xs font-semibold text-zinc-900">{item.productName}</h5>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          {item.size && `Size: ${item.size}`} {item.color && `• Color: ${item.color}`}{' '}
                          • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-zinc-900">{formatPrice(item.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Order Tracker...</p>
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
