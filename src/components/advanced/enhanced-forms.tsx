'use client';

import React, { useState, useCallback, useRef } from 'react';
import { 
  Upload, 
  X, 
  Check, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Search,
  ChevronDown,
  Calendar,
  Clock,
  FileText,
  Image as ImageIcon,
  Video,
  File
} from 'lucide-react';
import { EnhancedButton } from '@/components/advanced/enhanced-button';
import { cn } from '@/lib/utils';

// Enhanced File Upload Component
interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  onFilesSelected?: (files: File[]) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
  preview?: boolean;
  dragDropText?: string;
  browseText?: string;
}

export function EnhancedFileUpload({
  accept = "*/*",
  multiple = false,
  maxSize = 10,
  onFilesSelected,
  onError,
  className,
  disabled = false,
  preview = true,
  dragDropText = "Drag and drop files here, or click to browse",
  browseText = "Browse Files"
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`;
    }
    return null;
  };

  const processFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    
    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        onError?.(error);
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      setUploadedFiles(prev => multiple ? [...prev, ...validFiles] : validFiles);
      onFilesSelected?.(validFiles);

      // Generate previews for images
      if (preview) {
        validFiles.forEach(file => {
          if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
              setPreviews(prev => [...prev, e.target?.result as string]);
            };
            reader.readAsDataURL(file);
          }
        });
      }
    }
  }, [multiple, onFilesSelected, onError, preview, maxSize]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (disabled) return;
    
    const files = e.dataTransfer.files;
    processFiles(files);
  }, [disabled, processFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      processFiles(files);
    }
  }, [processFiles]);

  const removeFile = useCallback((index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  }, []);

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <ImageIcon className="h-4 w-4" />;
    if (file.type.startsWith('video/')) return <Video className="h-4 w-4" />;
    if (file.type.includes('pdf') || file.type.includes('document')) return <FileText className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Drop Zone */}
      <div
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200",
          isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-primary-400 hover:bg-gray-50"
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <Upload className={cn(
          "h-10 w-10 mx-auto mb-4 transition-colors",
          isDragging ? "text-primary-500" : "text-gray-400"
        )} />
        
        <p className="text-gray-600 mb-2">{dragDropText}</p>
        
        <EnhancedButton
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          {browseText}
        </EnhancedButton>
        
        <p className="text-xs text-gray-500 mt-2">
          Maximum file size: {maxSize}MB
        </p>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled}
      />

      {/* File List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Uploaded Files</h4>
          {uploadedFiles.map((file, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              {getFileIcon(file)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <EnhancedButton
                variant="ghost"
                size="icon-sm"
                onClick={() => removeFile(index)}
                className="h-6 w-6 text-gray-400 hover:text-red-500"
              >
                <X className="h-4 w-4" />
              </EnhancedButton>
            </div>
          ))}
        </div>
      )}

      {/* Image Previews */}
      {preview && previews.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {previews.map((preview, index) => (
            <div key={index} className="relative group">
              <img
                src={preview}
                alt={`Preview ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg"
              />
              <EnhancedButton
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  removeFile(index);
                  setPreviews(prev => prev.filter((_, i) => i !== index));
                }}
                className="absolute top-1 right-1 h-6 w-6 bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </EnhancedButton>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Enhanced Input with validation states
interface EnhancedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

