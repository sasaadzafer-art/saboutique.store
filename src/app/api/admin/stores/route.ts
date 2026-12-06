import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireAdmin();

    const stores = await prisma.storeLocation.findMany({
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({ stores });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to fetch stores' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();

    const {
      name,
      address,
      city,
      latitude,
      longitude,
      mapsEmbedUrl,
      storeImage,
      openingHours,
      phone,
      whatsapp,
      order = 0,
      isActive = true,
    } = body;

    if (!name || !address || !city) {
      return NextResponse.json({ error: 'Name, address, and city are required' }, { status: 400 });
    }

    const store = await prisma.storeLocation.create({
      data: {
        name,
        address,
        city,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        mapsEmbedUrl: mapsEmbedUrl || null,
        storeImage: storeImage || null,
        openingHours: openingHours || null,
        phone: phone || null,
        whatsapp: whatsapp || null,
        order: parseInt(order, 10) || 0,
        isActive: Boolean(isActive),
      },
    });

    return NextResponse.json({ success: true, store });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Create store error:', error);
    return NextResponse.json({ error: 'Failed to create store location' }, { status: 500 });
  }
}
