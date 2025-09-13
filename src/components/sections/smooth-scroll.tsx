'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    // Add smooth scroll behavior to the document
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Enhanced scroll behavior with easing
    const handleScroll = () => {
      // Add any additional scroll-triggered effects here
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Calculate scroll progress
      const scrollProgress = scrollY / (documentHeight - windowHeight);
      
      // Update CSS custom properties for scroll-based animations
      document.documentElement.style.setProperty('--scroll-progress', scrollProgress.toString());
      document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`);
    };

    // Throttled scroll handler for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return null;
}

