import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { requireAdmin } from '@/lib/auth';
import { isFirebaseStorageConfigured, uploadToFirebaseStorage } from '@/lib/firebase-admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel serverless body limit friendly)
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

export async function POST(req: Request) {
  try {
    try {
      await requireAdmin();
    } catch {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await req.formData();
    const files = data.getAll('files') as File[];
    const singleFile = data.get('file') as File;

    const allFiles = files && files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (allFiles.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
    }

    const useFirebase = isFirebaseStorageConfigured();

    if (!useFirebase && process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            'Firebase Storage is not configured on Vercel. Set FIREBASE_STORAGE_BUCKET and FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY (or FIREBASE_SERVICE_ACCOUNT_KEY) in Vercel Environment Variables.',
        },
        { status: 500 }
      );
    }

    let uploadDir = '';
    if (!useFirebase) {
      uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (const file of allFiles) {
      if (!file.name) continue;

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the 4 MB limit.` },
          { status: 400 }
        );
      }

      if (file.type && !ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
        return NextResponse.json(
          { error: `Unsupported file type "${file.type}". Use PNG, JPG, WEBP, GIF, or AVIF.` },
          { status: 400 }
        );
      }

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const uniqueName = `${Date.now()}-${cleanFileName}`;

      if (useFirebase) {
        const publicUrl = await uploadToFirebaseStorage(
          buffer,
          uniqueName,
          file.type || 'image/jpeg'
        );
        uploadedUrls.push(publicUrl);
      } else {
        const filePath = path.join(uploadDir, uniqueName);
        await writeFile(filePath, buffer);
        uploadedUrls.push(`/uploads/${uniqueName}`);
      }
    }

    if (uploadedUrls.length === 0) {
      return NextResponse.json({ error: 'No valid files uploaded' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      storage: useFirebase ? 'firebase' : 'local',
      urls: uploadedUrls,
      url: uploadedUrls[0],
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to upload image' },
      { status: 500 }
    );
  }
}
