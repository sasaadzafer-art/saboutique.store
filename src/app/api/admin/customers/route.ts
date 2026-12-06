import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireAdmin();

    const customers = await prisma.user.findMany({
      where: { role: 'CUSTOMER' },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        city: true,
        postalCode: true,
        isBlocked: true,
        createdAt: true,
        orders: {
          select: {
            id: true,
            orderNumber: true,
            grandTotal: true,
            status: true,
            createdAt: true,
          },
        },
      },
    });

    const formattedCustomers = customers.map((c) => {
      const totalSpent = c.orders.reduce((sum, o) => (o.status !== 'CANCELLED' ? sum + o.grandTotal : sum), 0);
      return {
        ...c,
        totalOrders: c.orders.length,
        totalSpent,
      };
    });

    return NextResponse.json({ customers: formattedCustomers });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Customers GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const { id, isBlocked } = await req.json();

    if (!id || isBlocked === undefined) {
      return NextResponse.json({ error: 'Customer ID and status are required' }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { isBlocked: Boolean(isBlocked) },
      select: { id: true, name: true, isBlocked: true },
    });

    return NextResponse.json({ success: true, customer: updated });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Customer patch error:', error);
    return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
  }
}
