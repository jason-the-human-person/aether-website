import * as React from "react"
import { cn } from "@/lib/utils"
import { EnhancedCard, EnhancedCardContent, EnhancedCardDescription, EnhancedCardHeader, EnhancedCardTitle } from "./enhanced-card"
import { EnhancedButton } from "./enhanced-button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react"

interface ModernAuthFormProps {
  title: string
  subtitle?: string
  onSubmit: (email: string, password: string) => Promise<void>
  loading?: boolean
  error?: string
  className?: string
  portalType: 'admin' | 'owner' | 'tenant'
}

const ModernAuthForm = React.forwardRef<HTMLDivElement, ModernAuthFormProps>(
  ({ title, subtitle, onSubmit, loading = false, error, className, portalType, ...props }, ref) => {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [showPassword, setShowPassword] = React.useState(false)

    const portalConfig = {
      admin: {
        gradient: 'from-blue-600 to-indigo-700',
        icon: Shield,
        accentColor: 'blue'
      },
      owner: {
        gradient: 'from-green-600 to-emerald-700',
        icon: Shield,
        accentColor: 'green'
      },
      tenant: {
        gradient: 'from-purple-600 to-violet-700',
        icon: Shield,
        accentColor: 'purple'
      }
    }

    const config = portalConfig[portalType]

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      await onSubmit(email, password)
    }

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-md space-y-8", className)}
        {...props}
      >
        {/* Header */}
        <div className="text-center">
          <div className={cn(
            "mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg",
            config.gradient
          )}>
            <config.icon className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-gray-600">
              {subtitle}
            </p>
          )}
        </div>

        {/* Form Card */}
        <EnhancedCard variant="elevated" className="relative overflow-hidden">
          {/* Decorative background */}
          <div className={cn(
            "absolute top-0 left-0 w-full h-1 bg-gradient-to-r",
            config.gradient
          )} />

          <form onSubmit={handleSubmit}>
            <EnhancedCardHeader className="text-center">
              <EnhancedCardTitle className="text-xl">Sign in to continue</EnhancedCardTitle>
              <EnhancedCardDescription>
                Enter your credentials to access the {portalType} portal
              </EnhancedCardDescription>
            </EnhancedCardHeader>

            <EnhancedCardContent className="space-y-6">
              {error && (
                <div className="p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full flex-shrink-0" />
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <EnhancedButton
                type="submit"
                className="w-full h-12"
                variant={portalType === 'tenant' ? 'premium' : 'default'}
                loading={loading}
                disabled={loading || !email || !password}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </EnhancedButton>

              {/* Help text */}
              <div className="text-center">
                <p className="text-xs text-gray-500">
                  Having trouble signing in?{' '}
                  <a href="/auth/help" className="text-blue-600 hover:text-blue-800 font-medium">
                    Get help
                  </a>
                </p>
              </div>
            </EnhancedCardContent>
          </form>
        </EnhancedCard>

        {/* Security note */}
        <div className="text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
            <Shield className="h-3 w-3" />
            Your connection is secure and encrypted
          </p>
        </div>
      </div>
    )
  }
)

ModernAuthForm.displayName = "ModernAuthForm"

export { ModernAuthForm }
