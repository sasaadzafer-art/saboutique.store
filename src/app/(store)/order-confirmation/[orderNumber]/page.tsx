'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  MapPin,
  Calendar,
  Clock,
  Printer,
  Sparkles,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderNumber = params?.orderNumber as string;
  const router = useRouter();

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderNumber) return;

    fetch(`/api/orders/track?orderNumber=${encodeURIComponent(orderNumber)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.order) {
          setOrder(data.order);
        }
      })
      .catch((err) => console.error('Fetch order error:', err))
      .finally(() => setLoading(false));
  }, [orderNumber]);

  return (
    <div className="min-h-screen bg-zinc-50/50 py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Celebration Card */}
        <div className="bg-white rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          {/* Header Banner */}
          <div className="bg-black text-white p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-5 backdrop-blur-md border border-white/20">
              <CheckCircle2 className="w-9 h-9 text-gold" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-2">
              Acquisition Confirmed
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">
              Thank You for Your Order
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto">
              Your bespoke luxury order has been received and is being prepared with utmost care by our
              atelier specialists.
            </p>

            <div className="mt-6 inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-mono text-zinc-200">
              <span className="text-gold font-bold">Order ID:</span>
              <span className="font-semibold">{orderNumber}</span>
            </div>
          </div>

          {/* Delivery & Payment Key Info */}
          <div className="p-6 sm:p-10 border-b border-zinc-100 bg-zinc-50/50">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
              <div className="flex sm:block items-center space-x-3 sm:space-x-0">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-2 flex-shrink-0">
                  <Truck className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                    Estimated Delivery
                  </h4>
                  <p className="text-sm font-bold text-zinc-900 mt-0.5">2 – 4 Business Days</p>
                  <p className="text-[11px] text-zinc-400">Nationwide courier</p>
                </div>
              </div>

              <div className="flex sm:block items-center space-x-3 sm:space-x-0">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-2 flex-shrink-0">
                  <Calendar className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                    Payment Method
                  </h4>
                  <p className="text-sm font-bold text-zinc-900 mt-0.5">Cash on Delivery (COD)</p>
                  <p className="text-[11px] text-zinc-400">Pay at your doorstep</p>
                </div>
              </div>

              <div className="flex sm:block items-center space-x-3 sm:space-x-0">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-2 flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                    Amount Payable
                  </h4>
                  <p className="text-sm font-bold text-black mt-0.5">
                    {order ? formatPrice(order.grandTotal) : 'Calculating...'}
                  </p>
                  <p className="text-[11px] text-emerald-600 font-medium">All taxes & duties incl.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Details & Items (if loaded) */}
          {order && (
            <div className="p-6 sm:p-10 space-y-8">
              {/* Shipping Address */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>Delivery Destination</span>
                </h3>
                <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs text-zinc-700 space-y-1">
                  <p className="font-bold text-zinc-900 text-sm">{order.customerName}</p>
                  <p>{order.shippingAddress}</p>
                  <p>
                    {order.city} {order.postalCode && `• ${order.postalCode}`}
                  </p>
                  <p className="pt-1 text-zinc-500">
                    Phone: <span className="font-medium text-zinc-800">{order.customerPhone}</span> | Email:{' '}
                    <span className="font-medium text-zinc-800">{order.customerEmail}</span>
                  </p>
                </div>
              </div>

              {/* Order Items */}
              {order.items && order.items.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center space-x-2">
                    <Package className="w-4 h-4 text-gold" />
                    <span>Acquired Items ({order.items.length})</span>
                  </h3>
                  <div className="divide-y divide-zinc-100 border border-zinc-200 rounded-2xl overflow-hidden">
                    {order.items.map((item: any) => (
                      <div key={item.id} className="p-4 flex items-center justify-between bg-white">
                        <div className="flex items-center space-x-4">
                          {item.productImage && (
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="w-14 h-14 object-cover rounded-xl border border-zinc-200"
                            />
                          )}
                          <div>
                            <h4 className="text-xs font-semibold text-zinc-900">{item.productName}</h4>
                            <div className="text-[11px] text-zinc-500 space-x-2 mt-0.5">
                              {item.size && <span>Size: {item.size}</span>}
                              {item.color && <span>Color: {item.color}</span>}
                              <span>Qty: {item.quantity}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-black">{formatPrice(item.total)}</p>
                          <p className="text-[10px] text-zinc-400">
                            {formatPrice(item.price)} each
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action CTAs */}
          <div className="p-6 sm:p-10 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => window.print()}
              className="w-full sm:w-auto px-5 py-3 border border-zinc-300 text-zinc-700 hover:bg-white text-xs font-semibold rounded-xl transition flex items-center justify-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice Receipt</span>
            </button>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
              <Link
                href={`/track-order?orderNumber=${encodeURIComponent(orderNumber)}`}
                className="px-6 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center justify-center space-x-2 shadow-md"
              >
                <span>Track Delivery</span>
                <Truck className="w-4 h-4 text-gold" />
              </Link>

              <Link
                href="/shop"
                className="px-6 py-3 border border-zinc-300 text-black hover:bg-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center justify-center space-x-2"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
