import * as React from "react"
import { cn } from "@/lib/utils"
import { EnhancedCard, EnhancedCardContent, EnhancedCardDescription, EnhancedCardHeader, EnhancedCardTitle } from "./enhanced-card"
import { EnhancedButton } from "./enhanced-button"

interface DashboardCardProps {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  features?: string[]
  variant?: 'default' | 'premium' | 'success' | 'warning'
  badge?: React.ReactNode
  stats?: {
    label: string
    value: string | number
    trend?: 'up' | 'down' | 'neutral'
    trendValue?: string
  }[]
}

const DashboardCard = React.forwardRef<HTMLDivElement, DashboardCardProps>(
  ({ title, description, icon, href, features, variant = 'default', badge, stats, ...props }, ref) => {
    const variantConfig = {
      default: { card: 'interactive', button: 'default', glow: 'blue' as const },
      premium: { card: 'interactive', button: 'premium', glow: 'purple' as const },
      success: { card: 'interactive', button: 'success', glow: 'green' as const },
      warning: { card: 'interactive', button: 'warning', glow: 'orange' as const }
    }

    const config = variantConfig[variant]

    return (
      <EnhancedCard
        ref={ref}
        variant={config.card as "default" | "elevated" | "glass" | "gradient" | "interactive"}
        glowColor={config.glow}
        className="group"
        {...props}
      >
        <EnhancedCardHeader icon={icon} badge={badge}>
          <div>
            <EnhancedCardTitle gradient={variant === 'premium'}>
              {title}
            </EnhancedCardTitle>
            <EnhancedCardDescription>
              {description}
            </EnhancedCardDescription>
          </div>
        </EnhancedCardHeader>

        <EnhancedCardContent className="space-y-4">
          {stats && (
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                  {stat.trend && (
                    <div className={cn(
                      "text-xs font-medium",
                      stat.trend === 'up' && "text-green-600",
                      stat.trend === 'down' && "text-red-600",
                      stat.trend === 'neutral' && "text-gray-600"
                    )}>
                      {stat.trendValue}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <EnhancedButton 
            className="w-full group-hover:shadow-lg" 
            variant={config.button as "default" | "link" | "destructive" | "outline" | "secondary" | "ghost" | "success" | "warning" | "premium"}
            asChild
          >
            <a href={href}>Access {title}</a>
          </EnhancedButton>

          {features && (
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-xs text-gray-600">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                  {feature}
                </div>
              ))}
            </div>
          )}
        </EnhancedCardContent>
      </EnhancedCard>
    )
  }
)

DashboardCard.displayName = "DashboardCard"

interface DashboardGridProps {
  children: React.ReactNode
  className?: string
  cols?: 1 | 2 | 3 | 4
}

const DashboardGrid = React.forwardRef<HTMLDivElement, DashboardGridProps>(
  ({ children, className, cols = 3, ...props }, ref) => {
    const gridCols = {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    }

    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-6",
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

DashboardGrid.displayName = "DashboardGrid"

export { DashboardCard, DashboardGrid }