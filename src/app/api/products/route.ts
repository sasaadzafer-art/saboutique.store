import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search')?.trim();
    const categorySlug = searchParams.get('category');
    const subcategorySlug = searchParams.get('subcategory');
    const sort = searchParams.get('sort') || 'newest';
    const filter = searchParams.get('filter'); // 'featured', 'bestseller', 'sale', 'new'
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const inStock = searchParams.get('inStock') === 'true';
    const limit = parseInt(searchParams.get('limit') || '24', 10);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const skip = (page - 1) * limit;

    const where: any = {
      status: 'ACTIVE',
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categorySlug) {
      // Check if it's "sale-discounts"
      if (categorySlug === 'sale-discounts') {
        where.salePrice = { not: null };
      } else if (categorySlug === 'best-sellers') {
        where.isBestSeller = true;
      } else if (categorySlug === 'new-arrivals') {
        where.isNewArrival = true;
      } else {
        where.category = { slug: categorySlug };
      }
    }

    if (subcategorySlug) {
      where.subcategory = { slug: subcategorySlug };
    }

    if (filter === 'featured') {
      where.isFeatured = true;
    } else if (filter === 'bestseller') {
      where.isBestSeller = true;
    } else if (filter === 'new') {
      where.isNewArrival = true;
    } else if (filter === 'sale') {
      where.salePrice = { not: null };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.regularPrice = {};
      if (minPrice !== undefined) where.regularPrice.gte = minPrice;
      if (maxPrice !== undefined) where.regularPrice.lte = maxPrice;
    }

    if (inStock) {
      where.stock = { gt: 0 };
    }

    let orderBy: any = { createdAt: 'desc' };
    if (sort === 'price-asc') {
      orderBy = { regularPrice: 'asc' };
    } else if (sort === 'price-desc') {
      orderBy = { regularPrice: 'desc' };
    } else if (sort === 'featured') {
      orderBy = [{ isFeatured: 'desc' }, { createdAt: 'desc' }];
    } else if (sort === 'best-seller') {
      orderBy = [{ isBestSeller: 'desc' }, { createdAt: 'desc' }];
    }

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          images: { orderBy: { order: 'asc' } },
          category: { select: { id: true, name: true, slug: true } },
          subcategory: { select: { id: true, name: true, slug: true } },
          variants: true,
          reviews: { select: { rating: true } },
        },
      }),
    ]);

    // Format products with average rating
    const formattedProducts = products.map((p) => {
      const avgRating =
        p.reviews.length > 0
          ? p.reviews.reduce((acc, r) => acc + r.rating, 0) / p.reviews.length
          : 5;
      return {
        ...p,
        rating: Math.round(avgRating * 10) / 10,
        reviewCount: p.reviews.length,
      };
    });

    return NextResponse.json({
      products: formattedProducts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Products GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
