import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireAdmin();

    const [
      totalOrders,
      deliveredOrders,
      pendingOrders,
      processingOrders,
      shippedOrders,
      cancelledOrders,
      totalProducts,
      totalCustomers,
      lowStockProducts,
      recentOrders,
      allOrders,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({ where: { status: 'DELIVERED' } }),
      prisma.order.count({ where: { status: 'PENDING' } }),
      prisma.order.count({ where: { status: 'PROCESSING' } }),
      prisma.order.count({ where: { status: 'SHIPPED' } }),
      prisma.order.count({ where: { status: 'CANCELLED' } }),
      prisma.product.count(),
      prisma.user.count({ where: { role: 'CUSTOMER' } }),
      prisma.product.findMany({
        where: { stock: { lte: 10 } },
        select: { id: true, name: true, sku: true, stock: true, regularPrice: true },
        take: 10,
      }),
      prisma.order.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
        include: {
          items: { take: 1 },
        },
      }),
      prisma.order.findMany({
        where: {
          status: { not: 'CANCELLED' },
        },
        select: {
          grandTotal: true,
          createdAt: true,
        },
      }),
    ]);

    const totalRevenue = allOrders.reduce((sum, o) => sum + o.grandTotal, 0);

    // Compute monthly revenue for past 6 months
    const monthlyStats: Record<string, { month: string; revenue: number; orders: number }> = {};
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Initialize past 6 months
    const today = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
      monthlyStats[key] = { month: key, revenue: 0, orders: 0 };
    }

    allOrders.forEach((o) => {
      const d = new Date(o.createdAt);
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
      if (monthlyStats[key]) {
        monthlyStats[key].revenue += o.grandTotal;
        monthlyStats[key].orders += 1;
      }
    });

    return NextResponse.json({
      totalRevenue,
      totalOrders,
      deliveredOrders,
      pendingOrders,
      processingOrders,
      shippedOrders,
      cancelledOrders,
      totalProducts,
      totalCustomers,
      lowStockProducts,
      recentOrders,
      monthlyChartData: Object.values(monthlyStats),
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch admin stats' }, { status: 500 });
  }
}
