import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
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
      order,
      isActive,
    } = body;

    const updated = await prisma.storeLocation.update({
      where: { id: params.id },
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

    return NextResponse.json({ success: true, store: updated });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Update store error:', error);
    return NextResponse.json({ error: 'Failed to update store location' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin();

    await prisma.storeLocation.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true, message: 'Store location deleted successfully' });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Delete store error:', error);
    return NextResponse.json({ error: 'Failed to delete store location' }, { status: 500 });
  }
}
