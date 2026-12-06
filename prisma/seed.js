const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing data...');
  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.storeLocation.deleteMany();
  await prisma.banner.deleteMany();
  await prisma.websiteSetting.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding users...');
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      name: 'Super Administrator',
      email: 'admin@clrina.com',
      password: adminPassword,
      role: 'ADMIN',
      phone: '+92 300 1234567',
      address: 'Clrina Flagship Tower, Clifton',
      city: 'Karachi',
      postalCode: '75600',
    },
  });

  const customerPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.user.create({
    data: {
      name: 'Ayesha Khan',
      email: 'customer@example.com',
      password: customerPassword,
      role: 'CUSTOMER',
      phone: '+92 321 9876543',
      address: 'Apartment 4B, Creek Vistas, Phase 8, DHA',
      city: 'Karachi',
      postalCode: '75500',
    },
  });

  console.log('Seeding categories...');
  const categoryDefs = [
    {
      name: "Men's Clothing",
      slug: "mens-clothing",
      description: "Sophisticated tailoring, premium fabrics, casual wear and evening attire for modern gentlemen.",
      image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Formal Shirts", "Casual Tees", "Bespoke Suits", "Winter Jackets"],
    },
    {
      name: "Women's Clothing",
      slug: "womens-clothing",
      description: "Opulent pret, artisanal embroideries, luxury silks and contemporary silhouettes.",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Luxury Pret", "Embroidered Kurtis", "Evening Gowns", "Modest Abayas"],
    },
    {
      name: "Shoes & Footwear",
      slug: "shoes-footwear",
      description: "Handcrafted Italian leather loafers, sleek heels, formal dress shoes and designer sneakers.",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Leather Loafers", "Designer Sneakers", "High Heels", "Formal Oxfords"],
    },
    {
      name: "Cosmetics & Makeup",
      slug: "cosmetics-makeup",
      description: "Flawless finishes, highly pigmented shades and skin-loving formulas for every occasion.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Velvet Lipsticks", "Luminous Foundations", "Eyeshadow Palettes", "Sculpting Bronzers"],
    },
    {
      name: "Skincare",
      slug: "skincare",
      description: "Botanical extracts and clinical actives formulated to rejuvenate and illuminate your skin.",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Vitamin C Serums", "Hydrating Creams", "Mineral Sunscreens", "Gentle Cleansers"],
    },
    {
      name: "Haircare",
      slug: "haircare",
      description: "Nourishing elixirs, keratin treatments and organic shampoos for glossy, voluminous hair.",
      image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Organic Oils", "Keratin Shampoos", "Restorative Masks", "Scalp Treatments"],
    },
    {
      name: "Oils & Fragrances",
      slug: "oils-fragrances",
      description: "Precious Cambodian agarwood oud, pure Taif rose attar and luxury French extrait de parfum.",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Royal Oud Oils", "French Eau De Parfum", "Floral Attars", "Body Mists"],
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Refined details that elevate every ensemble: genuine leather belts, silk ties, and sunglasses.",
      image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Leather Belts", "Polarized Sunglasses", "Pure Silk Scarves", "Gold Cufflinks"],
    },
    {
      name: "Bags & Wallets",
      slug: "bags-wallets",
      description: "Structured totes, monogrammed clutches, crossbodies and handcrafted leather wallets.",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Leather Tote Bags", "Evening Clutches", "Bi-Fold Wallets", "Travel Duffles"],
    },
    {
      name: "Watches",
      slug: "watches",
      description: "Masterpieces of horology: Swiss precision movements, sapphire crystal and gold finishes.",
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Automatic Chronographs", "Minimalist Dress Watches", "Rose Gold Timepieces", "Diver Watches"],
    },
    {
      name: "New Arrivals",
      slug: "new-arrivals",
      description: "The latest curated additions to the Clrina Luxe collections fresh from our runway artisans.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["This Week's Drops", "Runway Highlights"],
    },
    {
      name: "Best Sellers",
      slug: "best-sellers",
      description: "Our most coveted, highest-rated pieces embraced by connoisseurs across the globe.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Customer Favorites", "Iconic Classics"],
    },
    {
      name: "Sale & Discounts",
      slug: "sale-discounts",
      description: "Exclusive limited-time promotional pricing on select luxury garments, fragrances and accessories.",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Up to 30% Off", "Final Clearance"],
    },
  ];

  const categoryMap = {};

  for (let i = 0; i < categoryDefs.length; i++) {
    const c = categoryDefs[i];
    const cat = await prisma.category.create({
      data: {
        name: c.name,
        slug: c.slug,
        description: c.description,
        image: c.image,
        order: i + 1,
        isActive: true,
      },
    });
    categoryMap[c.slug] = cat;

    if (c.subcategories && c.subcategories.length > 0) {
      for (let j = 0; j < c.subcategories.length; j++) {
        const subName = c.subcategories[j];
        const subSlug = `${c.slug}-${subName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        const subCat = await prisma.category.create({
          data: {
            name: subName,
            slug: subSlug,
            description: `${subName} in our ${c.name} collection.`,
            parentId: cat.id,
            order: j + 1,
            isActive: true,
          },
        });
        categoryMap[subSlug] = subCat;
      }
    }
  }

  console.log('Seeding products...');
  const productsData = [
    {
      name: "Imperial Charcoal Wool Bespoke Blazer",
      slug: "imperial-charcoal-wool-bespoke-blazer",
      description: "Tailored from 100% fine Italian Super 130s virgin wool. Features hand-stitched pick lapels, horn buttons, dual vents, and a silky cupro lining designed for effortless drape and all-day comfort.",
      regularPrice: 24500,
      salePrice: 19999,
      brand: "Clrina Couture",
      sku: "CLR-MB-001",
      barcode: "89640001001",
      stock: 35,
      weight: "0.85 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      categorySlug: "mens-clothing",
      subCategorySlug: "mens-clothing-bespoke-suits",
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "38R", color: "Charcoal Black", stock: 10, price: 19999, sku: "CLR-MB-001-38R-BLK" },
        { size: "40R", color: "Charcoal Black", stock: 15, price: 19999, sku: "CLR-MB-001-40R-BLK" },
        { size: "42R", color: "Charcoal Black", stock: 10, price: 19999, sku: "CLR-MB-001-42R-BLK" },
      ],
    },
    {
      name: "Sultana Embroidered Silk Organza Peshwas",
      slug: "sultana-embroidered-silk-organza-peshwas",
      description: "An ethereal floor-length Peshwas in pure silk organza adorned with intricate zardozi, gold tilla embroidery, and pearl embellishments. Paired with a delicate hand-woven net dupatta with scalloped borders.",
      regularPrice: 38500,
      salePrice: 32000,
      brand: "Clrina Bridal Pret",
      sku: "CLR-WP-002",
      barcode: "89640001002",
      stock: 20,
      weight: "1.2 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categorySlug: "womens-clothing",
      subCategorySlug: "womens-clothing-luxury-pret",
      images: [
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "Small", color: "Blush Champagne", stock: 6, price: 32000, sku: "CLR-WP-002-S-GLD" },
        { size: "Medium", color: "Blush Champagne", stock: 8, price: 32000, sku: "CLR-WP-002-M-GLD" },
        { size: "Large", color: "Blush Champagne", stock: 6, price: 32000, sku: "CLR-WP-002-L-GLD" },
      ],
    },
    {
      name: "Artisan Burnished Calfskin Penny Loafers",
      slug: "artisan-burnished-calfskin-penny-loafers",
      description: "Hand-patinated calfskin leather constructed with traditional Goodyear welted soles. Boasts cushioned cork innersoles and a timeless saddle strap for seamless elegance.",
      regularPrice: 16500,
      salePrice: 13950,
      brand: "Clrina Calzature",
      sku: "CLR-SH-003",
      barcode: "89640001003",
      stock: 25,
      weight: "1.1 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      categorySlug: "shoes-footwear",
      subCategorySlug: "shoes-footwear-leather-loafers",
      images: [
        "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "EU 41", color: "Antique Cognac", stock: 8, price: 13950, sku: "CLR-SH-003-41-COG" },
        { size: "EU 42", color: "Antique Cognac", stock: 9, price: 13950, sku: "CLR-SH-003-42-COG" },
        { size: "EU 43", color: "Antique Cognac", stock: 8, price: 13950, sku: "CLR-SH-003-43-COG" },
      ],
    },
    {
      name: "Velvet Luxe Matte Lipstick - Royal Crimson",
      slug: "velvet-luxe-matte-lipstick-royal-crimson",
      description: "Ultra-pigmented, feather-light matte formula infused with hyaluronic acid, jojoba oil and vitamin E for 12-hour comfortable wear without drying your lips.",
      regularPrice: 3200,
      salePrice: 2499,
      brand: "Clrina Beaute",
      sku: "CLR-CS-004",
      barcode: "89640001004",
      stock: 120,
      weight: "0.08 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      categorySlug: "cosmetics-makeup",
      subCategorySlug: "cosmetics-makeup-velvet-lipsticks",
      images: [
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "3.5g", color: "Royal Crimson 01", stock: 50, price: 2499, sku: "CLR-CS-004-RC" },
        { size: "3.5g", color: "Nude Rosewood 02", stock: 40, price: 2499, sku: "CLR-CS-004-NR" },
        { size: "3.5g", color: "Deep Mulberry 03", stock: 30, price: 2499, sku: "CLR-CS-004-DM" },
      ],
    },
    {
      name: "Golden Elixir 24K Gold Cellular Glow Serum",
      slug: "golden-elixir-24k-gold-cellular-glow-serum",
      description: "A potent anti-aging formula featuring real 24-karat gold flakes, 15% active Vitamin C, and plant-derived squalane. Restores firmness, fades dark spots, and creates an incandescent radiance.",
      regularPrice: 6500,
      salePrice: 4850,
      brand: "Clrina Skincare",
      sku: "CLR-SK-005",
      barcode: "89640001005",
      stock: 75,
      weight: "0.15 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categorySlug: "skincare",
      subCategorySlug: "skincare-vitamin-c-serums",
      images: [
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1608248597359-57e3f898a39a?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "30ml", color: "Gold Dropper", stock: 45, price: 4850, sku: "CLR-SK-005-30ML" },
        { size: "50ml", color: "Gold Dropper", stock: 30, price: 6800, sku: "CLR-SK-005-50ML" },
      ],
    },
    {
      name: "Botanical Royal Black Seed & Argan Hair Elixir",
      slug: "botanical-royal-black-seed-argan-hair-elixir",
      description: "Cold-pressed Ethiopian Kalonji (Black Seed) oil infused with Moroccan Argan and Rosemary essential extracts. Fortifies hair follicles, eliminates split ends, and leaves hair silky smooth.",
      regularPrice: 3800,
      salePrice: 2999,
      brand: "Clrina Organics",
      sku: "CLR-HC-006",
      barcode: "89640001006",
      stock: 60,
      weight: "0.2 kg",
      isFeatured: false,
      isBestSeller: true,
      isNewArrival: false,
      categorySlug: "haircare",
      subCategorySlug: "haircare-organic-oils",
      images: [
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "100ml", color: "Amber Bottle", stock: 40, price: 2999, sku: "CLR-HC-006-100" },
        { size: "200ml", color: "Amber Bottle", stock: 20, price: 4999, sku: "CLR-HC-006-200" },
      ],
    },
    {
      name: "Oud Royale Extrait de Parfum 100ml",
      slug: "oud-royale-extrait-de-parfum-100ml",
      description: "An intoxicating blend of wild vintage Cambodian Oud, Damask rose, smoked amber, and warm Madagascar vanilla. Exceptional 24-hour sillage and regal projection.",
      regularPrice: 18500,
      salePrice: 15500,
      brand: "Clrina Parfums",
      sku: "CLR-OF-007",
      barcode: "89640001007",
      stock: 40,
      weight: "0.45 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categorySlug: "oils-fragrances",
      subCategorySlug: "oils-fragrances-royal-oud-oils",
      images: [
        "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "50ml", color: "Black & Gold Flacon", stock: 20, price: 11500, sku: "CLR-OF-007-50ML" },
        { size: "100ml", color: "Black & Gold Flacon", stock: 20, price: 15500, sku: "CLR-OF-007-100ML" },
      ],
    },
    {
      name: "Sovereign Gold-Plated Guilloche Cufflinks",
      slug: "sovereign-gold-plated-guilloche-cufflinks",
      description: "Precision-machined brass finished in 18-karat yellow gold plating with a black onyx insert and laser-etched diamond guilloche pattern. The quintessence of black-tie opulence.",
      regularPrice: 5500,
      salePrice: 4200,
      brand: "Clrina Accoutrements",
      sku: "CLR-AC-008",
      barcode: "89640001008",
      stock: 50,
      weight: "0.12 kg",
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      categorySlug: "accessories",
      subCategorySlug: "accessories-gold-cufflinks",
      images: [
        "https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "Standard", color: "18K Gold / Onyx", stock: 50, price: 4200, sku: "CLR-AC-008-STD" },
      ],
    },
    {
      name: "The Monaco Crocodile-Embossed Leather Tote",
      slug: "the-monaco-crocodile-embossed-leather-tote",
      description: "Handcrafted from full-grain Italian cowhide with embossed crocodile texture. Features gold hardware, key-clochette, suede lining, and a detachable shoulder strap.",
      regularPrice: 28500,
      salePrice: 23900,
      brand: "Clrina Pelletteria",
      sku: "CLR-BW-009",
      barcode: "89640001009",
      stock: 18,
      weight: "1.4 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categorySlug: "bags-wallets",
      subCategorySlug: "bags-wallets-leather-tote-bags",
      images: [
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "Medium", color: "Noir Black", stock: 8, price: 23900, sku: "CLR-BW-009-M-BLK" },
        { size: "Medium", color: "Cognac Tan", stock: 6, price: 23900, sku: "CLR-BW-009-M-TAN" },
        { size: "Medium", color: "Emerald Green", stock: 4, price: 23900, sku: "CLR-BW-009-M-EMR" },
      ],
    },
    {
      name: "Chronographe Automatique Rose Gold Horology",
      slug: "chronographe-automatique-rose-gold-horology",
      description: "A masterwork featuring a 42mm rose gold case, sunburst anthracite dial, column-wheel automatic chronograph movement, sapphire exhibition caseback, and hand-stitched alligator strap.",
      regularPrice: 45000,
      salePrice: 38900,
      brand: "Clrina Horlogerie",
      sku: "CLR-WT-010",
      barcode: "89640001010",
      stock: 12,
      weight: "0.22 kg",
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: true,
      categorySlug: "watches",
      subCategorySlug: "watches-automatic-chronographs",
      images: [
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1508615039623-a25605d2b022?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "42mm", color: "Rose Gold / Brown Leather", stock: 6, price: 38900, sku: "CLR-WT-010-RG-BRN" },
        { size: "42mm", color: "Rose Gold / Black Leather", stock: 6, price: 38900, sku: "CLR-WT-010-RG-BLK" },
      ],
    },
    {
      name: "Cashmere & Silk Cable Knit Turtleneck",
      slug: "cashmere-silk-cable-knit-turtleneck",
      description: "Knitted from 70% Mongolian Cashmere and 30% Mulberry Silk. Unbelievably soft next to skin, offering lightweight thermal insulation with ribbed cuffs and hem.",
      regularPrice: 14500,
      salePrice: 11900,
      brand: "Clrina Couture",
      sku: "CLR-MB-011",
      barcode: "89640001011",
      stock: 30,
      weight: "0.45 kg",
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      categorySlug: "mens-clothing",
      subCategorySlug: "mens-clothing-winter-jackets",
      images: [
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "Medium", color: "Oatmeal Melange", stock: 15, price: 11900, sku: "CLR-MB-011-M-OAT" },
        { size: "Large", color: "Oatmeal Melange", stock: 15, price: 11900, sku: "CLR-MB-011-L-OAT" },
      ],
    },
    {
      name: "Starlight Crystal Stiletto Pump 100mm",
      slug: "starlight-crystal-stiletto-pump-100mm",
      description: "Sculpted Italian satin pump encrusted with brilliant hand-set Austrian crystals. Features a padded leather footbed and signature lacquered leather sole.",
      regularPrice: 22000,
      salePrice: 18500,
      brand: "Clrina Calzature",
      sku: "CLR-SH-012",
      barcode: "89640001012",
      stock: 22,
      weight: "0.75 kg",
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      categorySlug: "shoes-footwear",
      subCategorySlug: "shoes-footwear-high-heels",
      images: [
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop",
      ],
      variants: [
        { size: "EU 37", color: "Silver Diamond", stock: 7, price: 18500, sku: "CLR-SH-012-37-SLV" },
        { size: "EU 38", color: "Silver Diamond", stock: 8, price: 18500, sku: "CLR-SH-012-38-SLV" },
        { size: "EU 39", color: "Silver Diamond", stock: 7, price: 18500, sku: "CLR-SH-012-39-SLV" },
      ],
    },
  ];

  for (const p of productsData) {
    const parentCategory = categoryMap[p.categorySlug];
    const subCategory = p.subCategorySlug ? categoryMap[p.subCategorySlug] : null;

    if (!parentCategory) continue;

    const createdProduct = await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        regularPrice: p.regularPrice,
        salePrice: p.salePrice,
        brand: p.brand,
        sku: p.sku,
        barcode: p.barcode,
        stock: p.stock,
        weight: p.weight,
        status: "ACTIVE",
        isFeatured: p.isFeatured,
        isBestSeller: p.isBestSeller,
        isNewArrival: p.isNewArrival,
        seoTitle: `${p.name} | Clrina Luxe Official`,
        seoDescription: p.description.slice(0, 155),
        categoryId: parentCategory.id,
        subcategoryId: subCategory ? subCategory.id : null,
      },
    });

    // Create images
    for (let idx = 0; idx < p.images.length; idx++) {
      await prisma.productImage.create({
        data: {
          productId: createdProduct.id,
          url: p.images[idx],
          alt: `${p.name} view ${idx + 1}`,
          order: idx,
          isPrimary: idx === 0,
        },
      });
    }

    // Create variants
    for (const v of p.variants) {
      await prisma.productVariant.create({
        data: {
          productId: createdProduct.id,
          size: v.size,
          color: v.color,
          sku: v.sku,
          price: v.price,
          stock: v.stock,
        },
      });
    }

    // Create sample review
    await prisma.review.create({
      data: {
        productId: createdProduct.id,
        userName: "Fatima Zahra",
        rating: 5,
        comment: "Exceptional luxury quality! The packaging was gorgeous and delivery arrived in 2 days. Highly recommended.",
      },
    });
  }

  console.log('Seeding physical store locations...');
  const stores = [
    {
      name: "Clrina Luxe Flagship Store - Clifton, Karachi",
      address: "Plot G-20, Main Clifton Road, Block 4, Clifton, Karachi, Pakistan",
      city: "Karachi",
      latitude: 24.8197,
      longitude: 67.0315,
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14486.326315579998!2d67.0270428!3d24.8197171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d980cf726ff%3A0x8e8749320e83ef73!2sClifton%2C%20Karachi!5e0!3m2!1sen!2s!4v1700000000000",
      storeImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop",
      openingHours: "Mon - Sat: 11:00 AM - 10:30 PM | Sun: 02:00 PM - 11:00 PM",
      phone: "+92 21 3587 9100",
      whatsapp: "+92 300 8291001",
      order: 1,
      isActive: true,
    },
    {
      name: "Clrina Luxe Boutique - MM Alam Road, Lahore",
      address: "Shop # 14-B, MM Alam Road, Gulberg III, Lahore, Pakistan",
      city: "Lahore",
      latitude: 31.5204,
      longitude: 74.3497,
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13606.315579998!2d74.3497!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045a!2sMM%20Alam%20Rd%2C%20Gulberg%20III%2C%20Lahore!5e0!3m2!1sen!2s!4v1700000000001",
      storeImage: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1000&auto=format&fit=crop",
      openingHours: "Mon - Sun: 12:00 PM - 11:00 PM",
      phone: "+92 42 3578 8200",
      whatsapp: "+92 301 8291002",
      order: 2,
      isActive: true,
    },
    {
      name: "Clrina Luxe Pavilion - Beverly Centre, Islamabad",
      address: "Ground Floor, Beverly Centre, Blue Area, Islamabad, Pakistan",
      city: "Islamabad",
      latitude: 33.7117,
      longitude: 73.0722,
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13278.315579998!2d73.0722!3d33.7117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf9!2sBeverly%20Centre%2C%20Blue%20Area%2C%20Islamabad!5e0!3m2!1sen!2s!4v1700000000002",
      storeImage: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop",
      openingHours: "Mon - Sat: 11:00 AM - 10:00 PM | Sun: 03:00 PM - 10:00 PM",
      phone: "+92 51 2814 500",
      whatsapp: "+92 302 8291003",
      order: 3,
      isActive: true,
    },
  ];

  for (const s of stores) {
    await prisma.storeLocation.create({ data: s });
  }

  console.log('Seeding coupons...');
  const coupons = [
    {
      code: "WELCOME10",
      description: "10% off your inaugural luxury order",
      discountType: "PERCENTAGE",
      discountValue: 10,
      minOrderAmount: 2000,
      isActive: true,
    },
    {
      code: "LUXE500",
      description: "Flat Rs. 500 discount on orders above Rs. 4,000",
      discountType: "FIXED",
      discountValue: 500,
      minOrderAmount: 4000,
      isActive: true,
    },
    {
      code: "VIP20",
      description: "Exclusive 20% privilege discount",
      discountType: "PERCENTAGE",
      discountValue: 20,
      minOrderAmount: 8000,
      isActive: true,
    },
  ];

  for (const cp of coupons) {
    await prisma.coupon.create({ data: cp });
  }

  console.log('Seeding banners...');
  const banners = [
    {
      title: "The Haute Couture Winter Edit",
      subtitle: "Bespoke tailoring, pure silks and artisanal Pakistani luxury pret crafted for discerning connoisseurs.",
      tag: "Autumn / Winter 2026",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop",
      linkUrl: "/shop",
      buttonText: "Explore Collection",
      position: "HERO",
      order: 1,
      isActive: true,
    },
    {
      title: "Royal Oud & Scented Oils",
      subtitle: "Precious distilled Cambodian dehn al oud, pure rose attar, and French extrait de parfums.",
      tag: "Artisanal Fragrances",
      imageUrl: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1600&auto=format&fit=crop",
      linkUrl: "/category/oils-fragrances",
      buttonText: "Shop Fragrances",
      position: "HERO",
      order: 2,
      isActive: true,
    },
    {
      title: "Swiss Precision & Horology",
      subtitle: "Automatic chronographs, rose gold accents, and hand-finished alligator leather straps.",
      tag: "Master Timepieces",
      imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1600&auto=format&fit=crop",
      linkUrl: "/category/watches",
      buttonText: "Discover Watches",
      position: "HERO",
      order: 3,
      isActive: true,
    },
  ];

  for (const b of banners) {
    await prisma.banner.create({ data: b });
  }

  console.log('Seeding website settings...');
  const settings = [
    { key: "site_name", value: "SA BOUTIQUE", group: "general" },
    { key: "site_tagline", value: "Haute Couture & Luxury Living", group: "general" },
    { key: "site_logo", value: "/images/logo.svg", group: "appearance" },
    { key: "announcement_bar", value: "✨ Complimentary Express Delivery across Pakistan on orders over Rs. 3,500 | Cash on Delivery (COD) Available", group: "general" },
    { key: "currency_code", value: "PKR", group: "general" },
    { key: "currency_symbol", value: "Rs.", group: "general" },
    { key: "shipping_flat_fee", value: "250", group: "shipping" },
    { key: "free_shipping_threshold", value: "3500", group: "shipping" },
    { key: "tax_percentage", value: "0", group: "tax" },
    { key: "contact_email", value: "concierge@clrina.com", group: "general" },
    { key: "contact_phone", value: "+92 (21) 3587-9100", group: "general" },
    { key: "social_instagram", value: "https://instagram.com/clrinaluxe", group: "social" },
    { key: "social_facebook", value: "https://facebook.com/clrinaluxe", group: "social" },
    { key: "social_tiktok", value: "https://tiktok.com/@clrinaluxe", group: "social" },
    { key: "social_youtube", value: "https://youtube.com/@clrinaluxe", group: "social" },
  ];

  for (const s of settings) {
    await prisma.websiteSetting.create({ data: s });
  }

  console.log('Seeding sample orders...');
  const sampleProducts = await prisma.product.findMany({ take: 3 });

  const order1 = await prisma.order.create({
    data: {
      orderNumber: "CLR-2026-1001",
      userId: customer.id,
      customerName: "Ayesha Khan",
      customerEmail: "customer@example.com",
      customerPhone: "+92 321 9876543",
      shippingAddress: "Apartment 4B, Creek Vistas, Phase 8, DHA",
      city: "Karachi",
      postalCode: "75500",
      orderNotes: "Please deliver after 2:00 PM if possible.",
      status: "DELIVERED",
      paymentMethod: "COD",
      paymentStatus: "PAID",
      subtotal: 19999,
      shippingCharges: 0,
      tax: 0,
      discountAmount: 1999,
      grandTotal: 18000,
      couponCode: "WELCOME10",
      items: {
        create: [
          {
            productId: sampleProducts[0].id,
            productName: sampleProducts[0].name,
            productImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
            size: "40R",
            color: "Charcoal Black",
            price: 19999,
            quantity: 1,
            total: 19999,
          },
        ],
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      orderNumber: "CLR-2026-1002",
      customerName: "Bilal Tariq",
      customerEmail: "bilal.tariq@gmail.com",
      customerPhone: "+92 300 4567890",
      shippingAddress: "House 12-C, Street 8, Sector F-7/2",
      city: "Islamabad",
      postalCode: "44000",
      status: "PROCESSING",
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      subtotal: 15500,
      shippingCharges: 0,
      tax: 0,
      discountAmount: 500,
      grandTotal: 15000,
      couponCode: "LUXE500",
      items: {
        create: [
          {
            productId: sampleProducts[1].id,
            productName: sampleProducts[1].name,
            productImage: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop",
            size: "100ml",
            color: "Black & Gold Flacon",
            price: 15500,
            quantity: 1,
            total: 15500,
          },
        ],
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      orderNumber: "CLR-2026-1003",
      customerName: "Zainab Raza",
      customerEmail: "zainab.raza@yahoo.com",
      customerPhone: "+92 333 5551234",
      shippingAddress: "Villa 89, Phase 5, DHA",
      city: "Lahore",
      postalCode: "54000",
      status: "PENDING",
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      subtotal: 4850,
      shippingCharges: 0,
      tax: 0,
      discountAmount: 0,
      grandTotal: 4850,
      items: {
        create: [
          {
            productId: sampleProducts[2]?.id || sampleProducts[0].id,
            productName: sampleProducts[2]?.name || sampleProducts[0].name,
            productImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
            size: "30ml",
            color: "Gold Dropper",
            price: 4850,
            quantity: 1,
            total: 4850,
          },
        ],
      },
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
