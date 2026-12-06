'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  RotateCcw,
  Eye,
  MapPin,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
  X,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { ORDER_STATUSES } from '@/lib/constants';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedStatus && selectedStatus !== 'ALL') params.set('status', selectedStatus);
      if (search.trim()) params.set('search', search.trim());

      const res = await fetch(`/api/admin/orders?${params.toString()}`);
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error('Fetch orders error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [selectedStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders();
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => ({ ...prev, status: newStatus }));
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleUpdatePaymentStatus = async (orderId: string, newPaymentStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newPaymentStatus }),
      });

      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, paymentStatus: newPaymentStatus } : o))
        );
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => ({ ...prev, paymentStatus: newPaymentStatus }));
        }
      }
    } catch (err) {
      console.error('Failed to update payment status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Logistics & Fulfilment</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Consignment Orders
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage customer orders, update delivery milestones, and review consignment details.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setSelectedStatus('ALL')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                selectedStatus === 'ALL'
                  ? 'bg-black text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              All ({orders.length})
            </button>
            {ORDER_STATUSES.map((st) => (
              <button
                key={st.value}
                onClick={() => setSelectedStatus(st.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                  selectedStatus === st.value
                    ? 'bg-black text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-black"
            />
          </form>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-24 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-widest text-zinc-500">Retrieving Consignment Records...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center text-zinc-400 text-xs">
            No orders match the selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Order ID & Date</th>
                  <th className="px-6 py-4">Customer Details</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Grand Total</th>
                  <th className="px-6 py-4">Status & Pipeline</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-zinc-50 transition">
                    {/* Order ID */}
                    <td className="px-6 py-4">
                      <p className="font-mono font-bold text-zinc-900 text-sm">{o.orderNumber}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {new Date(o.createdAt).toLocaleDateString('en-PK', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-4">
                      <p className="font-semibold text-zinc-900">{o.customerName}</p>
                      <p className="text-[11px] text-zinc-500">{o.customerPhone}</p>
                      <p className="text-[10px] text-zinc-400 truncate max-w-xs">{o.city}</p>
                    </td>

                    {/* Items */}
                    <td className="px-6 py-4">
                      <span className="font-medium text-zinc-900">
                        {o.items?.length || 0} {o.items?.length === 1 ? 'piece' : 'pieces'}
                      </span>
                      <p className="text-[10px] text-zinc-400 truncate max-w-xs">
                        {o.items?.[0]?.productName}
                      </p>
                    </td>

                    {/* Grand Total */}
                    <td className="px-6 py-4">
                      <p className="font-bold text-zinc-900 text-sm">{formatPrice(o.grandTotal)}</p>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase inline-block mt-0.5 ${
                          o.paymentStatus === 'PAID'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {o.paymentMethod} • {o.paymentStatus}
                      </span>
                    </td>

                    {/* Status updater */}
                    <td className="px-6 py-4">
                      <select
                        value={o.status}
                        disabled={updatingId === o.id}
                        onChange={(e) => handleUpdateStatus(o.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border outline-none cursor-pointer ${
                          o.status === 'DELIVERED'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : o.status === 'SHIPPED'
                            ? 'bg-purple-50 text-purple-800 border-purple-300'
                            : o.status === 'PROCESSING'
                            ? 'bg-indigo-50 text-indigo-800 border-indigo-300'
                            : o.status === 'CONFIRMED'
                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                            : o.status === 'CANCELLED'
                            ? 'bg-rose-50 text-rose-800 border-rose-300'
                            : 'bg-amber-50 text-amber-800 border-amber-300'
                        }`}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="px-3 py-1.5 bg-zinc-100 hover:bg-black hover:text-white rounded-lg text-xs font-semibold transition"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Consignment Inspector
                </span>
                <h3 className="text-xl font-bold font-mono text-zinc-900">
                  {selectedOrder.orderNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Status Controls */}
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">
                    Order Delivery Status
                  </span>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                    className="px-3 py-1.5 bg-white border border-zinc-300 rounded-xl text-xs font-bold uppercase tracking-wider outline-none"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">
                    Doorstep Payment Status
                  </span>
                  <select
                    value={selectedOrder.paymentStatus}
                    onChange={(e) => handleUpdatePaymentStatus(selectedOrder.id, e.target.value)}
                    className="px-3 py-1.5 bg-white border border-zinc-300 rounded-xl text-xs font-bold uppercase tracking-wider outline-none"
                  >
                    <option value="PENDING">Pending COD Collection</option>
                    <option value="PAID">Collected & Paid</option>
                    <option value="REFUNDED">Refunded</option>
                  </select>
                </div>
              </div>

              {/* Customer & Address Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50/50">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-2">
                    Client Details
                  </h4>
                  <p className="text-xs font-bold text-zinc-900">{selectedOrder.customerName}</p>
                  <p className="text-xs text-zinc-600 mt-1 flex items-center space-x-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    <span>{selectedOrder.customerPhone}</span>
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5 flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-gold" />
                    <span>{selectedOrder.customerEmail}</span>
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50/50">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-2">
                    Shipping Destination
                  </h4>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {selectedOrder.shippingAddress}
                  </p>
                  <p className="text-xs font-bold text-zinc-900 mt-1">
                    {selectedOrder.city} {selectedOrder.postalCode && `• ${selectedOrder.postalCode}`}
                  </p>
                  {selectedOrder.orderNotes && (
                    <p className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-lg mt-2 border border-amber-200">
                      Note: {selectedOrder.orderNotes}
                    </p>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                  Consignment Pieces ({selectedOrder.items?.length || 0})
                </h4>
                <div className="divide-y divide-zinc-100 border border-zinc-200 rounded-2xl overflow-hidden">
                  {selectedOrder.items?.map((item: any) => (
                    <div key={item.id} className="p-3.5 flex items-center justify-between bg-white">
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
                        <span className="text-xs font-bold text-zinc-900">
                          {formatPrice(item.total)}
                        </span>
                        <p className="text-[10px] text-zinc-400">{formatPrice(item.price)} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs text-zinc-600 space-y-1.5">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900">
                    {formatPrice(selectedOrder.subtotal)}
                  </span>
                </div>
                {selectedOrder.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Voucher ({selectedOrder.couponCode})</span>
                    <span>-{formatPrice(selectedOrder.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-zinc-900">
                    {selectedOrder.shippingCharges === 0
                      ? 'FREE'
                      : formatPrice(selectedOrder.shippingCharges)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-black pt-2 border-t border-zinc-200">
                  <span>Grand Total</span>
                  <span>{formatPrice(selectedOrder.grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
