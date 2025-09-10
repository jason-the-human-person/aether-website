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
export declare function uploadToBlob(file: File | Buffer, filename?: string): Promise<BlobUploadResult>;
/**
 * Delete a file from Vercel Blob
 */
export declare function deleteFromBlob(blobId: string): Promise<BlobDeleteResult>;
/**
 * List all blobs (useful for cleanup)
 */
export declare function listBlobs(): Promise<any[]>;
/**
 * Save a file temporarily for processing
 */
export declare function saveFileTemporarily(file: File): Promise<string>;
/**
 * Generate a unique filename for uploads
 */
export declare function generateUniqueFilename(originalName: string, prefix?: string): string;
//# sourceMappingURL=blob.d.ts.map