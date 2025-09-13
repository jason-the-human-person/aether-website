'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { 
  Bell, 
  X, 
  Check, 
  AlertTriangle, 
  Info, 
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  Trash2,
  MoreHorizontal
} from 'lucide-react';
import { EnhancedButton } from './enhanced-button';
import { EnhancedCard, EnhancedCardContent, EnhancedCardHeader, EnhancedCardTitle } from './enhanced-card';
import { cn } from '../lib/utils';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read?: boolean;
  actionable?: boolean;
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'ghost';
  }>;
  metadata?: Record<string, any>;
}

interface NotificationItemProps {
  notification: Notification;
  onMarkRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
  className?: string;
}

export function NotificationItem({
  notification,
  onMarkRead,
  onDismiss,
  className
}: NotificationItemProps) {
  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning-600" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-error-600" />;
      default:
        return <Info className="h-5 w-5 text-info-600" />;
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success':
        return 'border-l-success-500';
      case 'warning':
        return 'border-l-warning-500';
      case 'error':
        return 'border-l-error-500';
      default:
        return 'border-l-info-500';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={cn(
      "p-4 border-l-4 bg-white hover:bg-gray-50 transition-colors duration-200 group",
      getBorderColor(),
      !notification.read && "bg-blue-50/50",
      className
    )}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4 className={cn(
                "text-sm font-medium text-gray-900 truncate",
                !notification.read && "font-semibold"
              )}>
                {notification.title}
              </h4>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {notification.message}
              </p>
            </div>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {!notification.read && onMarkRead && (
                <EnhancedButton
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onMarkRead(notification.id)}
                  className="h-6 w-6"
                >
                  <Check className="h-3 w-3" />
                </EnhancedButton>
              )}
              
              {onDismiss && (
                <EnhancedButton
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onDismiss(notification.id)}
                  className="h-6 w-6"
                >
                  <X className="h-3 w-3" />
                </EnhancedButton>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(notification.timestamp)}
            </span>
            
            {!notification.read && (
              <div className="h-2 w-2 bg-primary-500 rounded-full" />
            )}
          </div>
          
          {/* Actions */}
          {notification.actions && notification.actions.length > 0 && (
            <div className="flex gap-2 mt-3">
              {notification.actions.map((action, index) => (
                <EnhancedButton
                  key={index}
                  variant={action.variant || 'outline'}
                  size="sm"
                  onClick={action.onClick}
                  className="text-xs"
                >
                  {action.label}
                </EnhancedButton>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Notification Bell with Badge
interface NotificationBellProps {
  count?: number;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'minimal';
}

export function NotificationBell({
  count = 0,
  onClick,
  className,
  variant = 'default'
}: NotificationBellProps) {
  return (
    <EnhancedButton
      variant={variant === 'minimal' ? 'ghost' : 'outline'}
      size="icon"
      onClick={onClick}
      className={cn("relative", className)}
    >
      <Bell className={cn(
        "h-5 w-5",
        count > 0 && "animate-pulse-soft"
      )} />
      
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-scale-in">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </EnhancedButton>
  );
}

// Main Notification Panel
interface NotificationPanelProps {
  notifications: Notification[];
  onMarkRead?: (id: string) => void;
  onMarkAllRead?: () => void;
  onDismiss?: (id: string) => void;
  onClearAll?: () => void;
  className?: string;
  maxHeight?: number;
}

export function NotificationPanel({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  onClearAll,
  className,
  maxHeight = 400
}: NotificationPanelProps) {
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <EnhancedCard variant="elevated" className={cn("w-full max-w-md", className)}>
      <EnhancedCardHeader>
        <div className="flex items-center justify-between">
          <EnhancedCardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </EnhancedCardTitle>
          
          <div className="flex items-center gap-1">
            {unreadCount > 0 && onMarkAllRead && (
              <EnhancedButton
                variant="ghost"
                size="sm"
                onClick={onMarkAllRead}
                className="text-xs"
              >
                Mark all read
              </EnhancedButton>
            )}
            
            {notifications.length > 0 && onClearAll && (
              <EnhancedButton
                variant="ghost"
                size="icon-sm"
                onClick={onClearAll}
                className="h-6 w-6"
              >
                <Trash2 className="h-3 w-3" />
              </EnhancedButton>
            )}
          </div>
        </div>
      </EnhancedCardHeader>
      
      <EnhancedCardContent className="p-0">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Bell className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No notifications</p>
            <p className="text-sm">You're all caught up!</p>
          </div>
        ) : (
          <div 
            className="divide-y divide-gray-200 overflow-y-auto"
            style={{ maxHeight }}
          >
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkRead={onMarkRead}
                onDismiss={onDismiss}
              />
            ))}
          </div>
        )}
      </EnhancedCardContent>
    </EnhancedCard>
  );
}

