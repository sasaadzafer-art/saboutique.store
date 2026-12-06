'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Package,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
  Truck,
  CheckCircle2,
  Clock,
  Sparkles,
  Sliders,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { PAKISTAN_CITIES } from '@/lib/constants';

export default function AccountPage() {
  const router = useRouter();
  const { user, loading: authLoading, logout, refreshUser } = useAuth();
  const { items: wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'wishlist'>('orders');

  // Orders State
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Profile Edit State
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileAddress, setProfileAddress] = useState('');
  const [profileCity, setProfileCity] = useState('');
  const [profilePostalCode, setProfilePostalCode] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ text: '', type: '' });

  // Sync profile form when user loads
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfilePhone(user.phone || '');
      setProfileAddress(user.address || '');
      setProfileCity(user.city || 'Karachi');
      setProfilePostalCode(user.postalCode || '');
    }
  }, [user]);

  // Fetch Orders
  useEffect(() => {
    if (!user) return;
    setOrdersLoading(true);
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (data.orders) setOrders(data.orders);
      })
      .catch((err) => console.error('Fetch orders error:', err))
      .finally(() => setOrdersLoading(false));
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileMessage({ text: '', type: '' });

    try {
      const res = await fetch('/api/auth/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profileName.trim(),
          phone: profilePhone.trim() || null,
          address: profileAddress.trim() || null,
          city: profileCity,
          postalCode: profilePostalCode.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update profile');

      await refreshUser();
      setProfileMessage({ text: 'Profile information updated successfully.', type: 'success' });
    } catch (err: any) {
      setProfileMessage({ text: err.message || 'Error updating profile', type: 'error' });
    } finally {
      setProfileSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-28 text-center">
        <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs uppercase tracking-widest text-zinc-500">Authenticating Member Session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <UserIcon className="w-8 h-8 text-zinc-400" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-zinc-900 mb-2">Member Portal</h1>
        <p className="text-xs text-zinc-500 mb-8 leading-relaxed">
          Please sign in to view your past orders, manage your shipping addresses, or track current consignments.
        </p>
        <div className="space-y-3">
          <Link
            href="/account/login"
            className="block w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-800 transition"
          >
            Sign In
          </Link>
          <Link
            href="/account/register"
            className="block w-full py-3 border border-zinc-300 text-zinc-900 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-50 transition"
          >
            Create New Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50/50 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Welcome Banner */}
        <div className="bg-black text-white rounded-3xl p-6 sm:p-10 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
              Private Client Atelier
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Welcome, {user.name}
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              {user.email} • {user.role === 'ADMIN' ? 'Senior Administrator' : 'Privileged Client'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10">
            {user.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="px-4 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition flex items-center space-x-2 shadow-lg"
              >
                <Sliders className="w-4 h-4 text-amber-200" />
                <span>Admin Dashboard</span>
              </Link>
            )}

            <button
              onClick={logout}
              className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold rounded-xl transition flex items-center space-x-2"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-zinc-200 p-3 shadow-sm space-y-1">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'orders'
                    ? 'bg-black text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-black'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Package className="w-4 h-4 text-gold" />
                  <span>My Orders</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 font-mono">
                  {orders.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'profile'
                    ? 'bg-black text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-black'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <UserIcon className="w-4 h-4 text-gold" />
                  <span>Profile & Shipping</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </button>

              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'wishlist'
                    ? 'bg-black text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-black'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Heart className="w-4 h-4 text-gold" />
                  <span>Saved Wishlist</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 font-mono">
                  {wishlistItems.length}
                </span>
              </button>

              <div className="pt-2 border-t border-zinc-100 mt-2">
                <Link
                  href="/track-order"
                  className="flex items-center space-x-3 px-4 py-2.5 text-xs text-zinc-600 hover:text-black hover:bg-zinc-50 rounded-xl transition"
                >
                  <Truck className="w-4 h-4 text-gold" />
                  <span>Public Order Tracker</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-9">
            {/* 1. Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
                <div className="border-b border-zinc-100 pb-4 mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-zinc-900">Order History</h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Review all past and current deliveries placed with your account.
                    </p>
                  </div>
                </div>

                {ordersLoading ? (
                  <div className="py-16 text-center">
                    <div className="inline-block w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mb-2" />
                    <p className="text-xs text-zinc-400">Loading order records...</p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="py-16 text-center">
                    <Package className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
                    <h3 className="text-sm font-bold text-zinc-900">No Orders Yet</h3>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 mb-6">
                      You haven&apos;t placed any orders with this account yet. Discover our luxury catalogue.
                    </p>
                    <Link
                      href="/shop"
                      className="inline-flex items-center space-x-2 px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-zinc-800 transition"
                    >
                      <span>Explore Boutique</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gold" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-zinc-200 rounded-2xl p-5 hover:border-zinc-300 transition"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-100 gap-3">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-mono font-bold text-sm text-zinc-900">
                                {order.orderNumber}
                              </span>
                              <span
                                className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                                  order.status === 'DELIVERED'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : order.status === 'SHIPPED'
                                    ? 'bg-purple-100 text-purple-800'
                                    : order.status === 'CANCELLED'
                                    ? 'bg-rose-100 text-rose-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {order.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {new Date(order.createdAt).toLocaleDateString('en-PK', {
                                dateStyle: 'long',
                              })}
                            </p>
                          </div>

                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-bold text-black">
                              {formatPrice(order.grandTotal)}
                            </span>
                            <Link
                              href={`/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}`}
                              className="px-3.5 py-1.5 bg-black text-white text-xs font-semibold rounded-lg hover:bg-zinc-800 transition flex items-center space-x-1"
                            >
                              <span>Track</span>
                              <Truck className="w-3.5 h-3.5 text-gold" />
                            </Link>
                          </div>
                        </div>

                        {/* Items in order */}
                        <div className="pt-4 divide-y divide-zinc-50">
                          {order.items?.map((item: any) => (
                            <div key={item.id} className="py-2.5 flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                {item.productImage && (
                                  <img
                                    src={item.productImage}
                                    alt={item.productName}
                                    className="w-10 h-10 object-cover rounded-lg border border-zinc-200"
                                  />
                                )}
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-900">{item.productName}</h4>
                                  <p className="text-[10px] text-zinc-400">
                                    {item.size && `Size: ${item.size}`} {item.color && `• Color: ${item.color}`}{' '}
                                    • Qty: {item.quantity}
                                  </p>
                                </div>
                              </div>
                              <span className="text-xs font-medium text-zinc-800">
                                {formatPrice(item.total)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
                <div className="border-b border-zinc-100 pb-4 mb-6">
                  <h2 className="text-lg font-serif font-bold text-zinc-900">
                    Profile & Shipping Address
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Keep your primary contact details and delivery destination up to date for fast checkout.
                  </p>
                </div>

                {profileMessage.text && (
                  <div
                    className={`mb-6 p-4 rounded-xl text-xs flex items-center space-x-2 ${
                      profileMessage.type === 'success'
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border border-rose-200 text-rose-800'
                    }`}
                  >
                    {profileMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    )}
                    <span>{profileMessage.text}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Email Address (Permanent)
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="w-full px-4 py-2.5 bg-zinc-100 border border-zinc-200 rounded-xl text-sm text-zinc-500 cursor-not-allowed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="0300 1234567"
                        className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        City
                      </label>
                      <select
                        value={profileCity}
                        onChange={(e) => setProfileCity(e.target.value)}
                        className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                      >
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Default Delivery Address
                    </label>
                    <textarea
                      rows={2}
                      value={profileAddress}
                      onChange={(e) => setProfileAddress(e.target.value)}
                      placeholder="Apartment/House #, Street, Phase, Landmark"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={profilePostalCode}
                      onChange={(e) => setProfilePostalCode(e.target.value)}
                      placeholder="e.g. 75500"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={profileSaving}
                      className="px-6 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 disabled:opacity-50"
                    >
                      {profileSaving ? (
                        <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <span>Save Profile Changes</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 3. Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
                <div className="border-b border-zinc-100 pb-4 mb-6">
                  <h2 className="text-lg font-serif font-bold text-zinc-900">
                    Saved Luxury Wishlist ({wishlistItems.length})
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Items curated in your private wishlist for future acquisition.
                  </p>
                </div>

                {wishlistItems.length === 0 ? (
                  <div className="py-16 text-center">
                    <Heart className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
                    <h3 className="text-sm font-bold text-zinc-900">Your Wishlist is Empty</h3>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 mb-6">
                      Explore our collections and tap the heart icon on any piece to save it here.
                    </p>
                    <Link
                      href="/shop"
                      className="inline-flex items-center space-x-2 px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-zinc-800 transition"
                    >
                      <span>Explore Catalog</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gold" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div
                        key={item.id}
                        className="group border border-zinc-200 rounded-2xl overflow-hidden hover:shadow-lg transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-square overflow-hidden bg-zinc-100">
                            <img
                              src={item.image || '/placeholder.jpg'}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                            <button
                              onClick={() => removeFromWishlist(item.id)}
                              className="absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-white text-rose-600 rounded-full shadow-md transition"
                              title="Remove from wishlist"
                            >
                              <Heart className="w-4 h-4 fill-rose-600" />
                            </button>
                          </div>

                          <div className="p-4">
                            <Link href={`/product/${item.slug}`}>
                              <h4 className="text-xs font-semibold text-zinc-900 group-hover:text-gold transition line-clamp-1">
                                {item.name}
                              </h4>
                            </Link>
                            <p className="text-xs font-bold text-black mt-1">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 pt-0">
                          <button
                            onClick={() => {
                              addToCart({
                                productId: item.id,
                                name: item.name,
                                price: item.price,
                                image: item.image,
                                quantity: 1,
                              });
                            }}
                            className="w-full py-2 bg-black hover:bg-zinc-800 text-white text-xs font-semibold rounded-xl uppercase tracking-wider transition"
                          >
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
