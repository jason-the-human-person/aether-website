import { put, del, list } from '@vercel/blob';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

export interface BlobUploadResult {
  url: string;
  blobId: string;
  success: boolean;
  error?: string;
}

export interface BlobDeleteResult {
  success: boolean;
  error?: string;
}

/**
 * Upload a file to Vercel Blob
 */
export async function uploadToBlob(
  file: File | Buffer,
  filename?: string
): Promise<BlobUploadResult> {
  try {
    let fileBuffer: Buffer;
    let fileName: string;

    if (file instanceof File) {
      fileBuffer = Buffer.from(await file.arrayBuffer());
      fileName = filename || file.name;
    } else {
      fileBuffer = file;
      fileName = filename || `upload-${Date.now()}.jpg`;
    }

    const blob = await put(fileName, fileBuffer, {
      access: 'public',
      addRandomSuffix: true,
    });

    return {
      url: blob.url,
      blobId: blob.pathname,
      success: true,
    };
  } catch (error) {
    console.error('Error uploading to blob:', error);
    return {
      url: '',
      blobId: '',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Delete a file from Vercel Blob
 */
export async function deleteFromBlob(blobId: string): Promise<BlobDeleteResult> {
  try {
    await del(blobId);
    return { success: true };
  } catch (error) {
    console.error('Error deleting from blob:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * List all blobs (useful for cleanup)
 */
export async function listBlobs(): Promise<any[]> {
  try {
    const { blobs } = await list();
    return blobs;
  } catch (error) {
    console.error('Error listing blobs:', error);
    return [];
  }
}

/**
 * Save a file temporarily for processing
 */
export async function saveFileTemporarily(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  const tempPath = join(tmpdir(), file.name);
  await writeFile(tempPath, buffer);
  
  return tempPath;
}

/**
 * Generate a unique filename for uploads
 */
export function generateUniqueFilename(originalName: string, prefix?: string): string {
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  const extension = originalName.split('.').pop() || 'jpg';
  const baseName = originalName.split('.')[0] || 'upload';
  
  return `${prefix || 'upload'}-${baseName}-${timestamp}-${randomSuffix}.${extension}`;
} 