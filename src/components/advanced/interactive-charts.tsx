'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  MoreHorizontal,
  Download,
  Maximize2,
  RefreshCw,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Building2,
  Users
} from 'lucide-react';
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle } from './enhanced-card';
import { EnhancedButton } from './enhanced-button';
import { cn } from '../lib/utils';

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
  metadata?: Record<string, any>;
}

export interface TimeSeriesDataPoint {
  date: string;
  value: number;
  category?: string;
  metadata?: Record<string, any>;
}

interface InteractiveBarChartProps {
  data: ChartDataPoint[];
  title?: string;
  height?: number;
  color?: string;
  showValues?: boolean;
  animate?: boolean;
  className?: string;
  onBarClick?: (dataPoint: ChartDataPoint) => void;
}

export function InteractiveBarChart({
  data,
  title,
  height = 300,
  color = 'rgb(59 130 246)',
  showValues = true,
  animate = true,
  className,
  onBarClick
}: InteractiveBarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className={cn("w-full", className)}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      )}
      
      <div className="relative" style={{ height }}>
        <div className="flex items-end justify-between h-full gap-2 px-4">
          {data.map((item, index) => {
            const barHeight = (item.value / maxValue) * (height - 60);
            const isHovered = hoveredIndex === index;
            
            return (
              <div
                key={item.label}
                className="flex flex-col items-center flex-1 group cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => onBarClick?.(item)}
              >
                {/* Value label */}
                {(showValues || isHovered) && (
                  <div className={cn(
                    "mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded transition-all duration-200",
                    isHovered ? "opacity-100 scale-110" : "opacity-0 group-hover:opacity-100"
                  )}>
                    {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                  </div>
                )}
                
                {/* Bar */}
                <div
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-300 relative overflow-hidden",
                    animate && "animate-chart-bar",
                    isHovered && "shadow-lg"
                  )}
                  style={{
                    height: barHeight,
                    backgroundColor: item.color || color,
                    opacity: isHovered ? 1 : 0.8,
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {/* Hover effect */}
                  <div className={cn(
                    "absolute inset-0 bg-white/20 transition-opacity duration-200",
                    isHovered ? "opacity-100" : "opacity-0"
                  )} />
                </div>
                
                {/* Label */}
                <div className="mt-2 text-xs font-medium text-gray-600 text-center truncate w-full">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface InteractiveLineChartProps {
  data: TimeSeriesDataPoint[];
  title?: string;
  height?: number;
  color?: string;
  showDots?: boolean;
  animate?: boolean;
  className?: string;
  onPointClick?: (dataPoint: TimeSeriesDataPoint) => void;
}

export function InteractiveLineChart({
  data,
  title,
  height = 300,
  color = 'rgb(59 130 246)',
  showDots = true,
  animate = true,
  className,
  onPointClick
}: InteractiveLineChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;
  
  // Generate SVG path
  const pathData = useMemo(() => {
    if (data.length === 0) return '';
    
    const width = 100; // percentage
    const stepX = width / (data.length - 1);
    
    const points = data.map((point, index) => {
      const x = index * stepX;
      const y = 100 - ((point.value - minValue) / range) * 80; // 80% of height for padding
      return `${x},${y}`;
    });
    
    return `M ${points.join(' L ')}`;
  }, [data, maxValue, minValue, range]);
  
  return (
    <div className={cn("w-full", className)}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      )}
      
      <div className="relative" style={{ height }}>
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f3f4f6" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
          
          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className={cn(animate && "animate-chart-line")}
          />
          
          {/* Data points */}
          {showDots && data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((point.value - minValue) / range) * 80;
            const isHovered = hoveredIndex === index;
            
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={isHovered ? "3" : "2"}
                fill={color}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => onPointClick?.(point)}
              />
            );
          })}
        </svg>
        
        {/* Tooltip */}
        {hoveredIndex !== null && (
          <div
            className="absolute bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none z-10"
            style={{
              left: `${(hoveredIndex / (data.length - 1)) * 100}%`,
              top: `${100 - ((data[hoveredIndex].value - minValue) / range) * 80}%`,
              transform: 'translate(-50%, -100%)',
              marginTop: '-8px'
            }}
          >
            <div className="font-medium">{data[hoveredIndex].value.toLocaleString()}</div>
            <div className="text-gray-300">{data[hoveredIndex].date}</div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ChartContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  }>;
  className?: string;
}

export function ChartContainer({
  title,
  description,
  children,
  actions = [],
  className
}: ChartContainerProps) {
  return (
    <EnhancedCard variant="elevated" className={className}>
      <EnhancedCardHeader>
        <div className="flex items-center justify-between">
          <div>
            <EnhancedCardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              {title}
            </EnhancedCardTitle>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
          
          {actions.length > 0 && (
            <div className="flex items-center gap-2">
              {actions.map((action, index) => (
                <EnhancedButton
                  key={index}
                  variant="ghost"
                  size="icon-sm"
                  onClick={action.onClick}
                  className="h-8 w-8"
                >
                  {action.icon || <MoreHorizontal className="h-4 w-4" />}
                </EnhancedButton>
              ))}
            </div>
          )}
        </div>
      </EnhancedCardHeader>
      
      <EnhancedCardContent>
        {children}
      </EnhancedCardContent>
    </EnhancedCard>
  );
}

// Real-time chart with auto-refresh
interface RealTimeChartProps {
  data: TimeSeriesDataPoint[];
  title: string;
  refreshInterval?: number;
  onRefresh?: () => Promise<TimeSeriesDataPoint[]>;
  className?: string;
}

export function RealTimeChart({
  data,
  title,
  refreshInterval = 30000, // 30 seconds
  onRefresh,
  className
}: RealTimeChartProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [chartData, setChartData] = useState(data);
  
  const handleRefresh = useCallback(async () => {
    if (!onRefresh || isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      const newData = await onRefresh();
      setChartData(newData);
    } catch (error) {
      console.error('Failed to refresh chart data:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [onRefresh, isRefreshing]);
  
  // Auto-refresh effect
  React.useEffect(() => {
    if (!onRefresh || refreshInterval <= 0) return;
    
    const interval = setInterval(handleRefresh, refreshInterval);
    return () => clearInterval(interval);
  }, [handleRefresh, refreshInterval, onRefresh]);
  
  return (
    <ChartContainer
      title={title}
      actions={[
        {
          label: 'Refresh',
          icon: <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />,
          onClick: handleRefresh
        },
        {
          label: 'Download',
          icon: <Download className="h-4 w-4" />,
          onClick: () => console.log('Download chart data')
        },
        {
          label: 'Fullscreen',
          icon: <Maximize2 className="h-4 w-4" />,
          onClick: () => console.log('Open fullscreen')
        }
      ]}
      className={className}
    >
      <InteractiveLineChart
        data={chartData}
        animate={true}
        onPointClick={(point) => console.log('Point clicked:', point)}
      />
    </ChartContainer>
  );
}

// Performance metrics dashboard
interface PerformanceMetricsProps {
  metrics: {
    revenue: { current: number; previous: number; trend: 'up' | 'down' };
    occupancy: { current: number; previous: number; trend: 'up' | 'down' };
    maintenance: { current: number; previous: number; trend: 'up' | 'down' };
    satisfaction: { current: number; previous: number; trend: 'up' | 'down' };
  };
  className?: string;
}

export function PerformanceMetrics({ metrics, className }: PerformanceMetricsProps) {
  const formatChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change >= 0
    };
  };

  const metricCards = [
    {
      label: 'Revenue',
      value: `$${metrics.revenue.current.toLocaleString()}`,
      change: formatChange(metrics.revenue.current, metrics.revenue.previous),
      icon: <DollarSign className="h-5 w-5" />,
      color: 'green'
    },
    {
      label: 'Occupancy Rate',
      value: `${metrics.occupancy.current}%`,
      change: formatChange(metrics.occupancy.current, metrics.occupancy.previous),
      icon: <Building2 className="h-5 w-5" />,
      color: 'blue'
    },
    {
      label: 'Maintenance Requests',
      value: metrics.maintenance.current.toString(),
      change: formatChange(metrics.maintenance.current, metrics.maintenance.previous),
      icon: <BarChart3 className="h-5 w-5" />,
      color: 'orange'
    },
    {
      label: 'Tenant Satisfaction',
      value: `${metrics.satisfaction.current}/5`,
      change: formatChange(metrics.satisfaction.current, metrics.satisfaction.previous),
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'purple'
    }
  ];

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {metricCards.map((metric, index) => (
        <EnhancedCard key={index} variant="elevated" className="group cursor-pointer">
          <EnhancedCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className={cn(
                "p-2 rounded-lg",
                metric.color === 'green' && "bg-green-50 text-green-600",
                metric.color === 'blue' && "bg-blue-50 text-blue-600",
                metric.color === 'orange' && "bg-orange-50 text-orange-600",
                metric.color === 'purple' && "bg-purple-50 text-purple-600"
              )}>
                {metric.icon}
              </div>
              
              <div className={cn(
                "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                metric.change.isPositive ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
              )}>
                {metric.change.isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {metric.change.value}%
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                {metric.value}
              </p>
              <p className="text-sm text-gray-600">{metric.label}</p>
            </div>
          </EnhancedCardContent>
        </EnhancedCard>
      ))}
    </div>
  );
}

// Customizable dashboard widget
interface DashboardWidgetProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large' | 'full';
  draggable?: boolean;
  onEdit?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function DashboardWidget({
  title,
  description,
  children,
  size = 'medium',
  draggable = false,
  onEdit,
  onRemove,
  className
}: DashboardWidgetProps) {
  const sizeClasses = {
    small: 'col-span-1',
    medium: 'col-span-1 md:col-span-2',
    large: 'col-span-1 md:col-span-2 lg:col-span-3',
    full: 'col-span-full'
  };

  return (
    <EnhancedCard 
      variant="elevated" 
      className={cn(
        sizeClasses[size], 
        draggable && "cursor-move",
        className
      )}
      {...(draggable && { draggable: true })}
    >
      <EnhancedCardHeader>
        <div className="flex items-center justify-between">
          <div>
            <EnhancedCardTitle className="text-lg">{title}</EnhancedCardTitle>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
          
          {(onEdit || onRemove) && (
            <div className="flex items-center gap-1">
              {onEdit && (
                <EnhancedButton variant="ghost" size="icon-sm" onClick={onEdit}>
                  <MoreHorizontal className="h-4 w-4" />
                </EnhancedButton>
              )}
            </div>
          )}
        </div>
      </EnhancedCardHeader>
      
      <EnhancedCardContent>
        {children}
      </EnhancedCardContent>
    </EnhancedCard>
  );
}

// Chart placeholder for when data is loading
export function ChartPlaceholder({ 
  title, 
  height = 300, 
  type = 'line' 
}: { 
  title?: string; 
  height?: number; 
  type?: 'line' | 'bar' | 'pie' 
}) {
  const IconComponent = type === 'bar' ? BarChart3 : type === 'pie' ? PieChart : LineChart;
  
  return (
    <div 
      className="flex flex-col items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
      style={{ height }}
    >
      <IconComponent className="h-12 w-12 text-gray-400 mb-3" />
      <p className="text-gray-500 font-medium">{title || 'Chart Loading...'}</p>
      <p className="text-gray-400 text-sm">Interactive chart will appear here</p>
    </div>
  );
}

// Quick stats component for hero sections (moved from modern-dashboard)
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

// Metric card component (moved from modern-dashboard)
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
    <div 
      className={cn("rounded-xl border bg-white text-gray-900 shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer group transition-all duration-300", className)}
      onClick={metric.onClick}
    >
      <div className="p-6">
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
                    <TrendingUp className="h-3 w-3" />
                  ) : metric.change.trend === 'down' ? (
                    <TrendingDown className="h-3 w-3" />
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
      </div>
    </div>
  );
}