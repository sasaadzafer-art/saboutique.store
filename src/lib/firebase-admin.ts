import crypto from 'crypto';
import { cert, getApps, initializeApp, type App, type ServiceAccount } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

function normalizeBucketName(rawBucket?: string): string | null {
  if (!rawBucket) return null;
  const cleaned = rawBucket.trim().replace(/^gs:\/\//i, '').replace(/\/+$/, '');
  return cleaned || null;
}

function normalizePrivateKey(rawKey?: string): string | undefined {
  if (!rawKey) return undefined;
  const trimmed = rawKey.trim().replace(/^["']|["']$/g, '');
  return trimmed.replace(/\\n/g, '\n');
}

function getServiceAccount(): ServiceAccount | null {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY?.trim();
  if (serviceAccountJson) {
    try {
      const parsed = JSON.parse(serviceAccountJson) as ServiceAccount & {
        private_key?: string;
        client_email?: string;
        project_id?: string;
      };
      return {
        projectId: parsed.projectId || parsed.project_id,
        clientEmail: parsed.clientEmail || parsed.client_email,
        privateKey: normalizePrivateKey(parsed.privateKey || parsed.private_key),
      };
    } catch (err) {
      console.error('Invalid FIREBASE_SERVICE_ACCOUNT_KEY JSON:', err);
      return null;
    }
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return { projectId, clientEmail, privateKey };
}

export function isFirebaseStorageConfigured(): boolean {
  return Boolean(getServiceAccount() && normalizeBucketName(process.env.FIREBASE_STORAGE_BUCKET));
}

function getFirebaseApp(): App {
  const existing = getApps()[0];
  if (existing) {
    return existing;
  }

  const serviceAccount = getServiceAccount();
  const storageBucket = normalizeBucketName(process.env.FIREBASE_STORAGE_BUCKET);

  if (!serviceAccount || !storageBucket) {
    throw new Error('Firebase Storage environment variables are not configured.');
  }

  return initializeApp({
    credential: cert(serviceAccount),
    storageBucket,
  });
}

/**
 * Uploads an image buffer to Firebase Storage and returns a public download URL
 * using a firebaseStorageDownloadTokens metadata token (compatible with UBLA buckets).
 */
export async function uploadToFirebaseStorage(
  buffer: Buffer,
  fileName: string,
  contentType: string
): Promise<string> {
  const app = getFirebaseApp();
  const bucketName = normalizeBucketName(process.env.FIREBASE_STORAGE_BUCKET)!;
  const bucket = getStorage(app).bucket(bucketName);

  const objectPath = `uploads/${fileName}`;
  const downloadToken = crypto.randomUUID();
  const fileRef = bucket.file(objectPath);

  await fileRef.save(buffer, {
    resumable: false,
    metadata: {
      contentType,
      cacheControl: 'public, max-age=31536000, immutable',
      metadata: {
        firebaseStorageDownloadTokens: downloadToken,
      },
    },
  });

  const encodedPath = encodeURIComponent(objectPath);
  return `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${downloadToken}`;
}
