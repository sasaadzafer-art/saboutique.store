'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  AlertTriangle,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Truck,
  Plus,
  Tag,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
      })
      .catch((err) => console.error('Fetch stats error:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs uppercase tracking-widest text-zinc-500">Compiling Atelier Analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Executive Console</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Atelier Overview
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Real-time performance metrics, orders pipeline, and inventory status.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/admin/products"
            className="px-4 py-2.5 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition flex items-center space-x-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Add Product</span>
          </Link>
          <Link
            href="/admin/coupons"
            className="px-4 py-2.5 bg-white border border-zinc-300 hover:border-black text-zinc-800 text-xs font-semibold rounded-xl transition flex items-center space-x-1.5"
          >
            <Tag className="w-4 h-4 text-zinc-500" />
            <span>Create Coupon</span>
          </Link>
        </div>
      </div>

      {/* Metrics 4-Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Revenue */}
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Gross Sales</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800">
              <DollarSign className="w-5 h-5 text-gold" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-zinc-900">
            {formatPrice(stats?.totalRevenue || 0)}
          </div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>All confirmed & fulfilled orders</span>
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Total Consignments</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-800">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-zinc-900">
            {stats?.totalOrders || 0}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            <span className="font-semibold text-amber-700">{stats?.pendingOrders || 0} pending</span> approval
          </p>
        </div>

        {/* Total Products */}
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Curated Catalog</span>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-800">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-zinc-900">
            {stats?.totalProducts || 0}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            {stats?.lowStockProducts?.length > 0 ? (
              <span className="text-rose-600 font-semibold">
                {stats.lowStockProducts.length} low stock warnings
              </span>
            ) : (
              <span className="text-emerald-600 font-semibold">Healthy inventory levels</span>
            )}
          </p>
        </div>

        {/* Total Customers */}
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Active Clients</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Users className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <div className="text-2xl font-serif font-bold text-zinc-900">
            {stats?.totalCustomers || 0}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            Registered atelier accounts
          </p>
        </div>
      </div>

      {/* Order Status Funnel Strip */}
      <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">
          Pipeline Distribution
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">Pending</span>
            <span className="text-xl font-bold text-amber-900">{stats?.pendingOrders || 0}</span>
          </div>

          <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800 block">Processing</span>
            <span className="text-xl font-bold text-indigo-900">{stats?.processingOrders || 0}</span>
          </div>

          <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-800 block">Shipped</span>
            <span className="text-xl font-bold text-purple-900">{stats?.shippedOrders || 0}</span>
          </div>

          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">Delivered</span>
            <span className="text-xl font-bold text-emerald-900">{stats?.deliveredOrders || 0}</span>
          </div>

          <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800 block">Cancelled</span>
            <span className="text-xl font-bold text-rose-900">{stats?.cancelledOrders || 0}</span>
          </div>
        </div>
      </div>

      {/* Grid: Recent Orders & Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-zinc-900">Recent Consignments</h2>
              <p className="text-xs text-zinc-500 mt-0.5">Most recent customer acquisitions.</p>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-black hover:text-gold uppercase tracking-wider flex items-center space-x-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {stats?.recentOrders?.length === 0 ? (
            <div className="p-12 text-center text-xs text-zinc-400">
              No orders placed yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase font-semibold">
                  <tr>
                    <th className="px-6 py-3">Order ID</th>
                    <th className="px-6 py-3">Client</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {stats?.recentOrders?.map((o: any) => (
                    <tr key={o.id} className="hover:bg-zinc-50 transition">
                      <td className="px-6 py-4 font-mono font-bold text-zinc-900">
                        {o.orderNumber}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-zinc-900">{o.customerName}</p>
                        <p className="text-[10px] text-zinc-400">{o.city}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                            o.status === 'DELIVERED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : o.status === 'SHIPPED'
                              ? 'bg-purple-100 text-purple-800'
                              : o.status === 'CANCELLED'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {o.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-zinc-900">
                        {formatPrice(o.grandTotal)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href="/admin/orders"
                          className="text-xs font-semibold text-zinc-600 hover:text-black hover:underline"
                        >
                          Manage →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock Inventory Warning */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <h2 className="text-base font-bold text-zinc-900">Low Stock Alert</h2>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                ≤ 10 Units
              </span>
            </div>

            <div className="p-6 divide-y divide-zinc-100">
              {stats?.lowStockProducts?.length === 0 ? (
                <p className="text-xs text-zinc-400 text-center py-8">
                  All inventory healthy. No pieces below critical threshold.
                </p>
              ) : (
                stats?.lowStockProducts?.slice(0, 5).map((p: any) => (
                  <div key={p.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="min-w-0 pr-3">
                      <p className="text-xs font-semibold text-zinc-900 truncate">{p.name}</p>
                      <p className="text-[10px] font-mono text-zinc-400">SKU: {p.sku}</p>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                        p.stock === 0
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {p.stock === 0 ? 'SOLD OUT' : `${p.stock} left`}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-4 bg-zinc-50 border-t border-zinc-100 text-center">
            <Link
              href="/admin/products"
              className="text-xs font-bold text-zinc-700 hover:text-black uppercase tracking-wider"
            >
              Manage Catalog Inventory →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
