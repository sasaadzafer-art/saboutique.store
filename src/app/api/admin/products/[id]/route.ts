import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin();
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        images: { orderBy: { order: 'asc' } },
        variants: true,
        category: true,
        subcategory: true,
      },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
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
      status,
      isFeatured,
      isBestSeller,
      isNewArrival,
      seoTitle,
      seoDescription,
      categoryId,
      subcategoryId,
      images,
      variants,
    } = body;

    const existingProduct = await prisma.product.findUnique({
      where: { id: params.id },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Slug check if name changed
    let updatedSlug = existingProduct.slug;
    if (customSlug && customSlug !== existingProduct.slug) {
      updatedSlug = slugify(customSlug);
      const duplicateSlug = await prisma.product.findFirst({
        where: { slug: updatedSlug, id: { not: params.id } },
      });
      if (duplicateSlug) {
        updatedSlug = `${updatedSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    // Update product & replace images & variants atomically
    const updated = await prisma.$transaction(async (tx) => {
      // Delete old images & variants if new ones provided
      if (images && Array.isArray(images)) {
        await tx.productImage.deleteMany({ where: { productId: params.id } });
      }
      if (variants && Array.isArray(variants)) {
        await tx.productVariant.deleteMany({ where: { productId: params.id } });
      }

      const prod = await tx.product.update({
        where: { id: params.id },
        data: {
          name,
          slug: updatedSlug,
          description,
          regularPrice: parseFloat(regularPrice),
          salePrice: salePrice ? parseFloat(salePrice) : null,
          brand: brand || null,
          sku,
          barcode: barcode || null,
          stock: parseInt(stock, 10),
          weight: weight || null,
          status,
          isFeatured: Boolean(isFeatured),
          isBestSeller: Boolean(isBestSeller),
          isNewArrival: Boolean(isNewArrival),
          seoTitle: seoTitle || name,
          seoDescription: seoDescription || '',
          categoryId,
          subcategoryId: subcategoryId || null,
          ...(images && Array.isArray(images)
            ? {
                images: {
                  create: images.map((img: any, idx: number) => ({
                    url: typeof img === 'string' ? img : img.url,
                    alt: typeof img === 'string' ? `${name} image` : img.alt || `${name} image`,
                    order: idx,
                    isPrimary: idx === 0,
                  })),
                },
              }
            : {}),
          ...(variants && Array.isArray(variants)
            ? {
                variants: {
                  create: variants.map((v: any) => ({
                    size: v.size || null,
                    color: v.color || null,
                    sku: v.sku || `${sku}-${(v.size || v.color || 'V').replace(/\s+/g, '')}`,
                    price: v.price ? parseFloat(v.price) : null,
                    stock: parseInt(v.stock || 0, 10),
                  })),
                },
              }
            : {}),
        },
        include: {
          images: true,
          variants: true,
          category: true,
        },
      });

      return prod;
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Update product error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin();

    await prisma.product.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Delete product error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
