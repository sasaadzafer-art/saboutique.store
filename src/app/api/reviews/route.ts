import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { productId, userName, rating, comment } = await req.json();

    if (!productId || !comment || !rating) {
      return NextResponse.json({ error: 'Product, rating, and review text are required' }, { status: 400 });
    }

    const currentUser = await getCurrentUser();

    const review = await prisma.review.create({
      data: {
        productId,
        userId: currentUser?.id || null,
        userName: userName || currentUser?.name || 'Anonymous Customer',
        rating: Math.max(1, Math.min(5, parseInt(rating, 10))),
        comment,
      },
    });

    return NextResponse.json({ success: true, review });
  } catch (error: any) {
    console.error('Review creation error:', error);
    return NextResponse.json({ error: 'Failed to post review' }, { status: 500 });
  }
}
