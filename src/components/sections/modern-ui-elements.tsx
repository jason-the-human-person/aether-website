'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronUp, MessageCircle, Phone, Mail, Sparkles } from 'lucide-react';
import Link from 'next/link';

// Floating Action Button with expandable menu
export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fabItems = [
    {
      icon: MessageCircle,
      label: 'Chat with us',
      href: '/contact',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: Phone,
      label: 'Call us',
      href: 'tel:+27214184035',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      label: 'Email us',
      href: 'mailto:info@aethernest.com',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="glass-morphism p-3 rounded-2xl text-blue-600 hover:text-blue-700 transition-all duration-300 hover:scale-110 animate-bounce-in group"
        >
          <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      )}

      {/* FAB menu items */}
      {isOpen && (
        <div className="flex flex-col space-y-3 animate-slide-in-blur">
          {fabItems.map((item, index) => (
            <Link key={index} href={item.href}>
              <div
                className={`glass-morphism p-4 rounded-2xl bg-gradient-to-r ${item.color} text-white hover:scale-110 transition-all duration-300 group flex items-center space-x-3 animate-bounce-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <item.icon className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Main FAB button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`glass-morphism p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-110 transition-all duration-500 group relative overflow-hidden ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
        
        {/* Ripple effect */}
        <div className="absolute inset-0 bg-white/20 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300" />
      </button>
    </div>
  );
}

// Cursor follower component
export function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"]');
    
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed pointer-events-none z-50 w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mix-blend-difference transition-transform duration-200 ${
        isHovering ? 'scale-150' : 'scale-100'
      }`}
      style={{ transform: 'translate(-50%, -50%)' }}
    />
  );
}

// Loading skeleton component
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular';
  animation?: boolean;
}

export function Skeleton({
  className = '',
  variant = 'text',
  animation = true
}: SkeletonProps) {
  const baseClasses = animation ? 'skeleton-loader' : 'bg-gray-200';
  
  const variantClasses = {
    text: 'h-4 rounded',
    rectangular: 'rounded-lg',
    circular: 'rounded-full'
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    />
  );
}

// Progress indicator
interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  showValue?: boolean;
  animated?: boolean;
}

export function Progress({
  value,
  max = 100,
  className = '',
  showValue = false,
  animated = true
}: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        {showValue && (
          <span className="text-sm font-medium text-gray-700">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out ${
            animated ? 'animate-pulse-glow' : ''
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

// Tooltip component
interface TooltipProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export function Tooltip({
  children,
  content,
  position = 'top',
  className = ''
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`absolute z-50 px-3 py-2 text-sm text-white glass-morphism-strong rounded-lg whitespace-nowrap animate-bounce-in ${positionClasses[position]}`}
        >
          {content}
          {/* Arrow */}
          <div
            className={`absolute w-2 h-2 bg-white/20 transform rotate-45 ${
              position === 'top'
                ? 'top-full left-1/2 -translate-x-1/2 -translate-y-1/2'
                : position === 'bottom'
                ? 'bottom-full left-1/2 -translate-x-1/2 translate-y-1/2'
                : position === 'left'
                ? 'left-full top-1/2 -translate-y-1/2 -translate-x-1/2'
                : 'right-full top-1/2 -translate-y-1/2 translate-x-1/2'
            }`}
          />
        </div>
      )}
    </div>
  );
}

// Badge component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = ''
}: BadgeProps) {
  const variantClasses = {
    default: 'bg-gradient-to-r from-gray-500 to-gray-600',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    error: 'bg-gradient-to-r from-red-500 to-pink-500',
    info: 'bg-gradient-to-r from-blue-500 to-indigo-500'
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span
      className={`inline-flex items-center font-medium text-white rounded-full ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}

// Card component with modern styling
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export function Card({
  children,
  className = '',
  hover = true,
  gradient = false
}: CardProps) {
  return (
    <div
      className={`
        ${gradient ? 'website-card' : 'bg-white border border-gray-200'}
        rounded-2xl shadow-lg p-6
        ${hover ? 'website-card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
