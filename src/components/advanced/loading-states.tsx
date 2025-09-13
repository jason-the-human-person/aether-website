'use client';

import React from 'react';
import { cn } from '../lib/utils';

// Skeleton Components
interface SkeletonProps {
  className?: string;
  variant?: 'default' | 'circular' | 'rectangular' | 'text';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  className,
  variant = 'default',
  width,
  height,
  lines = 1
}: SkeletonProps) {
  const baseClasses = "animate-skeleton bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 bg-[length:200%_100%]";

  const variantClasses = {
    default: "rounded-lg",
    circular: "rounded-full",
    rectangular: "rounded-none",
    text: "rounded h-4"
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(baseClasses, variantClasses.text)}
            style={{
              width: i === lines - 1 ? '75%' : '100%',
              height: height || '1rem'
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClasses, variantClasses[variant], className)}
      style={{
        width: width || (variant === 'circular' ? '40px' : '100%'),
        height: height || (variant === 'circular' ? '40px' : '20px')
      }}
    />
  );
}

// Card Skeleton
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("p-6 bg-white rounded-xl border border-neutral-200 shadow-sm", className)}>
      <div className="flex items-center gap-3 mb-4">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="flex-1">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" className="mt-2" />
        </div>
      </div>
      <Skeleton variant="text" lines={3} />
      <div className="flex gap-2 mt-4">
        <Skeleton width={80} height={32} />
        <Skeleton width={100} height={32} />
      </div>
    </div>
  );
}

// Table Skeleton
export function TableSkeleton({
  rows = 5,
  columns = 4,
  className
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} height={20} />
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} height={16} />
          ))}
        </div>
      ))}
    </div>
  );
}

// Dashboard Skeleton
export function DashboardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-8", className)}>
      {/* Header */}
      <div className="h-32 bg-gradient-to-r from-neutral-200 to-neutral-300 rounded-2xl animate-skeleton" />

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CardSkeleton className="h-96" />
        </div>
        <div>
          <CardSkeleton className="h-96" />
        </div>
      </div>
    </div>
  );
}

// Loading Spinner Variants
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'dots' | 'pulse' | 'bars';
  color?: string;
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  variant = 'default',
  color = 'rgb(59 130 246)',
  className
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  if (variant === 'dots') {
    return (
      <div className={cn("flex items-center gap-1", className)}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={cn("rounded-full animate-dots", sizeClasses.sm)}
            style={{
              backgroundColor: color,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div
        className={cn("rounded-full animate-pulse-soft", sizeClasses[size], className)}
        style={{ backgroundColor: color }}
      />
    );
  }

  if (variant === 'bars') {
    return (
      <div className={cn("flex items-center gap-1", className)}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="w-1 animate-bounce-soft"
            style={{
              height: `${16 + i * 4}px`,
              backgroundColor: color,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "animate-spinner rounded-full border-2 border-transparent",
        sizeClasses[size],
        className
      )}
      style={{
        borderTopColor: color,
        borderRightColor: color
      }}
    />
  );
}

// Page Loading Component
interface PageLoadingProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function PageLoading({
  title = "Loading...",
  subtitle,
  className
}: PageLoadingProps) {
  return (
    <div className={cn(
      "min-h-screen bg-neutral-50 flex items-center justify-center p-4",
      className
    )}>
      <div className="text-center space-y-6 animate-fade-in">
        <LoadingSpinner size="lg" />
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          {subtitle && (
            <p className="text-gray-600">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Content Loading Placeholder
interface ContentLoadingProps {
  lines?: number;
  showAvatar?: boolean;
  showImage?: boolean;
  className?: string;
}

export function ContentLoading({
  lines = 3,
  showAvatar = false,
  showImage = false,
  className
}: ContentLoadingProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {showAvatar && (
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" width={48} height={48} />
          <div className="flex-1">
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="30%" className="mt-2" />
          </div>
        </div>
      )}

      {showImage && (
        <Skeleton height={200} className="rounded-xl" />
      )}

      <Skeleton variant="text" lines={lines} />

      <div className="flex gap-2">
        <Skeleton width={80} height={32} />
        <Skeleton width={100} height={32} />
      </div>
    </div>
  );
}

// Button Loading State
interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: React.ReactNode;
  loadingText?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingButton({
  loading = false,
  children,
  loadingText,
  className,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "bg-primary-500 text-white hover:bg-primary-600 px-4 py-2",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <LoadingSpinner size="sm" color="currentColor" />
      )}
      {loading ? (loadingText || 'Loading...') : children}
    </button>
  );
}

// Loading Overlay
interface LoadingOverlayProps {
  isLoading: boolean;
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
  variant?: 'overlay' | 'replace' | 'inline';
}

export function LoadingOverlay({
  isLoading,
  children,
  loadingText = "Loading...",
  className,
  variant = 'overlay'
}: LoadingOverlayProps) {
  if (variant === 'replace' && isLoading) {
    return (
      <div className={cn("flex flex-col items-center justify-center p-8 space-y-4", className)}>
        <LoadingSpinner size="lg" />
        <p className="text-gray-600 font-medium">{loadingText}</p>
      </div>
    );
  }

  if (variant === 'inline' && isLoading) {
    return (
      <div className={cn("flex items-center gap-3 p-4", className)}>
        <LoadingSpinner size="sm" />
        <p className="text-gray-600">{loadingText}</p>
      </div>
    );
  }

  // Overlay variant (default)
  return (
    <div className={cn("relative", className)}>
      {children}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
          <div className="flex flex-col items-center space-y-3">
            <LoadingSpinner size="lg" />
            <p className="text-gray-600 font-medium">{loadingText}</p>
          </div>
        </div>
      )}
    </div>
  );
}
