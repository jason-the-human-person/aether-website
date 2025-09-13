import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, ArrowUp } from 'lucide-react';

// Refined statistics data for luxury property management
const stats = [
  {
    title: 'Portfolio Value',
    value: 892200000,
    delta: 0.2,
    lastMonth: 889100000,
    positive: true,
    prefix: '$',
    suffix: 'M',
    format: (v: number) => `$${(v / 1_000_000).toFixed(1)}M`,
    lastFormat: (v: number) => `$${(v / 1_000_000).toFixed(1)}M`,
    bg: 'bg-gradient-to-br from-blue-900 to-blue-950',
  },
  {
    title: 'Client Acquisitions',
    value: 12800,
    delta: 3.1,
    lastMonth: 12400,
    positive: true,
    prefix: '',
    suffix: '',
    bg: 'bg-gradient-to-br from-blue-800 to-blue-900',
  },
  {
    title: 'Property Transactions',
    value: 320,
    delta: -1.2,
    lastMonth: 340,
    positive: false,
    prefix: '',
    suffix: '',
    bg: 'bg-gradient-to-br from-blue-700 to-blue-800',
  },
  {
    title: 'Client Retention',
    value: 97.7,
    delta: 0.1,
    lastMonth: 97.6,
    positive: true,
    prefix: '',
    suffix: '%',
    bg: 'bg-gradient-to-br from-blue-600 to-blue-700',
  },
];

function formatNumber(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return n.toLocaleString();
  return n.toString();
}

export default function LuxuryStatisticsCards() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-slate-900 dark:text-slate-100 mb-4">
            Exceptional <span className="font-medium">Performance</span> in Numbers
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Our data-driven approach delivers superior results for discerning property owners and investors.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={index} 
            className={`relative overflow-hidden ${stat.bg} text-white shadow-lg border-0 transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px]`}
          >
            <CardHeader className="border-0 z-10 relative">
              <CardTitle className="text-white/90 text-sm font-medium tracking-wide uppercase">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 z-10 relative">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-semibold tracking-tight">
                  {stat.format ? stat.format(stat.value) : stat.prefix + formatNumber(stat.value) + stat.suffix}
                </span>
                <Badge className={`bg-white/10 backdrop-blur-sm font-medium text-xs`}>
                  {stat.positive ? <ArrowUp className="size-3 mr-0.5" /> : <ArrowDown className="size-3 mr-0.5" />}
                  {Math.abs(stat.delta)}%
                </Badge>
              </div>
              <div className="text-xs text-white/70 mt-2 border-t border-white/10 pt-2.5">
                Previous period:{' '}
                <span className="font-medium text-white/90">
                  {stat.lastFormat
                    ? stat.lastFormat(stat.lastMonth)
                    : stat.prefix + formatNumber(stat.lastMonth) + stat.suffix}
                </span>
              </div>
            </CardContent>
            
            {/* Elegant background pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="h-full w-full" viewBox="0 0 800 400" preserveAspectRatio="none">
                <defs>
                  <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <path 
                  d={`M0,${100 + Math.random() * 50} 
                      C${150 + Math.random() * 100},${50 + Math.random() * 50} 
                      ${350 + Math.random() * 100},${150 + Math.random() * 50} 
                      ${500 + Math.random() * 100},${100 + Math.random() * 50} 
                      S${700 + Math.random() * 50},${200 + Math.random() * 50} 
                      800,${150 + Math.random() * 100} 
                      V400 H0 Z`}
                  fill={`url(#gradient-${index})`}
                />
              </svg>
            </div>
            
            {/* Subtle dot pattern */}
            <div 
              className="absolute inset-0 opacity-5" 
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
                backgroundSize: '20px 20px'
              }}
            />
          </Card>
        ))}
        </div>
      </div>
    </section>
  );
}

