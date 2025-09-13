'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Home,
  Settings,
  Users,
  Building2,
  DollarSign,
  FileText,
  BarChart3,
  Wrench,
  Calendar,
  Bell,
  Menu,
  X
} from 'lucide-react';
import { Command } from 'cmdk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string | number;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  onClick?: () => void;
  isActive?: boolean;
  isDisabled?: boolean;
}

export interface SidebarSection {
  id: string;
  title: string;
  items: SidebarItem[];
  isCollapsible?: boolean;
  isCollapsed?: boolean;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface SmartSidebarProps {
  sections: SidebarSection[];
  isCollapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  searchable?: boolean;
  showSectionTitles?: boolean;
  className?: string;
  onItemClick?: (item: SidebarItem, sectionId: string) => void;
  mobileOpen?: boolean;
  onMobileToggle?: (open: boolean) => void;
  showMobileOverlay?: boolean;
}

export function SmartSidebar({
  sections,
  isCollapsed = false,
  onCollapseChange,
  searchable = true,
  showSectionTitles = true,
  className = '',
  onItemClick,
  mobileOpen = false,
  onMobileToggle,
  showMobileOverlay = true,
}: SmartSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [localCollapsed, setLocalCollapsed] = useState(isCollapsed);

  // Handle collapse toggle
  const handleCollapseToggle = useCallback(() => {
    const newCollapsed = !localCollapsed;
    setLocalCollapsed(newCollapsed);
    onCollapseChange?.(newCollapsed);
  }, [localCollapsed, onCollapseChange]);

  // Handle section collapse toggle
  const handleSectionCollapse = useCallback((sectionId: string) => {
    setCollapsedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  }, []);

  // Filter sections and items based on search
  const filteredSections = useMemo(() => {
    if (!searchTerm) return sections;

    return sections.map(section => ({
      ...section,
      items: section.items.filter(item =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(section => section.items.length > 0);
  }, [sections, searchTerm]);

  // Handle item click
  const handleItemClick = useCallback((item: SidebarItem, sectionId: string) => {
    if (item.isDisabled) return;

    if (item.onClick) {
      item.onClick();
    } else if (onItemClick) {
      onItemClick(item, sectionId);
    }

    // Close mobile sidebar on item click
    if (mobileOpen && onMobileToggle) {
      onMobileToggle(false);
    }
  }, [mobileOpen, onMobileToggle, onItemClick]);

  // Close mobile sidebar
  const closeMobileSidebar = useCallback(() => {
    if (onMobileToggle) {
      onMobileToggle(false);
    }
  }, [onMobileToggle]);

  // Render sidebar item
  const renderSidebarItem = (item: SidebarItem, sectionId: string) => {
    const isActive = item.isActive;
    const isDisabled = item.isDisabled;

    return (
      <button
        key={item.id}
        onClick={() => handleItemClick(item, sectionId)}
        disabled={isDisabled}
        className={cn(
          'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
          'hover:bg-gray-100 hover:text-gray-900',
          isActive && 'bg-blue-50 text-blue-700 hover:bg-blue-100',
          isDisabled && 'opacity-50 cursor-not-allowed hover:bg-transparent hover:text-gray-500',
          localCollapsed && 'justify-center px-2'
        )}
      >
        {item.icon && (
          <span className={cn(
            'flex-shrink-0',
            localCollapsed ? 'w-5 h-5' : 'w-4 h-4'
          )}>
            {item.icon}
          </span>
        )}

        {!localCollapsed && (
          <>
            <span className="flex-1 text-left truncate">{item.label}</span>
            {item.badge && (
              <Badge
                variant={item.badgeVariant || 'secondary'}
                className="ml-auto flex-shrink-0"
              >
                {item.badge}
              </Badge>
            )}
          </>
        )}
      </button>
    );
  };

  // Render sidebar section
  const renderSidebarSection = (section: SidebarSection) => {
    const isSectionCollapsed = collapsedSections.has(section.id);
    const hasItems = section.items.length > 0;

    if (!hasItems) return null;

    return (
      <div key={section.id} className="space-y-2">
        {/* Section Header */}
        {showSectionTitles && !localCollapsed && (
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2">
              {section.icon && (
                <span className="w-4 h-4 text-gray-500">{section.icon}</span>
              )}
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {section.title}
              </h3>
            </div>

            {section.badge && (
              <Badge variant="outline" className="text-xs">
                {section.badge}
              </Badge>
            )}

            {section.isCollapsible && (
              <button
                onClick={() => handleSectionCollapse(section.id)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <ChevronRight
                  className={cn(
                    'w-3 h-3 text-gray-400 transition-transform',
                    isSectionCollapsed && 'rotate-90'
                  )}
                />
              </button>
            )}
          </div>
        )}

        {/* Section Items */}
        {(!section.isCollapsible || !isSectionCollapsed) && (
          <div className="space-y-1">
            {section.items.map(item => renderSidebarItem(item, section.id))}
          </div>
        )}
      </div>
    );
  };

  const sidebarContent = (
    <div className={cn(
      'flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300',
      localCollapsed ? 'w-16' : 'w-64',
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!localCollapsed && (
          <h1 className="text-lg font-semibold text-gray-900">AetherNest</h1>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleCollapseToggle}
          className={cn(
            'h-8 w-8 p-0',
            localCollapsed && 'mx-auto'
          )}
        >
          {localCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Search */}
      {searchable && !localCollapsed && (
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-9"
            />
          </div>
        </div>
      )}

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {filteredSections.map(renderSidebarSection)}
      </div>

      {/* Footer */}
      {!localCollapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </div>
        </div>
      )}
    </div>
  );

  // Mobile overlay
  if (showMobileOverlay && mobileOpen) {
    return (
      <>
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeMobileSidebar}
        />

        {/* Mobile Sidebar */}
        <div className="fixed inset-y-0 left-0 z-50 lg:hidden">
          {sidebarContent}
        </div>
      </>
    );
  }

  // Desktop sidebar
  return sidebarContent;
}

// Mobile sidebar toggle button
export function MobileSidebarToggle({
  isOpen,
  onToggle,
  className = '',
}: {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  className?: string;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onToggle(!isOpen)}
      className={cn('lg:hidden', className)}
    >
      {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
    </Button>
  );
}

// Responsive sidebar wrapper
export function ResponsiveSidebar(props: SmartSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <MobileSidebarToggle
        isOpen={mobileOpen}
        onToggle={setMobileOpen}
        className="fixed top-4 left-4 z-30 lg:hidden"
      />

      <SmartSidebar
        {...props}
        mobileOpen={mobileOpen}
        onMobileToggle={setMobileOpen}
      />
    </>
  );
}
