import * as React from "react"
import { cn } from "../lib/utils"

interface ModernLayoutProps {
  children: React.ReactNode
  className?: string
  sidebar?: React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode
  mobileNavigation?: React.ReactNode
  variant?: 'default' | 'dashboard' | 'auth' | 'landing' | 'mobile-first'
  showMobileNav?: boolean
}

const ModernLayout = React.forwardRef<HTMLDivElement, ModernLayoutProps>(
  ({ 
    children, 
    className, 
    sidebar, 
    header, 
    footer, 
    mobileNavigation,
    variant = 'default', 
    showMobileNav = true,
    ...props 
  }, ref) => {
    const layoutVariants = {
      default: "min-h-screen bg-neutral-50 font-sans",
      dashboard: "min-h-screen bg-neutral-50 font-sans",
      auth: "min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 font-sans",
      landing: "min-h-screen bg-gradient-to-br from-neutral-900 via-primary-900 to-indigo-900 font-sans",
      'mobile-first': "min-h-screen bg-neutral-50 pb-16 md:pb-0 font-sans"
    }

    if (variant === 'auth') {
      return (
        <div
          ref={ref}
          className={cn(layoutVariants[variant], className)}
          {...props}
        >
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat'
            }} />
          </div>
          <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
            {children}
          </div>
        </div>
      )
    }

    if (variant === 'mobile-first') {
      return (
        <div
          ref={ref}
          className={cn(layoutVariants[variant], className)}
          {...props}
        >
          {header}
          <main className="container-fluid py-6">
            {children}
          </main>
          {footer}
          {showMobileNav && mobileNavigation}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(layoutVariants[variant], className)}
        {...props}
      >
        {header && (
          <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200/50 shadow-sm">
            {header}
          </header>
        )}
        
        <div className="flex flex-1">
          {sidebar && (
            <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16 bg-white/80 backdrop-blur-sm border-r border-neutral-200/50">
              <div className="flex-1 flex flex-col min-h-0 pt-5 pb-4 overflow-y-auto">
                {sidebar}
              </div>
            </aside>
          )}
          
          <main className={cn(
            "flex-1 min-w-0",
            sidebar && "lg:pl-64",
            header && "pt-16"
          )}>
            <div className="container-fluid py-8">
              {children}
            </div>
          </main>
        </div>
        
        {footer && (
          <footer className="bg-white/95 backdrop-blur-md border-t border-neutral-200/50">
            {footer}
          </footer>
        )}
        
        {showMobileNav && mobileNavigation}
      </div>
    )
  }
)

ModernLayout.displayName = "ModernLayout"

export { ModernLayout }