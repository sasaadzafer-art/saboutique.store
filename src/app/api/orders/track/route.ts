import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get('orderNumber')?.trim();
    const contact = searchParams.get('contact')?.trim().toLowerCase();

    if (!orderNumber) {
      return NextResponse.json({ error: 'Order Number is required' }, { status: 400 });
    }

    const where: any = {
      orderNumber: {
        equals: orderNumber,
        mode: 'insensitive',
      },
    };

    if (contact) {
      where.OR = [
        { customerEmail: { equals: contact, mode: 'insensitive' } },
        { customerPhone: { contains: contact, mode: 'insensitive' } },
      ];
    }

    const order = await prisma.order.findFirst({
      where,
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found. Please verify your Order Number and Email/Phone.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ order });
  } catch (error: any) {
    console.error('Order tracking error:', error);
    return NextResponse.json({ error: 'Failed to track order' }, { status: 500 });
  }
}
