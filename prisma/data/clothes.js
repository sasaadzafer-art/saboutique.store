const CLOTH_ITEMS = [
  // [0..1] Nureh Digital Print Airjet Dhanak with Daman Patch & Printed Trouser
  { num: 1, name: "Nureh Teal & Ivory Botanical 3-Piece Airjet Dhanak Suit", color: "Teal & Ivory", brand: "Nureh", fabric: "Digital Print Airjet Dhanak", regular: 5200, sale: 3950, featured: true, best: true, note: "Includes digital-print Airjet Dhanak shirt with embroidered neckline & daman patch, matching printed trouser, and warm Airjet Dhanak shawl." },
  { num: 2, name: "Nureh Rust & Mustard Botanical 3-Piece Airjet Dhanak Suit", color: "Rust & Mustard", brand: "Nureh", fabric: "Digital Print Airjet Dhanak", regular: 5200, sale: 3950, featured: false, best: true, note: "Includes vibrant rust-and-ivory floral Airjet Dhanak shirt with embroidered neckline & daman patch, matching printed trouser, and shawl." },

  // [2..5] Digital Print Airjet Dhanak with Embroidered Daman Patch & Dhanak Trouser
  { num: 3, name: "Pistachio Sage Floral Embroidered 3-Piece Airjet Dhanak Suit", color: "Pistachio Sage", brand: "Clrina Winter Atelier", fabric: "Digital Print Airjet Dhanak", regular: 4950, sale: 3750, featured: false, best: false, note: "Features a soft pistachio sage digital-print Airjet Dhanak shirt with intricate neckline print, embroidered daman patch, dyed Dhanak trouser, and shawl." },
  { num: 4, name: "Peach Pink Floral Embroidered 3-Piece Airjet Dhanak Suit", color: "Peach Pink", brand: "Clrina Winter Atelier", fabric: "Digital Print Airjet Dhanak", regular: 4950, sale: 3750, featured: true, best: false, note: "Features a warm peach-pink Airjet Dhanak shirt with floral borders, embroidered daman patch, matching Dhanak trouser, and contrasting floral shawl." },
  { num: 5, name: "Periwinkle Lavender Floral 3-Piece Airjet Dhanak Suit", color: "Periwinkle Lavender", brand: "Clrina Winter Atelier", fabric: "Digital Print Airjet Dhanak", regular: 4950, sale: 3750, featured: false, best: true, note: "Features a serene periwinkle blue-lavender botanical Airjet Dhanak shirt with ornate neckline motif, daman patch, dyed trouser, and matching shawl." },
  { num: 6, name: "Sand Beige & Crimson Paisley 3-Piece Airjet Dhanak Suit", color: "Sand Beige & Crimson", brand: "Clrina Winter Atelier", fabric: "Digital Print Airjet Dhanak", regular: 4950, sale: 3750, featured: false, best: false, note: "Features an ivory-beige and crimson paisley Airjet Dhanak shirt, embroidered daman patch, dyed Dhanak trouser, and crimson-bordered shawl." },

  // [6..12] Baroque-style Digital Print Airjet Khaddar Collection
  { num: 7, name: "Charcoal Emerald Paisley Embroidered 3-Piece Airjet Khaddar Suit", color: "Charcoal Emerald", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5400, sale: 4199, featured: true, best: true, note: "Crafted from premium winter Airjet Khaddar with embroidered neckline, intricate daman patch, Airjet Slub Khaddar dupatta, and dyed Khaddar trouser." },
  { num: 8, name: "Crimson & Onyx Rose 3-Piece Airjet Khaddar Suit", color: "Crimson & Onyx", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5400, sale: 4199, featured: false, best: true, note: "Deep onyx black and crimson floral digital-print Airjet Khaddar shirt with embroidered daman patch, Airjet Slub Khaddar dupatta, and Khaddar trouser." },
  { num: 9, name: "Midnight Black Rose Bouquet 3-Piece Airjet Khaddar Suit", color: "Midnight Black", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5400, sale: 4199, featured: false, best: false, note: "Jet black Airjet Khaddar shirt adorned with bold red-and-olive botanical florals, daman patch, Airjet Slub Khaddar dupatta, and dyed trouser." },
  { num: 10, name: "Deep Plum Paisley Embroidered 3-Piece Airjet Khaddar Suit", color: "Deep Plum", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5400, sale: 4199, featured: true, best: false, note: "Rich plum-charcoal paisley Airjet Khaddar shirt with zari-style embroidered neckline, scalloped daman patch, slub Khaddar dupatta, and dyed trouser." },
  { num: 11, name: "Obsidian & Magenta Floral 3-Piece Airjet Khaddar Suit", color: "Obsidian & Magenta", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5300, sale: 4099, featured: false, best: false, note: "Black floral-printed Airjet Khaddar shirt paired with a vibrant magenta-accented Airjet Slub Khaddar dupatta, daman patch, and black Khaddar trouser." },
  { num: 12, name: "Royal Violet Botanical 3-Piece Airjet Khaddar Suit", color: "Royal Violet", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5300, sale: 4099, featured: false, best: false, note: "Regal royal violet Airjet Khaddar shirt featuring botanical vine motifs, daman patch, emerald-trimmed slub Khaddar dupatta, and matching Khaddar trouser." },
  { num: 13, name: "Midnight Navy & Rose 3-Piece Airjet Khaddar Suit", color: "Midnight Navy", brand: "Clrina Khaddar Edit", fabric: "Digital Print Airjet Khaddar", regular: 5300, sale: 4099, featured: false, best: true, note: "Deep navy blue Airjet Khaddar shirt with crimson floral borders, embroidered neckline motif, slub Khaddar dupatta, and matching Khaddar trouser." },

  // [13..21] Front Full Embroidery Airjet Dhanak Monochrome Series (9 shades)
  { num: 14, name: "Olive Leaf Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Olive Green", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "100% fine quality winter Airjet Dhanak featuring heavy front floral threadwork embroidery, matching Airjet Dhanak dupatta, and dyed Dhanak trouser." },
  { num: 15, name: "Rosewood Pink Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Rosewood Pink", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: true, best: false, note: "Elegant rose-pink Airjet Dhanak 3-piece with intricate tonal full-front embroidery, scalloped border Airjet Dhanak dupatta, and matching trouser." },
  { num: 16, name: "Amber Mustard Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Amber Mustard", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "Warm amber mustard Airjet Dhanak shirt with all-over front floral embroidery, patterned Airjet Dhanak shawl, and matching dyed Dhanak trouser." },
  { num: 17, name: "Turquoise Teal Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Turquoise Teal", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: true, note: "Vibrant turquoise-teal winter Airjet Dhanak suit with dense full-front embroidery, floral-bordered Airjet Dhanak dupatta, and dyed trouser." },
  { num: 18, name: "Lilac Violet Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Lilac Violet", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "Soft lilac-violet Airjet Dhanak 3-piece complete with full-front floral thread embroidery, coordinated Airjet Dhanak dupatta, and dyed trouser." },
  { num: 19, name: "Slate Charcoal Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Slate Charcoal", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "Classic slate grey Airjet Dhanak suit accented with crisp ivory-charcoal full-front embroidery, matching Airjet Dhanak dupatta, and trouser." },
  { num: 20, name: "Saffron Gold Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Saffron Gold", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "Radiant saffron-ochre Airjet Dhanak 3-piece featuring full-front floral embroidery, warm Airjet Dhanak shawl, and dyed Dhanak trouser." },
  { num: 21, name: "Royal Mulberry Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Royal Mulberry", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: true, best: true, note: "Rich mulberry-purple winter Airjet Dhanak 3-piece with ornate full-front embroidery, coordinated Airjet Dhanak dupatta, and matching trouser." },
  { num: 22, name: "Peacock Blue Full Embroidered 3-Piece Airjet Dhanak Suit", color: "Peacock Blue", brand: "Clrina Winter Atelier", fabric: "Front Full Embroidery Airjet Dhanak", regular: 5600, sale: 4299, featured: false, best: false, note: "Deep peacock navy Airjet Dhanak suit finished with tonal full-front embroidery, decorative bordered Airjet Dhanak dupatta, and dyed trouser." },

  // [22..41] Front Embroidery Fine Airjet Dhanak Shawl Collection (20 designs)
  { num: 23, name: "Moss Olive Gold-Embroidered 3-Piece Airjet Dhanak Suit", color: "Moss Olive", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "100% fine quality Airjet Dhanak with gold-thread front botanical embroidery, printed winter shawl, and dyed Dhanak trouser." },
  { num: 24, name: "Mauve Charcoal Floral Embroidered 3-Piece Airjet Dhanak Suit", color: "Mauve Charcoal", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "Muted mauve-charcoal Airjet Dhanak shirt featuring embroidered neckline & floral motifs, contrasting winter shawl, and matching trouser." },
  { num: 25, name: "Sand Beige & Rust Heritage 3-Piece Airjet Dhanak Suit", color: "Sand Beige & Rust", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "Earthy sand-beige Airjet Dhanak shirt with embroidered geometric neckline, printed rust-border winter shawl, and matching trouser." },
  { num: 26, name: "Wine Maroon Gold-Embroidered 3-Piece Airjet Dhanak Suit", color: "Wine Maroon", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: true, best: true, note: "Regal wine-maroon Airjet Dhanak suit highlighted with delicate gold neckline embroidery, classic striped winter shawl, and dyed maroon trouser." },
  { num: 27, name: "Buttercup Yellow & Maroon Floral 3-Piece Airjet Dhanak Suit", color: "Buttercup & Maroon", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5100, sale: 3899, featured: false, best: false, note: "Cheerful buttercup yellow Airjet Dhanak shirt adorned with all-over floral print & front embroidery, maroon-bordered shawl, and matching trouser." },
  { num: 28, name: "Onyx Black & Fuchsia Botanical 3-Piece Airjet Dhanak Suit", color: "Black & Fuchsia", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: false, best: true, note: "Jet-black winter Airjet Dhanak suit elevated by vibrant fuchsia-pink front floral embroidery, ombre winter shawl, and black trouser." },
  { num: 29, name: "Powder Blue & Terracotta 3-Piece Airjet Dhanak Suit", color: "Powder Blue", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5100, sale: 3899, featured: false, best: false, note: "Soft powder-blue Airjet Dhanak 3-piece with embroidered neckline detail, warm terracotta-and-blue shawl, and matching dyed trouser." },
  { num: 30, name: "Camel & Plum Paisley Border 3-Piece Airjet Dhanak Suit", color: "Camel & Plum", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "Warm camel-tan Airjet Dhanak shirt with plum embroidered neckline & border, heavily patterned plum paisley shawl, and plum trouser." },
  { num: 31, name: "Oat Beige & Cobalt Mughal 3-Piece Airjet Dhanak Suit", color: "Oat Beige & Cobalt", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "Refined oat-beige Airjet Dhanak shirt featuring cobalt-and-rust Mughal floral embroidery, multi-toned winter shawl, and dyed trouser." },
  { num: 32, name: "Onyx Black & Coral Vine 3-Piece Airjet Dhanak Suit", color: "Black & Coral", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: false, best: false, note: "Classic black Airjet Dhanak shirt accented with coral-pink embroidered vines, dramatic shaded winter shawl, and jet-black trouser." },
  { num: 33, name: "Petrol Teal & Rust Poppy 3-Piece Airjet Dhanak Suit", color: "Petrol Teal & Rust", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: true, best: false, note: "Deep petrol-teal Airjet Dhanak 3-piece with rich rust-orange poppy floral embroidery, striped rust-and-teal shawl, and matching trouser." },
  { num: 34, name: "Forest Pine Ivory-Embroidered 3-Piece Airjet Dhanak Suit", color: "Forest Pine Green", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5250, sale: 3999, featured: false, best: false, note: "Rich forest-green Airjet Dhanak shirt with delicate ivory thread embroidery on the front & neckline, contrast shawl, and green trouser." },
  { num: 35, name: "Steel Grey & Navy Embroidered 3-Piece Airjet Dhanak Suit", color: "Steel Grey", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3950, featured: false, best: false, note: "Understated steel-grey Airjet Dhanak shirt with navy embroidered placket & floral motifs, checkered winter shawl, and matching trouser." },
  { num: 36, name: "Deep Emerald & Copper Floral 3-Piece Airjet Dhanak Suit", color: "Emerald & Copper", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: false, best: true, note: "Luxurious deep emerald Airjet Dhanak shirt featuring copper-gold floral front embroidery, coordinated winter shawl, and emerald trouser." },
  { num: 37, name: "Midnight Navy & Rust Embroidered 3-Piece Airjet Dhanak Suit", color: "Midnight Navy & Rust", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: false, best: false, note: "Midnight navy Airjet Dhanak 3-piece with intricate rust-and-beige front embroidery, bordered winter shawl, and dyed navy trouser." },
  { num: 38, name: "Seafoam Mint Ethnic Border 3-Piece Airjet Dhanak Suit", color: "Seafoam Mint", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5150, sale: 3950, featured: false, best: false, note: "Fresh seafoam-mint Airjet Dhanak suit featuring geometric ethnic front embroidery, matching printed winter shawl, and mint trouser." },
  { num: 39, name: "Latte Beige Striped Leaf 3-Piece Airjet Dhanak Suit", color: "Latte Beige", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5150, sale: 3950, featured: false, best: false, note: "Contemporary latte-beige striped Airjet Dhanak shirt with black leaf front embroidery, contrasting charcoal shawl, and beige trouser." },
  { num: 40, name: "Espresso Brown Gold-Embroidered 3-Piece Airjet Dhanak Suit", color: "Espresso Brown", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5300, sale: 4099, featured: false, best: false, note: "Rich espresso-brown Airjet Dhanak shirt with antique-gold embroidered neckline & floral motifs, bordered winter shawl, and brown trouser." },
  { num: 41, name: "Dark Chocolate & Flame Paisley 3-Piece Airjet Dhanak Suit", color: "Chocolate & Flame", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5350, sale: 4150, featured: false, best: false, note: "Deep chocolate-brown Airjet Dhanak shirt accented with rust-gold paisley embroidery, vibrant ombre winter shawl, and dyed trouser." },
  { num: 42, name: "Dusty Lilac & Charcoal Leaf 3-Piece Airjet Dhanak Suit", color: "Dusty Lilac", brand: "Clrina Heritage", fabric: "Embroidered Airjet Dhanak", regular: 5200, sale: 3999, featured: false, best: false, note: "Soft dusty-lilac Airjet Dhanak shirt with charcoal-black leaf embroidery, contrasting charcoal border shawl, and matching lilac trouser." },
];

module.exports = CLOTH_ITEMS.map((item) => {
  const numStr = String(item.num).padStart(2, "0");
  const skuNum = 100 + item.num;
  const slug = item.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    name: item.name,
    slug,
    description: `${item.note} 100% Fine Quality ${item.fabric} — ideal for winter festive and everyday wear. Unstitched 3-piece fabric set allowing custom tailoring to your preferred fit.`,
    regularPrice: item.regular,
    salePrice: item.sale,
    brand: item.brand,
    sku: `CLR-CL-${skuNum}`,
    barcode: `89640003${skuNum}`,
    stock: 25,
    weight: "1.1 kg",
    isFeatured: item.featured,
    isBestSeller: item.best,
    isNewArrival: true,
    categorySlug: "womens-clothing",
    subCategorySlug: "womens-clothing-unstitched-winter-suits",
    images: [`/uploads/products/clothes/cloth-${numStr}.jpg`],
    variants: [
      {
        size: "Unstitched 3-Piece",
        color: item.color,
        stock: 25,
        price: item.sale,
        sku: `CLR-CL-${skuNum}-UNST`,
      },
    ],
  };
});
