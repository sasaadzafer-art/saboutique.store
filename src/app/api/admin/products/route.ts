import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';
import { slugify } from '@/lib/utils';

export async function GET(req: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search')?.trim();
    const categoryId = searchParams.get('category');
    const status = searchParams.get('status');

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (status) {
      where.status = status;
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        category: { select: { id: true, name: true } },
        subcategory: { select: { id: true, name: true } },
        images: { orderBy: { order: 'asc' } },
        variants: true,
        _count: { select: { orderItems: true } },
      },
    });

    return NextResponse.json({ products });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Admin products GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();

    const {
      name,
      slug: customSlug,
      description,
      regularPrice,
      salePrice,
      brand,
      sku,
      barcode,
      stock,
      weight,
      status = 'ACTIVE',
      isFeatured = false,
      isBestSeller = false,
      isNewArrival = true,
      seoTitle,
      seoDescription,
      categoryId,
      subcategoryId,
      images = [],
      variants = [],
    } = body;

    if (!name || regularPrice === undefined || !sku || !categoryId) {
      return NextResponse.json(
        { error: 'Name, regular price, SKU, and category are required' },
        { status: 400 }
      );
    }

    // Check unique SKU
    const existingSku = await prisma.product.findUnique({ where: { sku } });
    if (existingSku) {
      return NextResponse.json({ error: 'Product SKU must be unique' }, { status: 400 });
    }

    // Generate or verify unique slug
    let generatedSlug = customSlug ? slugify(customSlug) : slugify(name);
    const existingSlug = await prisma.product.findUnique({ where: { slug: generatedSlug } });
    if (existingSlug) {
      generatedSlug = `${generatedSlug}-${Date.now().toString().slice(-4)}`;
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug: generatedSlug,
        description: description || '',
        regularPrice: parseFloat(regularPrice),
        salePrice: salePrice ? parseFloat(salePrice) : null,
        brand: brand || null,
        sku,
        barcode: barcode || null,
        stock: parseInt(stock || 0, 10),
        weight: weight || null,
        status,
        isFeatured: Boolean(isFeatured),
        isBestSeller: Boolean(isBestSeller),
        isNewArrival: Boolean(isNewArrival),
        seoTitle: seoTitle || name,
        seoDescription: seoDescription || (description ? description.slice(0, 160) : ''),
        categoryId,
        subcategoryId: subcategoryId || null,
        images: {
          create: images.map((img: any, idx: number) => ({
            url: typeof img === 'string' ? img : img.url,
            alt: typeof img === 'string' ? `${name} image ${idx + 1}` : img.alt || `${name} image`,
            order: idx,
            isPrimary: idx === 0,
          })),
        },
        variants: {
          create: variants.map((v: any) => ({
            size: v.size || null,
            color: v.color || null,
            sku: v.sku || `${sku}-${(v.size || v.color || 'V').replace(/\s+/g, '')}`,
            price: v.price ? parseFloat(v.price) : null,
            stock: parseInt(v.stock || 0, 10),
          })),
        },
      },
      include: {
        images: true,
        variants: true,
        category: true,
      },
    });

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Admin create product error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create product' }, { status: 500 });
  }
}
