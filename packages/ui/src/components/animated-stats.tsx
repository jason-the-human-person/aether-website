import * as React from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface AnimatedStatProps {
  label: string
  value: string | number
  previousValue?: string | number
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  prefix?: string
  suffix?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'success' | 'warning' | 'danger'
}

const AnimatedStat = React.forwardRef<HTMLDivElement, AnimatedStatProps>(
  ({ 
    label, 
    value, 
    previousValue, 
    trend, 
    trendValue, 
    prefix = '', 
    suffix = '', 
    className, 
    size = 'md',
    variant = 'default',
    ...props 
  }, ref) => {
    const [displayValue, setDisplayValue] = React.useState(0)
    const [isAnimating, setIsAnimating] = React.useState(false)

    // Animate number changes
    React.useEffect(() => {
      const numericValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.-]+/g, "")) : value
      if (isNaN(numericValue)) return

      setIsAnimating(true)
      const duration = 1000
      const startTime = Date.now()
      const startValue = displayValue

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3)
        const currentValue = startValue + (numericValue - startValue) * easeOutCubic
        
        setDisplayValue(currentValue)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setIsAnimating(false)
        }
      }

      animate()
    }, [value])

    const sizeClasses = {
      sm: "text-lg",
      md: "text-2xl", 
      lg: "text-4xl"
    }

    const variantClasses = {
      default: "text-gray-900",
      success: "text-green-600",
      warning: "text-yellow-600", 
      danger: "text-red-600"
    }

    const trendIcon = {
      up: <TrendingUp className="h-4 w-4 text-green-500" />,
      down: <TrendingDown className="h-4 w-4 text-red-500" />,
      neutral: <Minus className="h-4 w-4 text-gray-500" />
    }

    return (
      <div
        ref={ref}
        className={cn("space-y-2", className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-600">{label}</p>
          {trend && trendValue && (
            <div className="flex items-center gap-1">
              {trendIcon[trend]}
              <span className={cn(
                "text-xs font-medium",
                trend === 'up' && "text-green-600",
                trend === 'down' && "text-red-600", 
                trend === 'neutral' && "text-gray-600"
              )}>
                {trendValue}
              </span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "font-bold transition-all duration-300",
          sizeClasses[size],
          variantClasses[variant],
          isAnimating && "transform scale-105"
        )}>
          {prefix}
          {typeof value === 'number' ? displayValue.toLocaleString() : value}
          {suffix}
        </div>
      </div>
    )
  }
)

AnimatedStat.displayName = "AnimatedStat"

interface StatsGridProps {
  children: React.ReactNode
  className?: string
  cols?: 2 | 3 | 4
}

const StatsGrid = React.forwardRef<HTMLDivElement, StatsGridProps>(
  ({ children, className, cols = 3, ...props }, ref) => {
    const gridCols = {
      2: "grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-3",
      4: "grid-cols-2 lg:grid-cols-4"
    }

    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-4",
          gridCols[cols],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

StatsGrid.displayName = "StatsGrid"

export { AnimatedStat, StatsGrid }