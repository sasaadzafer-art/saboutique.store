import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Flame, Award, ShieldCheck, Clock } from 'lucide-react';
import HeroSlider from '@/components/storefront/HeroSlider';
import ProductCard from '@/components/storefront/ProductCard';
import prisma from '@/lib/prisma';

// Revalidate or dynamic
export const dynamic = 'force-dynamic';

async function getHomepageData() {
  const [categories, winterProducts, featuredProducts, bestSellers, newArrivals, saleProducts] = await Promise.all([
    prisma.category.findMany({
      where: { parentId: null, isActive: true },
      orderBy: { order: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    }),
    prisma.product.findMany({
      where: {
        status: 'ACTIVE',
        subcategory: { slug: 'womens-clothing-unstitched-winter-suits' },
      },
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.product.findMany({
      where: { isFeatured: true, status: 'ACTIVE' },
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.product.findMany({
      where: { isBestSeller: true, status: 'ACTIVE' },
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.product.findMany({
      where: { isNewArrival: true, status: 'ACTIVE' },
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.product.findMany({
      where: { salePrice: { not: null }, status: 'ACTIVE' },
      take: 4,
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { order: 'asc' } },
        category: true,
        variants: true,
        reviews: { select: { rating: true } },
      },
    }),
  ]);

  return {
    categories,
    winterProducts,
    featuredProducts,
    bestSellers,
    newArrivals,
    saleProducts,
  };
}

export default async function HomePage() {
  const { categories, winterProducts, featuredProducts, bestSellers, newArrivals, saleProducts } = await getHomepageData();

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. Hero Banner Carousel */}
      <HeroSlider />

      {/* 2. Shop by Category Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
              Curated Universes
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 tracking-tight">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="mt-2 sm:mt-0 text-xs font-semibold uppercase tracking-wider text-black hover:text-gold flex items-center space-x-1 group transition"
          >
            <span>Explore All {categories.length} Categories</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group flex flex-col items-center text-center p-3 rounded-2xl bg-zinc-50/70 hover:bg-white border border-zinc-200/80 hover:border-gold hover:shadow-xl transition-all duration-300"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-3 border-2 border-transparent group-hover:border-gold transition p-0.5">
                <img
                  src={cat.image || '/placeholder.jpg'}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-gold transition line-clamp-1">
                {cat.name}
              </h3>
              <span className="text-[11px] text-zinc-400 mt-0.5">
                {cat._count?.products || 0} Products
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2.5 Winter Collection Spotlight */}
      {winterProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
                ❄️ New Season Drop — Dhanak, Khaddar &amp; Wool Shawls
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 tracking-tight">
                Winter Collection 2026-27
              </h2>
            </div>
            <Link
              href="/category/womens-clothing-unstitched-winter-suits"
              className="mt-2 sm:mt-0 text-xs font-semibold uppercase tracking-wider text-black hover:text-gold flex items-center space-x-1 group transition"
            >
              <span>View All Winter Suits</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {winterProducts.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </section>
      )}

      {/* 3. Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
                Atelier Highlights
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 tracking-tight flex items-center space-x-2">
                <span>Featured Masterpieces</span>
                <Sparkles className="w-5 h-5 text-gold" />
              </h2>
            </div>
            <Link
              href="/shop?filter=featured"
              className="mt-2 sm:mt-0 text-xs font-semibold uppercase tracking-wider text-black hover:text-gold flex items-center space-x-1 group transition"
            >
              <span>View All Featured</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Luxury Promotional Split Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-black text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-8 sm:p-14 lg:p-16 space-y-6 z-10">
              <span className="inline-block px-3 py-1 bg-gold text-black text-[11px] font-bold uppercase tracking-widest rounded-full">
                Limited Seasonal Privilege
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
                Pure Taif Rose & Rare Dehn Al Oud
              </h2>
              <p className="text-sm text-zinc-300 font-light leading-relaxed max-w-md">
                Hand-harvested at dawn in Taif and steam-distilled using ancient methods.
                Enjoy our exclusive fragrance discovery sets with complimentary gift packaging.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/category/oils-fragrances"
                  className="px-8 py-3.5 bg-gold hover:bg-gold-light text-black text-xs font-bold uppercase tracking-wider rounded-full shadow-lg transition"
                >
                  Explore Fragrances
                </Link>
                <Link
                  href="/shop"
                  className="px-8 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 text-xs font-bold uppercase tracking-wider rounded-full transition"
                >
                  View Catalog
                </Link>
              </div>
            </div>

            <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"
                alt="Luxury Fragrance"
                className="w-full h-full object-cover object-center filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best Selling Products */}
      {bestSellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
                Connoisseur Favorites
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 tracking-tight flex items-center space-x-2">
                <span>Best Selling Collection</span>
                <Award className="w-5 h-5 text-gold" />
              </h2>
            </div>
            <Link
              href="/category/best-sellers"
              className="mt-2 sm:mt-0 text-xs font-semibold uppercase tracking-wider text-black hover:text-gold flex items-center space-x-1 group transition"
            >
              <span>View All Best Sellers</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </section>
      )}

      {/* 6. New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-1">
                Fresh From The Runway
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 tracking-tight flex items-center space-x-2">
                <span>New Arrivals</span>
                <Flame className="w-5 h-5 text-rose-500" />
              </h2>
            </div>
            <Link
              href="/category/new-arrivals"
              className="mt-2 sm:mt-0 text-xs font-semibold uppercase tracking-wider text-black hover:text-gold flex items-center space-x-1 group transition"
            >
              <span>View All New Arrivals</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </section>
      )}

      {/* 7. Special Offers & Sale Section */}
      {saleProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 text-white border border-zinc-800 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-zinc-800">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-400 block mb-1">
                  Exclusive Markdowns
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  Promotional Sale & Discounts
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Up to 30% off winter suits, cosmetics, skincare and footwear.
                </p>
              </div>

              <div className="mt-4 md:mt-0">
                <Link
                  href="/category/sale-discounts"
                  className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider rounded-full transition inline-flex items-center space-x-2"
                >
                  <span>Shop The Full Sale</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product as any} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