export function EnhancedInput({
  label,
  error,
  success,
  helper,
  leftIcon,
  rightIcon,
  loading,
  className,
  type,
  ...props
}: EnhancedInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        
        <input
          type={inputType}
          className={cn(
            "flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm transition-all duration-200",
            "placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
            "disabled:cursor-not-allowed disabled:opacity-50",
            leftIcon && "pl-10",
            (rightIcon || isPassword || loading) && "pr-10",
            error && "border-red-500 focus:ring-red-500",
            success && "border-green-500 focus:ring-green-500",
            isFocused && "ring-2 ring-primary-500 border-transparent",
            className
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          {loading && (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
          )}
          
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
          
          {rightIcon && !isPassword && !loading && (
            <div className="text-gray-400">
              {rightIcon}
            </div>
          )}
        </div>
      </div>
      
      {(error || success || helper) && (
        <div className="flex items-center gap-2 text-xs">
          {error && (
            <>
              <AlertCircle className="h-3 w-3 text-red-500" />
              <span className="text-red-600">{error}</span>
            </>
          )}
          
          {success && !error && (
            <>
              <Check className="h-3 w-3 text-green-500" />
              <span className="text-green-600">{success}</span>
            </>
          )}
          
          {helper && !error && !success && (
            <span className="text-gray-500">{helper}</span>
          )}
        </div>
      )}
    </div>
  );
}

// Auto-save form wrapper
interface AutoSaveFormProps {
  children: React.ReactNode;
  onSave?: (data: FormData) => Promise<void>;
  saveInterval?: number;
  className?: string;
}

export function AutoSaveForm({
  children,
  onSave,
  saveInterval = 30000, // 30 seconds
  className
}: AutoSaveFormProps) {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSave = useCallback(async () => {
    if (!onSave || !formRef.current || isSaving) return;

    setIsSaving(true);
    try {
      const formData = new FormData(formRef.current);
      await onSave(formData);
      setLastSaved(new Date());
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setIsSaving(false);
    }
  }, [onSave, isSaving]);

  // Auto-save effect
  React.useEffect(() => {
    if (!onSave || saveInterval <= 0) return;

    const interval = setInterval(handleSave, saveInterval);
    return () => clearInterval(interval);
  }, [handleSave, saveInterval, onSave]);

  return (
    <form ref={formRef} className={cn("space-y-6", className)}>
      {children}
      
      {/* Auto-save status */}
      {onSave && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {isSaving ? (
            <>
              <div className="h-3 w-3 animate-spin rounded-full border border-gray-400 border-t-transparent" />
              <span>Saving...</span>
            </>
          ) : lastSaved ? (
            <>
              <Check className="h-3 w-3 text-green-500" />
              <span>Last saved: {lastSaved.toLocaleTimeString()}</span>
            </>
          ) : (
            <span>Auto-save enabled</span>
          )}
        </div>
      )}
    </form>
  );
}

// Rich Text Editor (simplified)
interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function RichTextEditor({
  value = '',
  onChange,
  placeholder = 'Start typing...',
  className,
  disabled = false
}: RichTextEditorProps) {
  const [content, setContent] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setContent(newValue);
    onChange?.(newValue);
  }, [onChange]);

  return (
    <div className={cn("space-y-2", className)}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 border border-gray-300 rounded-t-lg bg-gray-50">
        <EnhancedButton variant="ghost" size="icon-sm" disabled={disabled}>
          <FileText className="h-4 w-4" />
        </EnhancedButton>
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <span className="text-xs text-gray-500">Rich text formatting</span>
      </div>
      
      {/* Editor */}
      <textarea
        value={content}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={cn(
          "w-full min-h-32 p-3 border border-gray-300 rounded-b-lg resize-y transition-all duration-200",
          "placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50",
          isFocused && "ring-2 ring-primary-500 border-transparent"
        )}
        rows={6}
      />
    </div>
  );
}

// Advanced Search Component
interface AdvancedSearchProps {
  onSearch?: (query: string, filters: Record<string, any>) => void;
  placeholder?: string;
  filters?: Array<{
    key: string;
    label: string;
    type: 'select' | 'date' | 'range';
    options?: Array<{ label: string; value: string }>;
  }>;
  className?: string;
}

export function AdvancedSearch({
  onSearch,
  placeholder = "Search...",
  filters = [],
  className
}: AdvancedSearchProps) {
  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = useCallback(() => {
    onSearch?.(query, activeFilters);
  }, [query, activeFilters, onSearch]);

  const handleFilterChange = useCallback((key: string, value: any) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Search Input */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          />
        </div>
        
        <EnhancedButton onClick={handleSearch}>
          Search
        </EnhancedButton>
        
        {filters.length > 0 && (
          <EnhancedButton
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            rightIcon={<ChevronDown className={cn("h-4 w-4 transition-transform", showFilters && "rotate-180")} />}
          >
            Filters
          </EnhancedButton>
        )}
      </div>

      {/* Filters */}
      {showFilters && filters.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
          {filters.map((filter) => (
            <div key={filter.key} className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                {filter.label}
              </label>
              
              {filter.type === 'select' && filter.options && (
                <select
                  value={activeFilters[filter.key] || ''}
                  onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">All</option>
                  {filter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
              
              {filter.type === 'date' && (
                <input
                  type="date"
                  value={activeFilters[filter.key] || ''}
                  onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}
            </div>
          ))}
          
          <div className="flex items-end">
            <EnhancedButton
              variant="outline"
              size="sm"
              onClick={() => {
                setActiveFilters({});
                setQuery('');
              }}
              className="w-full"
            >
              Clear All
            </EnhancedButton>
          </div>
        </div>
      )}
    </div>
  );
}