export interface FileUpload {
    file: File;
    category: 'lease' | 'maintenance' | 'photo' | 'document';
    propertyId?: string;
    unitId?: string;
    maintenanceId?: string;
    leaseId?: string;
    description?: string;
}
export interface FileRecord {
    id: string;
    fileName: string;
    fileUrl: string;
    category: string;
    relatedEntityType: string;
    relatedEntityId: string;
    organizationId: string;
    uploadedById: string | null;
    createdAt: Date;
    updatedAt: Date;
    expirationDate?: Date | null;
}
export declare class FileManagement {
    static uploadFile(upload: FileUpload, userId: string): Promise<FileRecord>;
    static getFiles(filters: {
        category?: string;
        uploadedBy?: string;
    }): Promise<FileRecord[]>;
    static deleteFile(fileId: string): Promise<void>;
    static generateLeasePDF(leaseId: string): Promise<Buffer>;
    static uploadMaintenancePhoto(maintenanceId: string, file: File, description: string, userId: string): Promise<FileRecord>;
    static uploadLeaseDocument(leaseId: string, file: File, description: string, userId: string): Promise<FileRecord>;
    static getMaintenancePhotos(maintenanceId: string): Promise<FileRecord[]>;
    static getLeaseDocuments(leaseId: string): Promise<FileRecord[]>;
    static getPropertyDocuments(propertyId: string): Promise<FileRecord[]>;
    static searchFiles(query: string): Promise<FileRecord[]>;
    static getFileStats(): Promise<{
        totalFiles: number;
        totalSize: number;
        filesByCategory: Record<string, number>;
    }>;
}
//# sourceMappingURL=file-management.d.ts.map