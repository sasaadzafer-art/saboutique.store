import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      postalCode,
      orderNotes,
      paymentMethod = 'COD',
      items,
      couponCode,
    } = body;

    // Validation
    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !city) {
      return NextResponse.json({ error: 'Please provide all required shipping details' }, { status: 400 });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty' }, { status: 400 });
    }

    const currentUser = await getCurrentUser();

    // Verify stock and fetch live product data
    const productIds = items.map((i: any) => i.productId);
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: { variants: true },
    });

    const productMap = new Map(dbProducts.map((p) => [p.id, p]));

    let calculatedSubtotal = 0;
    const validatedItems: any[] = [];

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.name}` }, { status: 400 });
      }

      if (product.status !== 'ACTIVE') {
        return NextResponse.json({ error: `Product is no longer available: ${product.name}` }, { status: 400 });
      }

      let unitPrice = product.salePrice !== null ? product.salePrice : product.regularPrice;
      let availableStock = product.stock;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (variant) {
          if (variant.price) unitPrice = variant.price;
          availableStock = variant.stock;
        }
      }

      if (availableStock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for "${product.name}". Only ${availableStock} units remaining.` },
          { status: 400 }
        );
      }

      const itemTotal = unitPrice * item.quantity;
      calculatedSubtotal += itemTotal;

      validatedItems.push({
        productId: product.id,
        variantId: item.variantId || null,
        productName: product.name,
        productImage: item.image,
        size: item.size || null,
        color: item.color || null,
        price: unitPrice,
        quantity: item.quantity,
        total: itemTotal,
      });
    }

    // Coupon discount calculation
    let discountAmount = 0;
    let validatedCoupon: any = null;

    if (couponCode) {
      validatedCoupon = await prisma.coupon.findUnique({
        where: { code: couponCode.toUpperCase().trim() },
      });

      if (validatedCoupon && validatedCoupon.isActive && calculatedSubtotal >= validatedCoupon.minOrderAmount) {
        if (validatedCoupon.discountType === 'PERCENTAGE') {
          discountAmount = Math.round((calculatedSubtotal * validatedCoupon.discountValue) / 100);
        } else {
          discountAmount = validatedCoupon.discountValue;
        }
        if (discountAmount > calculatedSubtotal) discountAmount = calculatedSubtotal;
      }
    }

    const shippingCharges = calculatedSubtotal >= 3500 ? 0 : 250;
    const grandTotal = Math.max(0, calculatedSubtotal - discountAmount + shippingCharges);

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `SA-${new Date().getFullYear()}-${randomSuffix}`;

    // Execute order creation and stock decrements atomically
    const newOrder = await prisma.$transaction(async (tx) => {
      // 1. Create Order
      const createdOrder = await tx.order.create({
        data: {
          orderNumber,
          userId: currentUser?.id || null,
          customerName,
          customerEmail: customerEmail.toLowerCase().trim(),
          customerPhone,
          shippingAddress,
          city,
          postalCode,
          orderNotes,
          status: 'PENDING',
          paymentMethod,
          paymentStatus: 'PENDING',
          subtotal: calculatedSubtotal,
          shippingCharges,
          tax: 0,
          discountAmount,
          grandTotal,
          couponCode: validatedCoupon ? validatedCoupon.code : null,
          items: {
            create: validatedItems,
          },
        },
      });

      // 2. Decrement stock
      for (const item of validatedItems) {
        // Decrement product main stock
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });

        // If variant exists, decrement variant stock
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: {
              stock: {
                decrement: item.quantity,
              },
            },
          });
        }
      }

      // 3. Increment coupon usage
      if (validatedCoupon) {
        await tx.coupon.update({
          where: { id: validatedCoupon.id },
          data: {
            timesUsed: {
              increment: 1,
            },
          },
        });
      }

      return createdOrder;
    });

    return NextResponse.json({
      success: true,
      orderNumber: newOrder.orderNumber,
      orderId: newOrder.id,
      grandTotal: newOrder.grandTotal,
    });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: error.message || 'Failed to place order' }, { status: 500 });
  }
}
