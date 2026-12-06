import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin, hashPassword, comparePassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const admin = await requireAdmin();

    const settings = await prisma.websiteSetting.findMany();
    const settingsMap = settings.reduce((acc: any, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});

    return NextResponse.json({
      settings: settingsMap,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
      },
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const body = await req.json();

    const { settings, profile, passwordUpdate } = body;

    // Update website settings
    if (settings && typeof settings === 'object') {
      for (const [key, value] of Object.entries(settings)) {
        await prisma.websiteSetting.upsert({
          where: { key },
          update: { value: String(value) },
          create: { key, value: String(value), group: 'general' },
        });
      }
    }

    // Update admin profile
    if (profile) {
      const { name, email, phone } = profile;
      await prisma.user.update({
        where: { id: admin.id },
        data: {
          ...(name ? { name } : {}),
          ...(email ? { email: email.toLowerCase().trim() } : {}),
          ...(phone !== undefined ? { phone } : {}),
        },
      });
    }

    // Update admin password
    if (passwordUpdate) {
      const { currentPassword, newPassword } = passwordUpdate;
      if (!currentPassword || !newPassword) {
        return NextResponse.json({ error: 'Both current and new password are required' }, { status: 400 });
      }

      const fullAdmin = await prisma.user.findUnique({ where: { id: admin.id } });
      if (!fullAdmin) {
        return NextResponse.json({ error: 'Admin not found' }, { status: 404 });
      }

      const isMatch = await comparePassword(currentPassword, fullAdmin.password);
      if (!isMatch) {
        return NextResponse.json({ error: 'Incorrect current password' }, { status: 400 });
      }

      if (newPassword.length < 6) {
        return NextResponse.json({ error: 'New password must be at least 6 characters' }, { status: 400 });
      }

      const hashed = await hashPassword(newPassword);
      await prisma.user.update({
        where: { id: admin.id },
        data: { password: hashed },
      });
    }

    return NextResponse.json({ success: true, message: 'Settings updated successfully' });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Update settings error:', error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
