'use client';

import React, { useState, useCallback } from 'react';
import { 
  Menu, 
  X, 
  Home, 
  Search, 
  Bell, 
  User,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { EnhancedButton } from './enhanced-button';
import { cn } from '../lib/utils';

export interface MobileNavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  active?: boolean;
  onClick?: () => void;
}

export interface MobileNavigationProps {
  items: MobileNavItem[];
  user?: {
    name?: string;
    email?: string;
    image?: string;
    initials?: string;
  };
  onSignOut?: () => void;
  className?: string;
  variant?: 'default' | 'bottom-tabs' | 'drawer';
}

// Bottom Tab Navigation (Mobile-first)
export function BottomTabNavigation({
  items,
  className
}: {
  items: MobileNavItem[];
  className?: string;
}) {
  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden",
      "backdrop-blur-md bg-white/95",
      className
    )}>
      <div className="grid grid-cols-5 h-16">
        {items.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className={cn(
              "flex flex-col items-center justify-center gap-1 px-2 py-2 transition-all duration-200",
              item.active 
                ? "text-primary-600 bg-primary-50" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            )}
          >
            <div className="relative">
              {item.icon}
              {item.badge && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </div>
            <span className="text-xs font-medium truncate">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Slide-out Drawer Navigation
export function DrawerNavigation({
  items,
  user,
  onSignOut,
  isOpen,
  onClose,
  className
}: {
  items: MobileNavItem[];
  user?: MobileNavigationProps['user'];
  onSignOut?: () => void;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div className={cn(
        "fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 md:hidden",
        isOpen ? "translate-x-0" : "-translate-x-full",
        className
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">AetherNest</h2>
              <p className="text-xs text-gray-500">Property Management</p>
            </div>
          </div>
          
          <EnhancedButton variant="ghost" size="icon-sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </EnhancedButton>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {user.initials || user.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {user.name || 'User'}
                </p>
                <p className="text-sm text-gray-500 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-4">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                item.onClick?.();
                onClose();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200",
                item.active 
                  ? "bg-primary-50 text-primary-700 border-r-2 border-primary-600" 
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <span className="w-5 h-5">{item.icon}</span>
              <span className="flex-1 font-medium">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Footer */}
        {onSignOut && (
          <div className="p-4 border-t border-gray-200">
            <EnhancedButton
              variant="outline"
              className="w-full"
              onClick={onSignOut}
              leftIcon={<LogOut className="h-4 w-4" />}
            >
              Sign Out
            </EnhancedButton>
          </div>
        )}
      </div>
    </>
  );
}

// Mobile Navigation Toggle Button
export function MobileNavToggle({
  isOpen,
  onToggle,
  className
}: {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <EnhancedButton
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className={cn("md:hidden", className)}
    >
      {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </EnhancedButton>
  );
}

// Main Mobile Navigation Component
export function MobileNavigation({
  items,
  user,
  onSignOut,
  className,
  variant = 'drawer'
}: MobileNavigationProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen(prev => !prev);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  if (variant === 'bottom-tabs') {
    return <BottomTabNavigation items={items} className={className} />;
  }

  return (
    <>
      <MobileNavToggle 
        isOpen={isDrawerOpen} 
        onToggle={toggleDrawer}
        className={className}
      />
      
      <DrawerNavigation
        items={items}
        user={user}
        onSignOut={onSignOut}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />
    </>
  );
}

// PWA Install Prompt Component
export function PWAInstallPrompt({
  onInstall,
  onDismiss,
  className
}: {
  onInstall?: () => void;
  onDismiss?: () => void;
  className?: string;
}) {
  return (
    <div className={cn(
      "fixed bottom-20 left-4 right-4 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-40 md:hidden",
      "animate-slide-in-top",
      className
    )}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <Home className="h-5 w-5 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">Install AetherNest</h3>
          <p className="text-sm text-gray-600">Get the full app experience on your device</p>
        </div>
        
        <div className="flex items-center gap-2">
          <EnhancedButton
            variant="ghost"
            size="sm"
            onClick={onDismiss}
          >
            <X className="h-4 w-4" />
          </EnhancedButton>
        </div>
      </div>
      
      <div className="flex gap-2 mt-3">
        <EnhancedButton
          variant="outline"
          size="sm"
          onClick={onDismiss}
          className="flex-1"
        >
          Not now
        </EnhancedButton>
        <EnhancedButton
          variant="default"
          size="sm"
          onClick={onInstall}
          className="flex-1"
        >
          Install
        </EnhancedButton>
      </div>
    </div>
  );
}