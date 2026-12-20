'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Truck,
  ShieldCheck,
  LogOut,
  Sliders,
  MessageCircle,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils';
import { BRAND_LOGO, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/constants';
import AnnouncementBar from './AnnouncementBar';

export default function Header() {
  const router = useRouter();
  const { itemCount: cartCount, openCartDrawer, subtotal } = useCart();
  const { itemCount: wishlistCount, openWishlist } = useWishlist();
  const { user, logout } = useAuth();

  const [categories, setCategories] = useState<any[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ products: any[]; categories: any[] }>({
    products: [],
    categories: [],
  });
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (data.categories) setCategories(data.categories);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSearchResults({ products: [], categories: [] });
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(searchQuery.trim())}`)
        .then((res) => res.json())
        .then((data) => {
          setSearchResults(data);
          setIsSearching(false);
        })
        .catch(() => setIsSearching(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside to close search popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchFocused(false);
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-300">
      <AnnouncementBar />

      {/* Main Header Bar */}
      <div className={`border-b border-zinc-200 ${isScrolled ? 'shadow-sm' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-zinc-800 hover:text-black focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Brand Logo */}
            <div className="flex-shrink-0 text-center lg:text-left">
              <Link href="/" className="inline-flex items-center space-x-3 group">
                <img
                  src={BRAND_LOGO}
                  alt="SA Boutique & Cosmetics Logo"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-gold/50 shadow-sm group-hover:scale-105 transition"
                />
                <div className="text-left">
                  <span className="block text-xl sm:text-2xl font-serif tracking-[0.2em] uppercase font-bold text-black group-hover:text-zinc-700 transition leading-tight">
                    SA BOUTIQUE
                  </span>
                  <span className="block text-[9px] sm:text-[10px] tracking-[0.32em] uppercase text-gold font-semibold">
                    BOUTIQUE &amp; COSMETICS
                  </span>
                </div>
              </Link>
            </div>

            {/* Live Search Bar (Desktop) */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8 relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="w-full relative">
                <input
                  type="text"
                  placeholder="Search luxury couture, fragrances, watches, skincare..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-11 pr-4 py-2.5 bg-zinc-100/80 hover:bg-zinc-100 focus:bg-white text-sm text-zinc-900 rounded-full border border-zinc-300 focus:border-black focus:ring-1 focus:ring-black outline-none transition"
                />
                <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs"
                  >
                    Clear
                  </button>
                )}
              </form>

              {/* Live Search Autocomplete Dropdown */}
              {isSearchFocused && (searchQuery.trim().length >= 2 || isSearching) && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-zinc-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {isSearching ? (
                    <div className="p-6 text-center text-zinc-500 text-sm">
                      <div className="inline-block w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin mr-2" />
                      Searching luxury catalogue...
                    </div>
                  ) : searchResults.products.length === 0 && searchResults.categories.length === 0 ? (
                    <div className="p-6 text-center text-zinc-500 text-sm">
                      No results found for &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div>
                      {/* Matched Categories */}
                      {searchResults.categories.length > 0 && (
                        <div className="p-3 bg-zinc-50 border-b border-zinc-100">
                          <p className="text-xs uppercase font-semibold text-zinc-400 tracking-wider mb-2">
                            Categories
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {searchResults.categories.map((c) => (
                              <Link
                                key={c.id}
                                href={`/category/${c.slug}`}
                                onClick={() => setIsSearchFocused(false)}
                                className="text-xs bg-white border border-zinc-200 px-3 py-1.5 rounded-full hover:border-black hover:bg-black hover:text-white transition"
                              >
                                {c.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Matched Products */}
                      <div className="p-3 max-h-96 overflow-y-auto divide-y divide-zinc-100">
                        {searchResults.products.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.slug}`}
                            onClick={() => setIsSearchFocused(false)}
                            className="flex items-center space-x-3 py-2.5 px-2 hover:bg-zinc-50 rounded-lg transition group"
                          >
                            <img
                              src={p.images?.[0]?.url || '/placeholder.jpg'}
                              alt={p.name}
                              className="w-12 h-12 object-cover rounded border border-zinc-200 group-hover:scale-105 transition"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-zinc-500">{p.brand || p.category?.name}</p>
                              <p className="text-sm font-medium text-zinc-900 truncate group-hover:text-gold transition">
                                {p.name}
                              </p>
                              <div className="flex items-center space-x-2 mt-0.5">
                                <span className="text-xs font-semibold text-black">
                                  {formatPrice(p.salePrice || p.regularPrice)}
                                </span>
                                {p.salePrice && (
                                  <span className="text-xs text-zinc-400 line-through">
                                    {formatPrice(p.regularPrice)}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full ${
                                p.stock > 0
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200'
                              }`}
                            >
                              {p.stock > 0 ? 'In Stock' : 'Sold Out'}
                            </span>
                          </Link>
                        ))}
                      </div>

                      {/* View all button */}
                      <div className="p-3 bg-zinc-50 border-t border-zinc-100 text-center">
                        <button
                          type="button"
                          onClick={handleSearchSubmit}
                          className="text-xs font-semibold text-black hover:text-gold transition uppercase tracking-wider"
                        >
                          View all results for &ldquo;{searchQuery}&rdquo; →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Header Action Icons */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              {/* Account Dropdown */}
              <div className="relative group">
                <Link
                  href={user ? '/account' : '/account/login'}
                  className="flex items-center space-x-1.5 p-1 text-zinc-800 hover:text-black transition"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden xl:inline text-xs font-medium uppercase tracking-wider">
                    {user ? user.name.split(' ')[0] : 'Sign In'}
                  </span>
                </Link>

                {/* Account Popover */}
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-zinc-200 py-2 hidden group-hover:block z-50">
                  {user ? (
                    <>
                      <div className="px-4 py-2 border-b border-zinc-100">
                        <p className="text-xs text-zinc-500">Signed in as</p>
                        <p className="text-sm font-semibold text-zinc-900 truncate">{user.name}</p>
                        <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                      </div>
                      {user.role === 'ADMIN' && (
                        <Link
                          href="/admin"
                          className="flex items-center px-4 py-2 text-xs font-semibold text-gold-dark hover:bg-amber-50"
                        >
                          <Sliders className="w-4 h-4 mr-2 text-gold" />
                          Admin Dashboard
                        </Link>
                      )}
                      <Link
                        href="/account"
                        className="flex items-center px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50"
                      >
                        <User className="w-4 h-4 mr-2 text-zinc-400" />
                        My Profile & Orders
                      </Link>
                      <Link
                        href="/track-order"
                        className="flex items-center px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50"
                      >
                        <Truck className="w-4 h-4 mr-2 text-zinc-400" />
                        Track Order
                      </Link>
                      <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 text-left border-t border-zinc-100"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="p-3 border-b border-zinc-100">
                        <Link
                          href="/account/login"
                          className="block w-full py-2 bg-black text-white text-center text-xs font-semibold rounded-lg hover:bg-zinc-800 transition tracking-wider uppercase"
                        >
                          Sign In
                        </Link>
                        <p className="text-[11px] text-zinc-500 text-center mt-2">
                          New to SA BOUTIQUE?{' '}
                          <Link href="/account/register" className="text-gold font-medium hover:underline">
                            Register
                          </Link>
                        </p>
                      </div>
                      <Link
                        href="/admin/login"
                        className="flex items-center px-4 py-2 text-xs text-zinc-600 hover:bg-zinc-50"
                      >
                        <ShieldCheck className="w-4 h-4 mr-2 text-zinc-400" />
                        Staff Admin Portal
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={openWishlist}
                className="relative p-1 text-zinc-800 hover:text-black transition"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={openCartDrawer}
                className="flex items-center space-x-2 py-1.5 px-3 bg-black text-white rounded-full hover:bg-zinc-800 transition shadow-sm group"
                aria-label="Shopping Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-gold group-hover:scale-110 transition" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-white text-black text-[10px] font-extrabold rounded-full flex items-center justify-center border border-black">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline text-xs font-semibold tracking-wider">
                  {cartCount > 0 ? formatPrice(subtotal) : 'Cart'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation Menu (Desktop) */}
      <nav className="hidden lg:block border-b border-zinc-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-center space-x-8 text-xs font-semibold uppercase tracking-widest text-zinc-800 py-3">
            <li>
              <Link href="/shop" className="hover:text-gold transition py-1">
                Shop All
              </Link>
            </li>

            {/* Dynamic Main Categories */}
            {categories.slice(0, 9).map((cat) => (
              <li key={cat.id} className="relative group">
                <Link
                  href={`/category/${cat.slug}`}
                  className="flex items-center space-x-1 hover:text-gold transition py-1"
                >
                  <span>{cat.name}</span>
                  {cat.children && cat.children.length > 0 && (
                    <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition duration-200" />
                  )}
                </Link>

                {/* Subcategories Dropdown */}
                {cat.children && cat.children.length > 0 && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-zinc-200 py-2 hidden group-hover:block z-50">
                    <div className="px-3 py-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 mb-1">
                      {cat.name} Collections
                    </div>
                    {cat.children.map((sub: any) => (
                      <Link
                        key={sub.id}
                        href={`/category/${sub.slug}`}
                        className="block px-4 py-2 text-xs normal-case text-zinc-700 hover:text-black hover:bg-zinc-50 transition"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}

            {/* Quick Links for Winter Collection, New Arrivals, Best Sellers, Sale */}
            <li>
              <Link
                href="/category/womens-clothing-unstitched-winter-suits"
                className="text-sky-700 font-bold hover:text-gold transition py-1"
              >
                Winter Collection
              </Link>
            </li>
            <li>
              <Link href="/category/new-arrivals" className="text-zinc-800 hover:text-gold transition py-1">
                New In
              </Link>
            </li>
            <li>
              <Link href="/category/best-sellers" className="text-zinc-800 hover:text-gold transition py-1">
                Best Sellers
              </Link>
            </li>
            <li>
              <Link href="/category/sale-discounts" className="text-rose-600 font-bold hover:text-rose-700 transition py-1">
                Sale %
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Slide-Out Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl z-50 overflow-y-auto flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="p-4 border-b border-zinc-200 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <img
                    src={BRAND_LOGO}
                    alt="SA Boutique & Cosmetics"
                    className="w-10 h-10 rounded-lg object-cover border border-gold/50"
                  />
                  <div>
                    <span className="block text-base font-serif font-bold tracking-widest leading-tight">
                      SA BOUTIQUE
                    </span>
                    <span className="block text-[9px] tracking-widest text-gold uppercase">
                      Boutique &amp; Cosmetics
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full text-zinc-500 hover:text-black"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="p-4 border-b border-zinc-100">
                <form
                  onSubmit={(e) => {
                    handleSearchSubmit(e);
                    setIsMobileMenuOpen(false);
                  }}
                  className="relative"
                >
                  <input
                    type="text"
                    placeholder="Search catalogue..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-zinc-100 text-sm rounded-lg border border-zinc-300 focus:outline-none focus:border-black"
                  />
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </form>
              </div>

              {/* Categories list */}
              <div className="py-2">
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-zinc-900 hover:bg-zinc-50"
                >
                  Shop All Collections
                </Link>

                <div className="px-5 py-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  Categories
                </div>

                {categories.map((cat) => (
                  <div key={cat.id} className="border-b border-zinc-50">
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-5 py-2 text-sm text-zinc-800 hover:bg-zinc-50 hover:text-gold"
                    >
                      {cat.name}
                    </Link>
                  </div>
                ))}

                <div className="px-5 py-2 mt-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  Curations
                </div>
                <Link
                  href="/category/womens-clothing-unstitched-winter-suits"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-50"
                >
                  ❄️ Winter Collection
                </Link>
                <Link
                  href="/category/new-arrivals"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
                >
                  ✨ New Arrivals
                </Link>
                <Link
                  href="/category/best-sellers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
                >
                  👑 Best Sellers
                </Link>
                <Link
                  href="/category/sale-discounts"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
                >
                  🔥 Special Offers &amp; Sale
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
                <Link
                  href="/track-order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-5 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                >
                  📦 Track Order
                </Link>
              </div>
            </div>

            {/* Bottom auth */}
            <div className="p-4 border-t border-zinc-200 bg-zinc-50">
              {user ? (
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">Signed in as {user.name}</p>
                  <Link
                    href="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full py-2 bg-black text-white text-center text-xs font-semibold rounded-lg"
                  >
                    My Account
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/account/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-2 bg-black text-white text-center text-xs font-semibold rounded-lg"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/account/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-2 bg-white border border-zinc-300 text-black text-center text-xs font-semibold rounded-lg"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
