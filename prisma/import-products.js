const { PrismaClient } = require('@prisma/client');
const shoes = require('./data/shoes');
const clothes = require('./data/clothes');
const cosmetics = require('./data/cosmetics');
const winter = require('./data/winter');

const prisma = new PrismaClient();

const REQUIRED_SUBCATEGORIES = [
  {
    parentSlug: 'womens-clothing',
    slug: 'womens-clothing-unstitched-winter-suits',
    name: 'Unstitched Winter Suits',
    description: '3-Piece embroidered Airjet Dhanak and Airjet Khaddar winter collections.',
    order: 5,
  },
  {
    parentSlug: 'cosmetics-makeup',
    slug: 'cosmetics-makeup-mascaras-eyeliners',
    name: 'Mascaras & Eyeliners',
    description: 'Waterproof volumizing mascaras, precision felt-tip liners, and kohl pencils.',
    order: 5,
  },
  {
    parentSlug: 'cosmetics-makeup',
    slug: 'cosmetics-makeup-lip-care',
    name: 'Lip Balms & Lip Care',
    description: 'Hydrating lip balms, crystal jelly tints, and UV protective lip sticks.',
    order: 6,
  },
  {
    parentSlug: 'cosmetics-makeup',
    slug: 'cosmetics-makeup-nail-lash-care',
    name: 'Nails & False Lashes',
    description: 'Press-on artificial nail kits, nail polishes, 3D lashes, and adhesives.',
    order: 7,
  },
  {
    parentSlug: 'cosmetics-makeup',
    slug: 'cosmetics-makeup-tools-sprays',
    name: 'Brushes & Setting Sprays',
    description: 'Makeup brush sets and hydrating long-wear fixing sprays.',
    order: 8,
  },
  {
    parentSlug: 'skincare',
    slug: 'skincare-whitening-creams',
    name: 'Whitening & Face Creams',
    description: 'Brightening, fade-spot, and hydra-repair creams with Arbutin & Niacinamide.',
    order: 5,
  },
  {
    parentSlug: 'skincare',
    slug: 'skincare-hand-foot-care',
    name: 'Hand & Foot Care',
    description: 'Deep moisture repair treatments for dry hands and cracked heels.',
    order: 6,
  },
  {
    parentSlug: 'oils-fragrances',
    slug: 'oils-fragrances-roll-on-deodorants',
    name: 'Roll-On Deodorants',
    description: '48h and 72h anti-perspirant roll-on deodorants for men and women.',
    order: 5,
  },
];

async function ensureCategories() {
  const existing = await prisma.category.findMany();
  const bySlug = Object.fromEntries(existing.map((c) => [c.slug, c]));

  for (const sub of REQUIRED_SUBCATEGORIES) {
    if (bySlug[sub.slug]) continue;
    const parent = bySlug[sub.parentSlug];
    if (!parent) {
      throw new Error(`Parent category missing: ${sub.parentSlug}`);
    }
    const created = await prisma.category.create({
      data: {
        name: sub.name,
        slug: sub.slug,
        description: sub.description,
        parentId: parent.id,
        order: sub.order,
        isActive: true,
      },
    });
    bySlug[created.slug] = created;
  }

  return bySlug;
}

async function upsertProduct(item, categoryMap) {
  const category = categoryMap[item.categorySlug];
  const subcategory = item.subCategorySlug ? categoryMap[item.subCategorySlug] : null;

  if (!category) {
    throw new Error(`Missing category ${item.categorySlug} for ${item.sku}`);
  }

  const baseData = {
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
    categoryId: category.id,
    subcategoryId: subcategory ? subcategory.id : null,
  };

  const existing = await prisma.product.findUnique({ where: { sku: item.sku } });

  if (existing) {
    await prisma.productImage.deleteMany({ where: { productId: existing.id } });
    await prisma.productVariant.deleteMany({ where: { productId: existing.id } });
    await prisma.product.update({
      where: { id: existing.id },
      data: {
        ...baseData,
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
    return 'updated';
  }

  await prisma.product.create({
    data: {
      ...baseData,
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
  return 'created';
}

async function main() {
  const categoryMap = await ensureCategories();
  const allProducts = [...shoes, ...clothes, ...cosmetics, ...winter];

  let created = 0;
  let updated = 0;

  for (const item of allProducts) {
    const result = await upsertProduct(item, categoryMap);
    if (result === 'created') created++;
    else updated++;
  }

  const totalProducts = await prisma.product.count();
  const counts = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: 'asc' },
    include: { _count: { select: { products: true } } },
  });

  console.log(`Import complete: ${created} created, ${updated} updated (batch: ${allProducts.length}).`);
  console.log(`Total products in database: ${totalProducts}`);
  for (const c of counts) {
    if (c._count.products > 0) {
      console.log(`  - ${c.name} (${c.slug}): ${c._count.products}`);
    }
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
