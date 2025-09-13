import * as React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, ArrowUp, MoreHorizontal, Settings, Share2, Pin } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

// Define types for our statistics
interface Statistic {
  title: string;
  value: number;
  delta: number;
  lastPeriod: number;
  positive: boolean;
  prefix: string;
  suffix: string;
  format?: (value: number) => string;
  lastFormat?: (value: number) => string;
  description: string;
}

// Our luxury property management statistics
const propertyStats: Statistic[] = [
  {
    title: 'Portfolio Value',
    value: 1250000000,
    delta: 4.2,
    lastPeriod: 1200000000,
    positive: true,
    prefix: '$',
    suffix: '',
    format: (v: number) => `$${(v / 1_000_000).toFixed(0)}M`,
    lastFormat: (v: number) => `$${(v / 1_000_000).toFixed(0)}M`,
    description: 'Total value of properties under management'
  },
  {
    title: 'Occupancy Rate',
    value: 97.8,
    delta: 1.5,
    lastPeriod: 96.3,
    positive: true,
    prefix: '',
    suffix: '%',
    description: 'Average occupancy across all properties'
  },
  {
    title: 'Client Retention',
    value: 95.2,
    delta: 0.8,
    lastPeriod: 94.4,
    positive: true,
    prefix: '',
    suffix: '%',
    description: 'Percentage of clients renewing contracts'
  },
  {
    title: 'Annual ROI',
    value: 12.6,
    delta: -0.4,
    lastPeriod: 13.0,
    positive: false,
    prefix: '',
    suffix: '%',
    description: 'Average return on investment for property owners'
  },
];

// Utility function to format numbers
function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return n.toLocaleString();
  return n.toString();
}

// Animated counter component for elegant number transitions
const AnimatedCounter: React.FC<{ value: number; duration?: number; formatter?: (n: number) => string }> = ({ 
  value, 
  duration = 1500,
  formatter = (n) => n.toString()
}) => {
  const [displayValue, setDisplayValue] = React.useState(0);
  const counterRef = React.useRef<number>(0);
  const remainderRef = React.useRef<number>(0);

  React.useEffect(() => {
    const startTime = Date.now();
    const startValue = counterRef.current;
    const endValue = value;
    const changeInValue = endValue - startValue;
    
    const animateCount = () => {
      const now = Date.now();
      const elapsedTime = now - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = (x: number): number => 1 - Math.pow(1 - x, 4);
      const easedProgress = easeOutQuart(progress);
      
      const currentValue = startValue + changeInValue * easedProgress;
      counterRef.current = currentValue;
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    
    requestAnimationFrame(animateCount);
    
    return () => {
      remainderRef.current = counterRef.current;
    };
  }, [value, duration]);

  return <>{formatter(displayValue)}</>;
};

export default function LuxuryPropertyStats() {
  return (
    <div className="bg-background py-16 px-6 md:py-24 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-foreground">
            Exceptional <span className="font-medium">Performance</span> in Luxury Property Management
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our data-driven approach delivers superior results for discerning property owners and investors.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {propertyStats.map((stat, index) => (
            <Card 
              key={index} 
              className="overflow-hidden border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <CardHeader className="border-b border-border/30 pb-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>View Details</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Pin className="mr-2 h-4 w-4" />
                        <span>Pin to Dashboard</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 className="mr-2 h-4 w-4" />
                        <span>Share Report</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <span>Export Data</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="pt-6 pb-5">
                <div className="space-y-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-light tracking-tight text-foreground">
                      {stat.prefix}
                      <AnimatedCounter 
                        value={stat.value} 
                        formatter={(v) => stat.format ? stat.format(v) : formatNumber(v)} 
                      />
                      {stat.suffix}
                    </span>
                    <Badge 
                      variant={stat.positive ? "outline" : "destructive"} 
                      className={cn(
                        "font-medium text-xs",
                        stat.positive ? "text-emerald-600 bg-emerald-50 border-emerald-200" : "bg-destructive/10"
                      )}
                    >
                      {stat.positive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                      {Math.abs(stat.delta)}%
                    </Badge>
                  </div>
                  
                  <div className="text-xs text-muted-foreground space-y-2">
                    <p>{stat.description}</p>
                    <div className="pt-2 border-t border-border/30">
                      Previous period: <span className="font-medium text-foreground">
                        {stat.prefix}
                        {stat.lastFormat ? stat.lastFormat(stat.lastPeriod) : formatNumber(stat.lastPeriod)}
                        {stat.suffix}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center text-sm text-muted-foreground pt-6">
          <p>Data updated as of {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>
    </div>
  );
}

