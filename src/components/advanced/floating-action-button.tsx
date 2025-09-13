'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Plus, X, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface FloatingActionItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  disabled?: boolean;
  badge?: string | number;
  description?: string;
}

export interface FloatingActionButtonProps {
  items: FloatingActionItem[];
  mainIcon?: React.ReactNode;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  direction?: 'up' | 'down' | 'left' | 'right';
  spacing?: number;
  showLabels?: boolean;
  className?: string;
  disabled?: boolean;
  autoHide?: boolean;
  autoHideDelay?: number;
  onStateChange?: (isOpen: boolean) => void;
}

export function FloatingActionButton({
  items,
  mainIcon = <Plus className="w-5 h-5" />,
  position = 'bottom-right',
  direction = 'up',
  spacing = 16,
  showLabels = true,
  className = '',
  disabled = false,
  autoHide = false,
  autoHideDelay = 3000,
  onStateChange,
}: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-hide functionality
  useEffect(() => {
    if (!autoHide || isOpen || isHovered) return;

    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, autoHideDelay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [autoHide, autoHideDelay, isOpen, isHovered]);

  // Show on scroll or interaction
  useEffect(() => {
    const handleScroll = () => setIsVisible(true);
    const handleMouseMove = () => setIsVisible(true);

    if (autoHide) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      document.addEventListener('mousemove', handleMouseMove, { passive: true });

      return () => {
        window.removeEventListener('scroll', handleScroll);
        document.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, [autoHide]);

  // Handle main button click
  const handleMainClick = useCallback(() => {
    if (disabled) return;

    const newState = !isOpen;
    setIsOpen(newState);
    onStateChange?.(newState);

    // Reset auto-hide when opening
    if (newState && autoHide) {
      setIsVisible(true);
    }
  }, [disabled, isOpen, onStateChange, autoHide]);

  // Handle item click
  const handleItemClick = useCallback((item: FloatingActionItem) => {
    if (item.disabled) return;

    item.onClick();
    setIsOpen(false);
    onStateChange?.(false);
  }, [onStateChange]);

  // Handle container hover
  const handleContainerHover = useCallback((hovered: boolean) => {
    setIsHovered(hovered);
    if (hovered && autoHide) {
      setIsVisible(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  }, [autoHide]);

  // Get position classes
  const getPositionClasses = () => {
    const baseClasses = 'fixed z-50';

    switch (position) {
      case 'bottom-right':
        return `${baseClasses} bottom-6 right-6`;
      case 'bottom-left':
        return `${baseClasses} bottom-6 left-6`;
      case 'top-right':
        return `${baseClasses} top-6 right-6`;
      case 'top-left':
        return `${baseClasses} top-6 left-6`;
      default:
        return `${baseClasses} bottom-6 right-6`;
    }
  };

  // Get direction classes and styles
  const getDirectionStyles = () => {
    switch (direction) {
      case 'up':
        return {
          containerClass: 'flex-col-reverse',
          itemStyle: (index: number): React.CSSProperties => ({
            transform: `translateY(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
          }),
        };
      case 'down':
        return {
          containerClass: 'flex-col',
          itemStyle: (index: number): React.CSSProperties => ({
            transform: `translateY(-${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
          }),
        };
      case 'left':
        return {
          containerClass: 'flex-row-reverse',
          itemStyle: (index: number): React.CSSProperties => ({
            transform: `translateX(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
          }),
        };
      case 'right':
        return {
          containerClass: 'flex-row',
          itemStyle: (index: number): React.CSSProperties => ({
            transform: `translateX(-${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
          }),
        };
      default:
        return {
          containerClass: 'flex-col-reverse',
          itemStyle: (index: number): React.CSSProperties => ({
            transform: `translateY(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
          }),
        };
    }
  };

  const { containerClass, itemStyle } = getDirectionStyles();

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className={cn(getPositionClasses(), className)}
      onMouseEnter={() => handleContainerHover(true)}
      onMouseLeave={() => handleContainerHover(false)}
    >
      {/* Action Items */}
      <div className={cn('flex items-center', containerClass)}>
        {items.map((item, index) => (
          <div
            key={item.id}
            className="mb-2 last:mb-0 transition-all duration-300 ease-out"
            style={itemStyle(index)}
          >
            <div className="flex items-center gap-2">
              {/* Item Label */}
              {showLabels && isOpen && (
                <div className="flex flex-col items-end">
                  <span className="text-sm font-medium text-gray-900 bg-white px-3 py-1 rounded-lg shadow-lg border border-gray-200 whitespace-nowrap">
                    {item.label}
                  </span>
                  {item.description && (
                    <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded shadow-lg border border-gray-200 mt-1 max-w-32 text-right">
                      {item.description}
                    </span>
                  )}
                </div>
              )}

              {/* Item Button */}
              <Button
                variant={item.variant || 'default'}
                size="sm"
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
                className={cn(
                  'h-12 w-12 rounded-full shadow-lg transition-all duration-200',
                  'hover:scale-110 active:scale-95',
                  item.disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {item.icon}
                {item.badge && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Main Button */}
      <Button
        variant="default"
        size="lg"
        onClick={handleMainClick}
        disabled={disabled}
        className={cn(
          'h-14 w-14 rounded-full shadow-lg transition-all duration-300',
          'hover:scale-110 active:scale-95',
          isOpen && 'rotate-45',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : mainIcon}
      </Button>
    </div>
  );
}

// Quick action FAB for common actions
export function QuickActionFAB({
  primaryAction,
  secondaryActions = [],
  className = '',
}: {
  primaryAction: FloatingActionItem;
  secondaryActions?: FloatingActionItem[];
  className?: string;
}) {
  const allActions = [primaryAction, ...secondaryActions];

  return (
    <FloatingActionButton
      items={allActions}
      mainIcon={primaryAction.icon}
      showLabels={false}
      className={className}
    />
  );
}

// Context-aware FAB that shows different actions based on page
export function ContextualFAB({
  context,
  className = '',
}: {
  context: 'dashboard' | 'properties' | 'tenants' | 'maintenance' | 'financials';
  className?: string;
}) {
  const getContextActions = (): FloatingActionItem[] => {
    switch (context) {
      case 'dashboard':
        return [
          {
            id: 'quick-report',
            label: 'Quick Report',
            icon: <ChevronUp className="w-5 h-5" />,
            onClick: () => console.log('Quick Report'),
          },
          {
            id: 'add-property',
            label: 'Add Property',
            icon: <Plus className="w-5 h-5" />,
            onClick: () => console.log('Add Property'),
          },
        ];
      case 'properties':
        return [
          {
            id: 'add-property',
            label: 'Add Property',
            icon: <Plus className="w-5 h-5" />,
            onClick: () => console.log('Add Property'),
          },
          {
            id: 'import-properties',
            label: 'Import Properties',
            icon: <ChevronDown className="w-5 h-5" />,
            onClick: () => console.log('Import Properties'),
          },
        ];
      case 'tenants':
        return [
          {
            id: 'add-tenant',
            label: 'Add Tenant',
            icon: <Plus className="w-5 h-5" />,
            onClick: () => console.log('Add Tenant'),
          },
        ];
      case 'maintenance':
        return [
          {
            id: 'create-request',
            label: 'Create Request',
            icon: <Plus className="w-5 h-5" />,
            onClick: () => console.log('Create Request'),
          },
        ];
      case 'financials':
        return [
          {
            id: 'add-transaction',
            label: 'Add Transaction',
            icon: <Plus className="w-5 h-5" />,
            onClick: () => console.log('Add Transaction'),
          },
        ];
      default:
        return [];
    }
  };

  return (
    <FloatingActionButton
      items={getContextActions()}
      className={className}
    />
  );
}
