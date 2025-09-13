'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollAnimationProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scaleIn' | 'rotateIn' | 'bounceIn' | 'revealUp' | 'revealLeft' | 'revealRight' | 'revealScale' | 'revealRotate' | 'blurIn' | 'slideInBlur' | 'magnetic' | 'parallax';
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function ScrollAnimation({
  children,
  className = '',
  animation = 'fadeIn',
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  speed = 0.5,
  direction = 'up'
}: ScrollAnimationProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [delay, threshold, rootMargin]);

  // Parallax scroll effect
  useEffect(() => {
    if (animation !== 'parallax') return;

    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * -speed;
      
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        element.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animation, speed]);

  const getAnimationClasses = () => {
    const baseClasses = 'opacity-0 transform transition-all duration-1000 ease-out';
    
    switch (animation) {
      case 'slideUp':
        return `${baseClasses} translate-y-8 animate-in:opacity-100 animate-in:translate-y-0`;
      case 'slideLeft':
        return `${baseClasses} translate-x-8 animate-in:opacity-100 animate-in:translate-x-0`;
      case 'slideRight':
        return `${baseClasses} -translate-x-8 animate-in:opacity-100 animate-in:translate-x-0`;
      case 'scaleIn':
        return `${baseClasses} scale-95 animate-in:opacity-100 animate-in:scale-100`;
      case 'rotateIn':
        return `${baseClasses} rotate-3 scale-95 animate-in:opacity-100 animate-in:rotate-0 animate-in:scale-100`;
      case 'bounceIn':
        return `${baseClasses} scale-50 animate-in:opacity-100 animate-in:scale-100`;
      case 'revealUp':
        return `${baseClasses} translate-y-16 blur-sm animate-in:opacity-100 animate-in:translate-y-0 animate-in:blur-none`;
      case 'revealLeft':
        return `${baseClasses} -translate-x-16 blur-sm animate-in:opacity-100 animate-in:translate-x-0 animate-in:blur-none`;
      case 'revealRight':
        return `${baseClasses} translate-x-16 blur-sm animate-in:opacity-100 animate-in:translate-x-0 animate-in:blur-none`;
      case 'revealScale':
        return `${baseClasses} scale-75 blur-sm animate-in:opacity-100 animate-in:scale-100 animate-in:blur-none`;
      case 'revealRotate':
        return `${baseClasses} rotate-12 scale-75 blur-sm animate-in:opacity-100 animate-in:rotate-0 animate-in:scale-100 animate-in:blur-none`;
      case 'blurIn':
        return `${baseClasses} blur-lg animate-in:opacity-100 animate-in:blur-none`;
      case 'slideInBlur':
        return `${baseClasses} translate-y-8 blur-sm animate-in:opacity-100 animate-in:translate-y-0 animate-in:blur-none`;
      case 'magnetic':
        return `${baseClasses} animate-in:opacity-100 magnetic-hover`;
      case 'parallax':
        return `${baseClasses} animate-in:opacity-100`;
      default: // fadeIn
        return `${baseClasses} animate-in:opacity-100`;
    }
  };

  return (
    <div
      ref={elementRef}
      className={`${getAnimationClasses()} ${className}`}
    >
      {children}
    </div>
  );
}

// Hook for manual scroll-triggered animations
export function useScrollAnimation(threshold = 0.1, rootMargin = '0px') {
  const elementRef = useRef<HTMLElement>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            element.classList.add('scroll-visible');
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return { elementRef, isVisible: isVisibleRef.current };
}

// Parallax scroll effect hook
export function useParallaxScroll(speed = 0.5) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * -speed;
      
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        element.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return elementRef;
}

// Staggered animations for lists
interface StaggeredAnimationProps {
  children: React.ReactNode[];
  className?: string;
  staggerDelay?: number;
  animation?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scaleIn';
}

export function StaggeredAnimation({
  children,
  className = '',
  staggerDelay = 100,
  animation = 'slideUp'
}: StaggeredAnimationProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollAnimation
          key={index}
          animation={animation}
          delay={index * staggerDelay}
          className="w-full"
        >
          {child}
        </ScrollAnimation>
      ))}
    </div>
  );
}

// Magnetic hover effect component
interface MagneticHoverProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticHover({
  children,
  className = '',
  strength = 20
}: MagneticHoverProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const moveX = (x / rect.width) * strength;
      const moveY = (y / rect.height) * strength;
      
      element.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };

    const handleMouseLeave = () => {
      element.style.transform = 'translate(0px, 0px)';
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return (
    <div
      ref={elementRef}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

// Text reveal animation component
interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  stagger?: boolean;
}

export function TextReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  stagger = false
}: TextRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);

  const getDirectionClasses = () => {
    switch (direction) {
      case 'up':
        return 'translate-y-8';
      case 'down':
        return '-translate-y-8';
      case 'left':
        return 'translate-x-8';
      case 'right':
        return '-translate-x-8';
      default:
        return 'translate-y-8';
    }
  };

  return (
    <div
      ref={elementRef}
      className={`overflow-hidden ${className}`}
    >
      <div
        className={`transform transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : `${getDirectionClasses()} opacity-0`
        }`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

// Scroll progress indicator
interface ScrollProgressProps {
  className?: string;
  color?: string;
  height?: number;
}

export function ScrollProgress({
  className = '',
  color = 'bg-blue-500',
  height = 4
}: ScrollProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 ${className}`}
      style={{ height: `${height}px` }}
    >
      <div
        className={`h-full transition-all duration-150 ease-out ${color}`}
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}

// Scroll-triggered counter animation
interface CounterProps {
  end: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function Counter({
  end,
  duration = 2000,
  className = '',
  prefix = '',
  suffix = ''
}: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={elementRef} className={className}>
      {prefix}{count}{suffix}
    </div>
  );
}

// Advanced parallax container
interface ParallaxContainerProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  direction?: 'up' | 'down';
}

export function ParallaxContainer({
  children,
  speed = 0.5,
  className = '',
  direction = 'up'
}: ParallaxContainerProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * -speed;
      
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        const translateY = direction === 'up' ? rate : -rate;
        element.style.transform = `translateY(${translateY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction]);

  return (
    <div
      ref={elementRef}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
