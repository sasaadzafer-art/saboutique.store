import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/storefront/ProductCard';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface CategoryPageProps {
  params: { slug: string };
  searchParams: { sub?: string; sort?: string };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = params;
  const subcategorySlug = searchParams.sub;
  const sort = searchParams.sort || 'newest';

  // Handle special collections
  const isSpecial = ['new-arrivals', 'best-sellers', 'sale-discounts'].includes(slug);

  let category: any = null;
  let products: any[] = [];
  let subcategories: any[] = [];

  const where: any = { status: 'ACTIVE' };

  if (slug === 'new-arrivals') {
    where.isNewArrival = true;
    category = {
      name: 'New Arrivals',
      description: 'The latest curated luxury pieces fresh from our runway artisans and master ateliers.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    };
  } else if (slug === 'best-sellers') {
    where.isBestSeller = true;
    category = {
      name: 'Best Sellers',
      description: 'Our most coveted, highest-rated pieces embraced by clients across Pakistan and beyond.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    };
  } else if (slug === 'sale-discounts') {
    where.salePrice = { not: null };
    category = {
      name: 'Promotional Sale & Discounts',
      description: 'Exclusive limited-time markdowns on select luxury pret, timepieces and fine cosmetics.',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop',
    };
  } else {
    // Normal DB Category
    category = await prisma.category.findUnique({
      where: { slug },
      include: {
        children: { where: { isActive: true }, orderBy: { order: 'asc' } },
        parent: true,
      },
    });

    if (!category) {
      notFound();
    }

    subcategories = category.children || [];

    if (subcategorySlug) {
      where.subcategory = { slug: subcategorySlug };
    } else {
      where.OR = [
        { categoryId: category.id },
        { subcategoryId: category.id },
      ];
    }
  }

  let orderBy: any = { createdAt: 'desc' };
  if (sort === 'price-asc') orderBy = { regularPrice: 'asc' };
  if (sort === 'price-desc') orderBy = { regularPrice: 'desc' };
  if (sort === 'featured') orderBy = [{ isFeatured: 'desc' }, { createdAt: 'desc' }];

  products = await prisma.product.findMany({
    where,
    orderBy,
    include: {
      images: { orderBy: { order: 'asc' } },
      category: true,
      subcategory: true,
      variants: true,
      reviews: { select: { rating: true } },
    },
  });

  return (
    <div className="pb-16">
      {/* Category Banner */}
      <div className="relative h-64 sm:h-80 bg-black text-white flex items-center justify-center overflow-hidden">
        {category.image && (
          <img
            src={category.image}
            alt={category.name}
            className="absolute inset-0 w-full h-full object-cover filter brightness-50"
          />
        )}
        <div className="relative z-10 text-center px-4 max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold font-bold block mb-2">
            Luxury Atelier Collection
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            {category.name}
          </h1>
          {category.description && (
            <p className="mt-3 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Subcategories Tabs */}
        {subcategories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-4 border-b border-zinc-200">
            <Link
              href={`/category/${slug}`}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition ${
                !subcategorySlug
                  ? 'bg-black text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              All {category.name}
            </Link>
            {subcategories.map((sub: any) => (
              <Link
                key={sub.id}
                href={`/category/${slug}?sub=${sub.slug}`}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition ${
                  subcategorySlug === sub.slug
                    ? 'bg-black text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}

        {/* Top Filter and Count Bar */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-zinc-200">
          <p className="text-xs text-zinc-500 font-medium">
            Showing <strong className="text-zinc-900">{products.length}</strong> creations
          </p>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-zinc-500 font-medium">Sort:</span>
            <Link
              href={`/category/${slug}${subcategorySlug ? `?sub=${subcategorySlug}&` : '?'}sort=newest`}
              className={`px-2 py-1 rounded ${sort === 'newest' ? 'font-bold text-black' : 'text-zinc-500'}`}
            >
              Newest
            </Link>
            <span className="text-zinc-300">|</span>
            <Link
              href={`/category/${slug}${subcategorySlug ? `?sub=${subcategorySlug}&` : '?'}sort=price-asc`}
              className={`px-2 py-1 rounded ${sort === 'price-asc' ? 'font-bold text-black' : 'text-zinc-500'}`}
            >
              Price Low-High
            </Link>
            <span className="text-zinc-300">|</span>
            <Link
              href={`/category/${slug}${subcategorySlug ? `?sub=${subcategorySlug}&` : '?'}sort=price-desc`}
              className={`px-2 py-1 rounded ${sort === 'price-desc' ? 'font-bold text-black' : 'text-zinc-500'}`}
            >
              Price High-Low
            </Link>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-24 bg-zinc-50 rounded-2xl border border-zinc-200">
            <h3 className="text-base font-semibold text-zinc-900 mb-2">
              No products found in this category
            </h3>
            <p className="text-xs text-zinc-500 mb-6">
              Please check back soon or explore other curated categories.
            </p>
            <Link
              href="/shop"
              className="px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-zinc-800"
            >
              Browse All Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