// Toast Notification (for temporary messages)
interface ToastNotificationProps {
  notification: Omit<Notification, 'timestamp'>;
  duration?: number;
  onDismiss?: () => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  className?: string;
}

export function ToastNotification({
  notification,
  duration = 5000,
  onDismiss,
  position = 'top-right',
  className
}: ToastNotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onDismiss?.(), 300); // Allow exit animation
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);

  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-success-50 border-success-200';
      case 'warning':
        return 'bg-warning-50 border-warning-200';
      case 'error':
        return 'bg-error-50 border-error-200';
      default:
        return 'bg-info-50 border-info-200';
    }
  };

  if (!isVisible) return null;

  return (
    <div className={cn(
      "fixed z-50 w-80 max-w-sm animate-slide-in-right",
      positionClasses[position],
      className
    )}>
      <div className={cn(
        "rounded-xl border shadow-lg p-4",
        getBgColor()
      )}>
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            {notification.type === 'success' && <CheckCircle className="h-5 w-5 text-success-600" />}
            {notification.type === 'warning' && <AlertTriangle className="h-5 w-5 text-warning-600" />}
            {notification.type === 'error' && <XCircle className="h-5 w-5 text-error-600" />}
            {notification.type === 'info' && <Info className="h-5 w-5 text-info-600" />}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-900">
              {notification.title}
            </h4>
            <p className="text-sm text-gray-600 mt-1">
              {notification.message}
            </p>
            
            {notification.actions && (
              <div className="flex gap-2 mt-3">
                {notification.actions.map((action, index) => (
                  <EnhancedButton
                    key={index}
                    variant={action.variant || 'outline'}
                    size="sm"
                    onClick={action.onClick}
                    className="text-xs"
                  >
                    {action.label}
                  </EnhancedButton>
                ))}
              </div>
            )}
          </div>
          
          <EnhancedButton
            variant="ghost"
            size="icon-sm"
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => onDismiss?.(), 300);
            }}
            className="h-6 w-6"
          >
            <X className="h-3 w-3" />
          </EnhancedButton>
        </div>
      </div>
    </div>
  );
}

// Notification Provider Context
interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = React.createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      addNotification,
      removeNotification,
      markAsRead,
      markAllAsRead,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = React.useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

// Notification Center Dropdown
interface NotificationCenterProps {
  className?: string;
  maxNotifications?: number;
}

export function NotificationCenter({
  className,
  maxNotifications = 5
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications();
  
  const unreadCount = notifications.filter(n => !n.read).length;
  const displayNotifications = notifications.slice(0, maxNotifications);

  return (
    <div className={cn("relative", className)}>
      <NotificationBell
        count={unreadCount}
        onClick={() => setIsOpen(!isOpen)}
      />
      
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full right-0 mt-2 z-40 animate-scale-in">
            <NotificationPanel
              notifications={displayNotifications}
              onMarkRead={markAsRead}
              onMarkAllRead={markAllAsRead}
              onDismiss={removeNotification}
              onClearAll={clearAll}
            />
          </div>
        </>
      )}
    </div>
  );
}