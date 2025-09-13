'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Enhanced phoneData with more dynamic animations and different screen content
const phoneData = [
  {
    phoneSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/mockup_apple_iphone_16_pro_max-xQswJIdZB2t9o438tXgyWWLbGLJwqX.png',
    phoneAlt: 'Phone Left',
    screenSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/Screenshot1-cbMTQQLNsE5TIK86DNgsBoJhoJkRb9.png',
    initial: { x: -1000, y: -200, rotation: -45 }, 
    center: { x: -200, y: 0, rotation: 0 },    
    final: { x: -1000, y: 200, rotation: 45 },    
    z: 20,
    delay: 0,
  },
  {
    phoneSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/mockup_apple_iphone_16_pro_max-xQswJIdZB2t9o438tXgyWWLbGLJwqX.png',
    phoneAlt: 'Phone Right',
    screenSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/Screenshot2-PW7deQxO5d1A5kS38xwCGeiXCGY2AE.png',
    initial: { x: 1000, y: 200, rotation: 45 },
    center: { x: 200, y: 0, rotation: 0 },  
    final: { x: 1000, y: -200, rotation: -45 }, 
    z: 30,
    delay: 200,
  },
  {
    phoneSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/mockup_apple_iphone_16_pro_max-xQswJIdZB2t9o438tXgyWWLbGLJwqX.png',
    phoneAlt: 'Phone Center',
    screenSrc: 'https://sok9nlfin9eowho5.public.blob.vercel-storage.com/Screenshot1-cbMTQQLNsE5TIK86DNgsBoJhoJkRb9.png',
    initial: { x: 0, y: -300, rotation: 0, scale: 0.5 },
    center: { x: 0, y: 0, rotation: 0, scale: 1 },
    final: { x: 0, y: 300, rotation: 0, scale: 0.5 },
    z: 10,
    delay: 100,
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function ParallaxPhones() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([]); 
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let lastScrollY = 0;
    
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      // Use requestAnimationFrame for smoother animation
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      
      animationFrameId = requestAnimationFrame(() => {
        const rect = sectionRef.current!.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Check if section is visible
        const isInView = rect.top < windowHeight && rect.bottom > 0;
        setIsVisible(isInView);

        // Section center relative to viewport center
        const sectionCenter = rect.top + rect.height / 2;
        const viewportCenter = windowHeight / 2;
        // -1 (top of section at viewport center), 0 (section center at viewport center), 1 (bottom at viewport center)
        let progress = (viewportCenter - sectionCenter) / (rect.height / 2);
        progress = Math.max(-1, Math.min(1, progress));

        // Enhanced easing functions
        const easeInOutCubic = (t: number) => {
          return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        const easeOutElastic = (t: number) => {
          const c4 = (2 * Math.PI) / 3;
          return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
        };

        // Map progress: -1 (off top) -> initial, 0 (center) -> center, 1 (off bottom) -> final
        phoneData.forEach((phone, idx) => {
          const el = phoneRefs.current[idx];
          const screenEl = screenRefs.current[idx];
          if (el) {
            let t = 1 - Math.abs(progress); // 0 at edges, 1 at center
            t = easeInOutCubic(t); // Apply easing for smoother animation
            
            let x = 0, y = 0, rotation = 0, scale = 1;
            if (progress < 0) {
              // scrolling from top to center
              x = lerp(phone.initial.x, phone.center.x, t);
              y = lerp(phone.initial.y, phone.center.y, t);
              rotation = lerp(phone.initial.rotation || 0, phone.center.rotation || 0, t);
              scale = lerp(phone.initial.scale || 1, phone.center.scale || 1, t);
            } else {
              // scrolling from center to bottom
              x = lerp(phone.center.x, phone.final.x, 1 - t);
              y = lerp(phone.center.y, phone.final.y, 1 - t);
              rotation = lerp(phone.center.rotation || 0, phone.final.rotation || 0, 1 - t);
              scale = lerp(phone.center.scale || 1, phone.final.scale || 1, 1 - t);
            }
            
            // Add dynamic floating effect
            const time = Date.now() * 0.001;
            const floatY = Math.sin(time + idx * 0.5) * 10;
            y += floatY;
            
            // Apply enhanced transform with rotation and scale
            el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`;
            el.style.zIndex = String(phone.z);
            el.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)';

            // Enhanced screen animation with staggered timing
            if (screenEl) {
              const delayFactor = phone.delay / 1000;
              const adjustedT = Math.max(0, t - delayFactor);
              const opacity = Math.max(0, adjustedT * 1.5 - 0.3);
              const scale = 0.8 + (adjustedT * 0.2);
              
              screenEl.style.opacity = String(opacity);
              screenEl.style.transform = `scale(${scale})`;
              screenEl.style.transition = 'opacity 0.5s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)';
            }
          }
        });
        
        lastScrollY = window.scrollY;
      });
    };

    // Debounce function utility
    const debounce = (fn: Function, ms = 16) => {
      let timeoutId: ReturnType<typeof setTimeout>;
      return function (this: any, ...args: any[]) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), ms);
      };
    };

    // Throttle function utility
    const throttle = (fn: Function, wait = 16) => {
      let time = Date.now();
      return function (this: any, ...args: any[]) {
        if ((time + wait - Date.now()) < 0) {
          fn.apply(this, args);
          time = Date.now();
        }
      };
    };

    // Optimized scroll handler with throttling
    const throttledHandleScroll = throttle(() => {
      requestAnimationFrame(handleScroll);
    }, 16); // ~60fps

    // Optimized resize handler with debouncing
    const debouncedHandleResize = debounce(handleScroll, 250);

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    window.addEventListener('resize', debouncedHandleResize, { passive: true });
    
    const timeoutId = setTimeout(handleScroll, 100); // Initial position

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
      window.removeEventListener('resize', debouncedHandleResize);
      clearTimeout(timeoutId);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[980px] md:h-[1120px] bg-gradient-to-b from-blue-100 to-white overflow-hidden flex items-center justify-center"
    >

      {/* Phones */}
      {phoneData.map((phone, idx) => (
        <div
          key={phone.phoneAlt}
          ref={el => { phoneRefs.current[idx] = el; }}
          className="absolute left-1/2 top-1/2 transition-transform duration-300"
          style={{ width: 320, height: 640, zIndex: phone.z }}
        >
          {/* Phone image */}
          <Image
            src={phone.phoneSrc}
            alt={phone.phoneAlt}
            width={320}
            height={640}
            className="absolute left-0 top-0 w-full h-full pointer-events-none select-none"
            draggable={false}
            priority={idx === 0}
          />
          {/* Phone screen image */}
          <div
            ref={el => { screenRefs.current[idx] = el; }}
            className="absolute"
            style={{
              left: 32,
              top: 70,
              width: 256,
              height: 500,
              borderRadius: 32,
              overflow: 'hidden',
              boxShadow: '0 2px 16px 0 rgba(0,0,0,0.10)',
              zIndex: 2,
              opacity: 0, // will be animated in useEffect
              transition: 'opacity 0.4s',
              background: '#fff',
            }}
          >
            <Image
              src={phone.screenSrc}
              alt={phone.phoneAlt + ' screen'}
              width={256}
              height={500}
              className="object-cover w-full h-full"
              draggable={false}
              priority={idx === 0}
            />
          </div>
        </div>
      ))}

      {/* Text Content */}
      <div className="relative z-40 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 drop-shadow-lg">
          Experience Property Management<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            On Your Phone
          </span>
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Manage, monitor, and maximize your property returns—anywhere, anytime. 
          Real-time updates, instant notifications, and complete control at your fingertips.
        </p>
        
        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Analytics</h3>
            <p className="text-gray-600 text-sm">Track your property performance with live data and insights</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔔</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Notifications</h3>
            <p className="text-gray-600 text-sm">Get notified immediately about bookings, maintenance, and payments</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Revenue Tracking</h3>
            <p className="text-gray-600 text-sm">Monitor your income and expenses with detailed financial reports</p>
          </div>
        </div>
      </div>
    </section>
  );
}
