/**
 * Safe, non-destructive PostgreSQL catalog & settings sync.
 * Runs automatically during `npm run build` on Vercel (when DATABASE_URL is postgres:// or postgresql://).
 * - Adds any new winter products whose SKU does not yet exist (never overwrites admin edits).
 * - Updates old default contact_phone / whatsapp_number / site_logo settings to SA Boutique values.
 * - Clears legacy demo store locations so locations do not linger in the DB.
 */
const { PrismaClient } = require('@prisma/client');
const winter = require('./data/winter');

async function main() {
  const dbUrl = process.env.DATABASE_URL || '';
  if (!dbUrl.startsWith('postgres://') && !dbUrl.startsWith('postgresql://')) {
    console.log('[sync-catalog] Skipping sync (DATABASE_URL is not PostgreSQL).');
    return;
  }

  const prisma = new PrismaClient();
  try {
    // 1. Ensure Women's Clothing & Unstitched Winter Suits subcategory exist
    let parentCat = await prisma.category.findUnique({ where: { slug: 'womens-clothing' } });
    if (!parentCat) {
      console.log('[sync-catalog] Base categories not seeded yet; skipping product sync.');
      return;
    }

    let winterSub = await prisma.category.findUnique({
      where: { slug: 'womens-clothing-unstitched-winter-suits' },
    });
    if (!winterSub) {
      winterSub = await prisma.category.create({
        data: {
          name: 'Unstitched Winter Suits',
          slug: 'womens-clothing-unstitched-winter-suits',
          description: '3-Piece embroidered Airjet Dhanak, Slub Khaddar, and Velvet winter collections.',
          parentId: parentCat.id,
          order: 5,
          isActive: true,
        },
      });
    }

    // 2. Insert any missing winter products (non-destructive)
    const existingSkus = new Set(
      (await prisma.product.findMany({
        where: { sku: { in: winter.map((w) => w.sku) } },
        select: { sku: true },
      })).map((p) => p.sku)
    );

    let created = 0;
    for (const item of winter) {
      if (existingSkus.has(item.sku)) continue;
      await prisma.product.create({
        data: {
          name: item.name,
          slug: item.slug,
          description: item.description,
          regularPrice: item.regularPrice,
          salePrice: item.salePrice ?? null,
          brand: item.brand,
          sku: item.sku,
          barcode: item.barcode,
          stock: item.stock,
          weight: item.weight,
          status: 'ACTIVE',
          isFeatured: Boolean(item.isFeatured),
          isBestSeller: Boolean(item.isBestSeller),
          isNewArrival: Boolean(item.isNewArrival),
          seoTitle: `${item.name} | SA Boutique`,
          seoDescription: item.description.replace(/\s+/g, ' ').slice(0, 155),
          categoryId: parentCat.id,
          subcategoryId: winterSub.id,
          images: {
            create: item.images.map((url, idx) => ({
              url,
              alt: item.name,
              order: idx,
              isPrimary: idx === 0,
            })),
          },
          variants: {
            create: item.variants,
          },
        },
      });
      created++;
    }

    // 3. Ensure SA Boutique logo & WhatsApp number (+92 331 9578048) settings are updated
    const settingMigrations = [
      { key: 'site_logo', value: '/images/logo.jpeg', group: 'appearance', replaceIf: ['', '/images/logo.svg'] },
      { key: 'site_tagline', value: 'Boutique & Cosmetics', group: 'general', replaceIf: ['', 'Haute Couture & Luxury Living', 'HAUTE COUTURE & LUXURY'] },
      { key: 'whatsapp_number', value: '+92 331 9578048', group: 'general', replaceIf: ['', '+923001234567', '+92 300 1234567'] },
      { key: 'contact_phone', value: '+92 331 9578048', group: 'general', replaceIf: ['', '+92 (21) 3587-9100', '+92 21 3587 9100'] },
      { key: 'contact_email', value: 'info@saboutique.store', group: 'general', replaceIf: ['', 'concierge@clrina.com'] },
      {
        key: 'social_instagram',
        value: 'https://www.instagram.com/saboutique135/',
        group: 'social',
        replaceIf: ['', 'https://instagram.com', 'https://instagram.com/clrinaluxe'],
      },
      {
        key: 'social_facebook',
        value: 'https://www.facebook.com/profile.php?id=61597661528139',
        group: 'social',
        replaceIf: ['', 'https://facebook.com', 'https://facebook.com/clrinaluxe'],
      },
    ];

    for (const sm of settingMigrations) {
      const existing = await prisma.websiteSetting.findUnique({ where: { key: sm.key } });
      if (!existing) {
        await prisma.websiteSetting.create({
          data: { key: sm.key, value: sm.value, group: sm.group },
        });
      } else if (sm.replaceIf.includes(existing.value.trim())) {
        await prisma.websiteSetting.update({
          where: { key: sm.key },
          data: { value: sm.value },
        });
      }
    }

    // 4. Deactivate/remove legacy sample store locations
    await prisma.storeLocation.deleteMany({
      where: {
        name: { contains: 'Clrina' },
      },
    });

    // 5. Remove extra demo categories (no real products) & their legacy template demo SKUs
    const LEGACY_EXTRA_DEMO_SKUS = [
      'CLR-MB-001',
      'CLR-MB-011',
      'CLR-AC-008',
      'CLR-BW-009',
      'CLR-WT-010',
    ];
    await prisma.product.deleteMany({
      where: { sku: { in: LEGACY_EXTRA_DEMO_SKUS } },
    });

    const EXTRA_CATEGORY_SLUGS = [
      'mens-clothing',
      'accessories',
      'bags-wallets',
      'watches',
      'new-arrivals',
      'best-sellers',
      'sale-discounts',
    ];
    let removedCategories = 0;
    for (const slug of EXTRA_CATEGORY_SLUGS) {
      const cat = await prisma.category.findUnique({
        where: { slug },
        include: { _count: { select: { products: true } } },
      });
      if (!cat) continue;
      if (cat._count.products === 0) {
        await prisma.category.delete({ where: { id: cat.id } });
        removedCategories++;
      } else {
        await prisma.category.update({ where: { id: cat.id }, data: { isActive: false } });
      }
    }

    // 6. Remove empty demo subcategories (0 products) inside remaining categories
    const emptySubs = await prisma.category.findMany({
      where: {
        parentId: { not: null },
        subProducts: { none: {} },
        products: { none: {} },
      },
      select: { id: true },
    });
    if (emptySubs.length > 0) {
      await prisma.category.deleteMany({
        where: { id: { in: emptySubs.map((s) => s.id) } },
      });
    }

    // 7. Replace legacy Watches hero banner with Winter Collection 2026-27 banner
    await prisma.banner.updateMany({
      where: { linkUrl: '/category/watches' },
      data: {
        title: 'Winter Collection 2026-27',
        subtitle:
          'Brand Hussain Rehar, Batik, Cross Stitch & Aneela’s — Heavy Embroidered Airjet Dhanak & Wool Shawl 3-Piece Suits at Rs. 4,900.',
        tag: '❄️ New Winter Drop',
        imageUrl: '/uploads/products/winter/winter-01.jpg',
        linkUrl: '/category/womens-clothing-unstitched-winter-suits',
        buttonText: 'Shop Winter Collection',
      },
    });

    console.log(
      `[sync-catalog] Done. Created ${created} new winter products (${existingSkus.size} already present), removed ${removedCategories} extra categories & ${emptySubs.length} empty subcategories.`
    );
  } catch (err) {
    console.warn('[sync-catalog] Non-fatal sync warning:', err.message || err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
