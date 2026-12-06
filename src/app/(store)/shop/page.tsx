'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, SlidersHorizontal, ArrowUpDown, X, Check } from 'lucide-react';
import ProductCard from '@/components/storefront/ProductCard';
import { formatPrice } from '@/lib/utils';

function ShopContent() {
  const searchParams = useSearchParams();
  const searchParam = searchParams.get('search') || '';
  const filterParam = searchParams.get('filter') || '';

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSort, setSelectedSort] = useState<string>('newest');
  const [filterType, setFilterType] = useState<string>(filterParam);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync with searchParams
  useEffect(() => {
    if (filterParam) setFilterType(filterParam);
  }, [filterParam]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [searchParam, selectedCategory, selectedSort, filterType, inStockOnly, minPrice, maxPrice]);

  // Fetch Categories
  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (data.categories) setCategories(data.categories);
      })
      .catch(() => {});
  }, []);

  // Fetch Products with filters
  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams();
    if (searchParam) query.set('search', searchParam);
    if (selectedCategory) query.set('category', selectedCategory);
    if (selectedSort) query.set('sort', selectedSort);
    if (filterType) query.set('filter', filterType);
    if (inStockOnly) query.set('inStock', 'true');
    if (minPrice) query.set('minPrice', minPrice);
    if (maxPrice) query.set('maxPrice', maxPrice);
    query.set('page', String(page));
    query.set('limit', '24');

    fetch(`/api/products?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setProducts(data.products);
        if (data.pagination) {
          setTotalProducts(data.pagination.total || 0);
          setTotalPages(data.pagination.totalPages || 1);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [searchParam, selectedCategory, selectedSort, filterType, inStockOnly, minPrice, maxPrice, page]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSort('newest');
    setFilterType('');
    setInStockOnly(false);
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(selectedCategory) ||
    Boolean(filterType) ||
    inStockOnly ||
    Boolean(minPrice) ||
    Boolean(maxPrice);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Title & Breadcrumbs */}
      <div className="border-b border-zinc-200 pb-6 mb-8">
        <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
          Exclusive Catalog
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-zinc-900 mt-1">
          {searchParam
            ? `Search Results for "${searchParam}"`
            : filterType === 'sale'
            ? 'Special Sale & Discounts'
            : filterType === 'new'
            ? 'New Arrivals'
            : filterType === 'bestseller'
            ? 'Best Selling Pieces'
            : 'All Luxury Collections'}
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Showing {products.length} of {totalProducts || products.length}{' '}
          {(totalProducts || products.length) === 1 ? 'masterpiece' : 'masterpieces'}
        </p>
      </div>

      {/* Main Grid: Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6 pr-6 border-r border-zinc-200 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-black flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gold" />
              <span>Filters</span>
            </h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-rose-600 hover:underline font-medium"
              >
                Reset All
              </button>
            )}
          </div>

          {/* Curated Tags */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
              Curated Collections
            </label>
            <div className="flex flex-col space-y-1 text-xs">
              <button
                onClick={() => setFilterType(filterType === 'featured' ? '' : 'featured')}
                className={`text-left py-1.5 px-3 rounded-lg flex items-center justify-between transition ${
                  filterType === 'featured'
                    ? 'bg-black text-white font-semibold'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <span>✨ Featured Pieces</span>
                {filterType === 'featured' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setFilterType(filterType === 'bestseller' ? '' : 'bestseller')}
                className={`text-left py-1.5 px-3 rounded-lg flex items-center justify-between transition ${
                  filterType === 'bestseller'
                    ? 'bg-black text-white font-semibold'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <span>👑 Best Sellers</span>
                {filterType === 'bestseller' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setFilterType(filterType === 'new' ? '' : 'new')}
                className={`text-left py-1.5 px-3 rounded-lg flex items-center justify-between transition ${
                  filterType === 'new'
                    ? 'bg-black text-white font-semibold'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <span>🔥 New Arrivals</span>
                {filterType === 'new' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setFilterType(filterType === 'sale' ? '' : 'sale')}
                className={`text-left py-1.5 px-3 rounded-lg flex items-center justify-between transition ${
                  filterType === 'sale'
                    ? 'bg-rose-600 text-white font-semibold'
                    : 'text-rose-600 hover:bg-rose-50'
                }`}
              >
                <span>🏷️ Special Markdowns</span>
                {filterType === 'sale' && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-2 pt-4 border-t border-zinc-100">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
              Categories
            </label>
            <div className="max-h-60 overflow-y-auto space-y-1 text-xs pr-1">
              <button
                onClick={() => setSelectedCategory('')}
                className={`w-full text-left py-1.5 px-3 rounded-lg transition ${
                  selectedCategory === ''
                    ? 'bg-zinc-900 text-white font-semibold'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                  className={`w-full text-left py-1.5 px-3 rounded-lg flex items-center justify-between transition ${
                    selectedCategory === cat.slug
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10px] opacity-70">
                    {cat._count?.products || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2 pt-4 border-t border-zinc-100">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
              Price Range (PKR)
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                type="number"
                placeholder="Min Rs."
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none focus:border-black"
              />
              <input
                type="number"
                placeholder="Max Rs."
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Stock Availability */}
          <div className="pt-4 border-t border-zinc-100">
            <label className="flex items-center space-x-2 cursor-pointer text-xs font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-zinc-300 text-black focus:ring-black"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Products Grid Content Area */}
        <div className="lg:col-span-3">
          {/* Top Sort & Mobile Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-200">
            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2 bg-zinc-100 border border-zinc-300 rounded-lg text-xs font-semibold flex items-center space-x-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-gold" />
              <span>Filter ({products.length})</span>
            </button>

            {/* Active filter badges */}
            <div className="flex flex-wrap gap-2 text-xs">
              {selectedCategory && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('')} className="ml-1 text-zinc-400 hover:text-black">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filterType && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800">
                  Filter: {filterType}
                  <button onClick={() => setFilterType('')} className="ml-1 text-zinc-400 hover:text-black">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center space-x-2 text-xs ml-auto">
              <span className="text-zinc-500 font-medium">Sort by:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="py-1.5 px-3 bg-white border border-zinc-300 rounded-lg font-medium text-zinc-900 focus:outline-none focus:border-black"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="featured">Featured First</option>
                <option value="best-seller">Best Sellers First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Listing */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-zinc-100 rounded-xl aspect-[3/4] animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-zinc-50 rounded-2xl border border-zinc-200">
              <h3 className="text-lg font-semibold text-zinc-900 mb-1">No products found</h3>
              <p className="text-xs text-zinc-500 mb-6">
                Try loosening your filters or searching for something else.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-zinc-800"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={page === 1}
                    className="px-4 py-2 rounded-lg border border-zinc-300 text-xs font-semibold text-zinc-800 hover:border-black disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                    <button
                      key={pNum}
                      onClick={() => {
                        setPage(pNum);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-9 h-9 rounded-lg text-xs font-bold transition ${
                        page === pNum
                          ? 'bg-black text-white'
                          : 'bg-white border border-zinc-300 text-zinc-700 hover:border-black'
                      }`}
                    >
                      {pNum}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={page === totalPages}
                    className="px-4 py-2 rounded-lg border border-zinc-300 text-xs font-semibold text-zinc-800 hover:border-black disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Slide-out Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-4">
                <h3 className="font-bold text-sm uppercase tracking-wider">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="text-zinc-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-2 mb-6">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Category
                </label>
                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => {
                      setSelectedCategory('');
                      setIsMobileFilterOpen(false);
                    }}
                    className={`block w-full text-left py-1.5 px-3 rounded-lg ${
                      !selectedCategory ? 'bg-black text-white' : 'hover:bg-zinc-100'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCategory(c.slug);
                        setIsMobileFilterOpen(false);
                      }}
                      className={`block w-full text-left py-1.5 px-3 rounded-lg ${
                        selectedCategory === c.slug ? 'bg-black text-white' : 'hover:bg-zinc-100'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Boutique Catalogue...</p>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
