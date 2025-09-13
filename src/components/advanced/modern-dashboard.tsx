'use client';

import React, { useState, useCallback } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Building2, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  MoreHorizontal
} from 'lucide-react';
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle, EnhancedCardDescription } from './enhanced-card';
import { EnhancedButton } from './enhanced-button';
import { cn } from '../lib/utils';

export interface DashboardMetric {
  id: string;
  label: string;
  value: string | number;
  change?: {
    value: string;
    trend: 'up' | 'down' | 'neutral';
    period?: string;
  };
  icon: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray';
  description?: string;
  onClick?: () => void;
}

export interface DashboardWidget {
  id: string;
  title: string;
  description?: string;
  content: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'ghost';
  }>;
}

interface MetricCardProps {
  metric: DashboardMetric;
  className?: string;
}

export function MetricCard({ metric, className }: MetricCardProps) {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-50',
    green: 'text-green-600 bg-green-50',
    red: 'text-red-600 bg-red-50',
    yellow: 'text-yellow-600 bg-yellow-50',
    purple: 'text-purple-600 bg-purple-50',
    gray: 'text-gray-600 bg-gray-50',
  };

  const changeColorClasses = {
    up: 'text-green-600 bg-green-50',
    down: 'text-red-600 bg-red-50',
    neutral: 'text-gray-600 bg-gray-50',
  };

  const iconColorClass = colorClasses[metric.color || 'blue'];
  const changeColorClass = metric.change ? changeColorClasses[metric.change.trend] : '';

  return (
    <EnhancedCard 
      variant="elevated" 
      className={cn("cursor-pointer group", className)}
      onClick={metric.onClick}
    >
      <EnhancedCardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className={cn("p-2 rounded-lg", iconColorClass)}>
                {metric.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                {metric.description && (
                  <p className="text-xs text-gray-500">{metric.description}</p>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-3xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
              </p>
              
              {metric.change && (
                <div className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium", changeColorClass)}>
                  {metric.change.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : metric.change.trend === 'down' ? (
                    <ArrowDownRight className="h-3 w-3" />
                  ) : null}
                  <span>{metric.change.value}</span>
                  {metric.change.period && (
                    <span className="text-gray-500">• {metric.change.period}</span>
                  )}
                </div>
              )}
            </div>
          </div>
          
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </EnhancedCardContent>
    </EnhancedCard>
  );
}

interface DashboardWidgetProps {
  widget: DashboardWidget;
  className?: string;
}

export function DashboardWidget({ widget, className }: DashboardWidgetProps) {
  const sizeClasses = {
    sm: 'col-span-1',
    md: 'col-span-1 md:col-span-2',
    lg: 'col-span-1 md:col-span-2 lg:col-span-3',
    xl: 'col-span-1 md:col-span-2 lg:col-span-4',
  };

  return (
    <EnhancedCard variant="elevated" className={cn(sizeClasses[widget.size || 'md'], className)}>
      <EnhancedCardHeader>
        <div className="flex items-center justify-between">
          <div>
            <EnhancedCardTitle className="text-lg">{widget.title}</EnhancedCardTitle>
            {widget.description && (
              <EnhancedCardDescription>{widget.description}</EnhancedCardDescription>
            )}
          </div>
          
          {widget.actions && widget.actions.length > 0 && (
            <div className="flex items-center gap-2">
              {widget.actions.map((action, index) => (
                <EnhancedButton
                  key={index}
                  variant={action.variant || 'ghost'}
                  size="sm"
                  onClick={action.onClick}
                >
                  {action.label}
                </EnhancedButton>
              ))}
            </div>
          )}
        </div>
      </EnhancedCardHeader>
      
      <EnhancedCardContent>
        {widget.content}
      </EnhancedCardContent>
    </EnhancedCard>
  );
}

interface DashboardGridProps {
  metrics?: DashboardMetric[];
  widgets?: DashboardWidget[];
  className?: string;
  columns?: 1 | 2 | 3 | 4 | 6;
}

export function DashboardGrid({ 
  metrics = [], 
  widgets = [], 
  className,
  columns = 4 
}: DashboardGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  };

  return (
    <div className={cn("space-y-8", className)}>
      {/* Metrics Grid */}
      {metrics.length > 0 && (
        <div className={cn("grid gap-4", gridClasses[columns])}>
          {metrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>
      )}
      
      {/* Widgets Grid */}
      {widgets.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {widgets.map((widget) => (
            <DashboardWidget key={widget.id} widget={widget} />
          ))}
        </div>
      )}
    </div>
  );
}

// Quick stats component for hero sections
interface QuickStatsProps {
  stats: Array<{
    label: string;
    value: string | number;
    subtext?: string;
    color?: string;
  }>;
  className?: string;
}

export function QuickStats({ stats, className }: QuickStatsProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {stats.map((stat, index) => (
        <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="text-2xl font-bold text-white">{stat.value}</div>
          <div className="text-white/80 text-sm">{stat.label}</div>
          {stat.subtext && (
            <div className="text-white/60 text-xs mt-1">{stat.subtext}</div>
          )}
        </div>
      ))}
    </div>
  );
}

// Loading skeleton for dashboard
export function DashboardSkeleton({ columns = 4 }: { columns?: 1 | 2 | 3 | 4 | 6 }) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  };

  return (
    <div className="space-y-8">
      {/* Header skeleton */}
      <div className="h-32 bg-gray-200 rounded-xl animate-pulse" />
      
      {/* Metrics skeleton */}
      <div className={cn("grid gap-4", gridClasses[columns])}>
        {Array.from({ length: columns }).map((_, i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse" />
        ))}
      </div>
      
      {/* Widgets skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 bg-gray-200 rounded-xl animate-pulse" />
        <div className="h-96 bg-gray-200 rounded-xl animate-pulse" />
      </div>
    </div>
  );
}