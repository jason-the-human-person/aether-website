'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Upload, X, File, Image, FileText, Music, Video, Archive, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export interface FileUploadFile {
  id: string;
  file: File;
  preview?: string;
  progress?: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
}

export interface FileUploadProps {
  multiple?: boolean;
  accept?: string;
  maxSize?: number; // in bytes
  maxFiles?: number;
  onFilesChange?: (files: FileUploadFile[]) => void;
  onUpload?: (files: FileUploadFile[]) => Promise<void>;
  showPreview?: boolean;
  showProgress?: boolean;
  className?: string;
  disabled?: boolean;
  dragActive?: boolean;
}

export function FileUpload({
  multiple = false,
  accept,
  maxSize = 10 * 1024 * 1024, // 10MB default
  maxFiles = 10,
  onFilesChange,
  onUpload,
  showPreview = true,
  showProgress = true,
  className = '',
  disabled = false,
  dragActive = false,
}: FileUploadProps) {
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generate unique ID for files
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Get file icon based on type
  const getFileIcon = (file: File) => {
    const type = file.type.split('/')[0];
    switch (type) {
      case 'image':
        return <Image className="w-8 h-8 text-blue-500" />;
      case 'text':
        return <FileText className="w-8 h-8 text-green-500" />;
      case 'audio':
        return <Music className="w-8 h-8 text-purple-500" />;
      case 'video':
        return <Video className="w-8 h-8 text-red-500" />;
      case 'application':
        if (file.name.endsWith('.zip') || file.name.endsWith('.rar')) {
          return <Archive className="w-8 h-8 text-orange-500" />;
        }
        return <File className="w-8 h-8 text-gray-500" />;
      default:
        return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Validate file
  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize) {
      return `File size exceeds ${formatFileSize(maxSize)}`;
    }

    if (accept) {
      const acceptedTypes = accept.split(',').map(type => type.trim());
      const fileType = file.type;
      const fileExtension = '.' + file.name.split('.').pop();

      const isAccepted = acceptedTypes.some(type => {
        if (type.startsWith('.')) {
          return fileExtension.toLowerCase() === type.toLowerCase();
        }
        return fileType === type || fileType.startsWith(type.replace('*', ''));
      });

      if (!isAccepted) {
        return `File type not allowed. Accepted: ${accept}`;
      }
    }

    return null;
  };

  // Add files
  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);
    const validFiles: FileUploadFile[] = [];

    fileArray.forEach(file => {
      const error = validateFile(file);
      if (error) {
        console.warn(`File ${file.name} rejected:`, error);
        return;
      }

      const fileId = generateId();
      const fileObj: FileUploadFile = {
        id: fileId,
        file,
        status: 'uploading',
        progress: 0,
      };

      // Generate preview for images
      if (file.type.startsWith('image/') && showPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFiles(prev => prev.map(f =>
            f.id === fileId ? { ...f, preview: e.target?.result as string } : f
          ));
        };
        reader.readAsDataURL(file);
      }

      validFiles.push(fileObj);
    });

    if (validFiles.length > 0) {
      const updatedFiles = multiple ? [...files, ...validFiles] : validFiles;
      const finalFiles = updatedFiles.slice(-maxFiles); // Keep only the last maxFiles
      setFiles(finalFiles);
      onFilesChange?.(finalFiles);
    }
  }, [files, multiple, maxFiles, showPreview, onFilesChange]);

  // Remove file
  const removeFile = useCallback((fileId: string) => {
    setFiles(prev => {
      const updated = prev.filter(f => f.id !== fileId);
      onFilesChange?.(updated);
      return updated;
    });
  }, [onFilesChange]);

  // Handle file input change
  const handleFileInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      addFiles(selectedFiles);
      // Reset input value to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [addFiles]);

  // Handle drag and drop
  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);

    if (disabled) return;

    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles.length > 0) {
      addFiles(droppedFiles);
    }
  }, [disabled, addFiles]);

  // Handle upload
  const handleUpload = useCallback(async () => {
    if (!onUpload || files.length === 0) return;

    setIsUploading(true);
    try {
      // Simulate upload progress
      const filesWithProgress = files.map(file => ({ ...file, progress: 0 }));
      setFiles(filesWithProgress);

      // Update progress for each file
      for (let i = 0; i < filesWithProgress.length; i++) {
        const file = filesWithProgress[i];
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setFiles(prev => prev.map(f =>
            f.id === file.id ? { ...f, progress } : f
          ));
        }
      }

      // Mark files as completed
      setFiles(prev => prev.map(f => ({ ...f, status: 'completed' as const })));

      // Call upload handler
      await onUpload(files);
    } catch (error) {
      console.error('Upload failed:', error);
      setFiles(prev => prev.map(f => ({
        ...f,
        status: 'error' as const,
        error: 'Upload failed'
      })));
    } finally {
      setIsUploading(false);
    }
  }, [onUpload, files]);

  // Open file picker
  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        accept={accept}
        onChange={handleFileInputChange}
        className="hidden"
        disabled={disabled}
      />

      {/* Drop Zone */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
          ${isDragOver
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={!disabled ? openFilePicker : undefined}
      >
        <div className="space-y-4">
          <Upload className={`mx-auto h-12 w-12 ${isDragOver ? 'text-blue-500' : 'text-gray-400'
            }`} />
          <div>
            <p className="text-lg font-medium text-gray-900">
              {isDragOver ? 'Drop files here' : 'Drag and drop files here'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openFilePicker();
                }}
                className="text-blue-600 hover:text-blue-500 font-medium"
                disabled={disabled}
              >
                browse files
              </button>
            </p>
          </div>
          <div className="text-xs text-gray-500">
            {accept && `Accepted formats: ${accept}`}
            {maxSize && ` • Max size: ${formatFileSize(maxSize)}`}
            {maxFiles > 1 && ` • Max files: ${maxFiles}`}
          </div>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Selected Files ({files.length})
            </h3>
            {onUpload && (
              <Button
                onClick={handleUpload}
                disabled={isUploading || disabled}
                className="bg-green-600 hover:bg-green-700"
              >
                {isUploading ? 'Uploading...' : 'Upload All'}
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((fileObj) => (
              <div
                key={fileObj.id}
                className="border border-gray-200 rounded-lg p-4 space-y-3"
              >
                {/* File Preview */}
                {showPreview && fileObj.preview && fileObj.file.type.startsWith('image/') ? (
                  <div className="relative">
                    <img
                      src={fileObj.preview}
                      alt={fileObj.file.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeFile(fileObj.id)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {getFileIcon(fileObj.file)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {fileObj.file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(fileObj.file.size)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFile(fileObj.id)}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Upload Progress */}
                {showProgress && fileObj.status === 'uploading' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Uploading...</span>
                      <span>{fileObj.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${fileObj.progress || 0}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Status */}
                {fileObj.status === 'completed' && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Uploaded successfully
                  </div>
                )}

                {fileObj.status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    {fileObj.error || 'Upload failed'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
