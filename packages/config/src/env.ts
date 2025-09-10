import { z } from 'zod';

// Environment schema
export const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url(),
  
  // Authentication
  NEXTAUTH_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(32),
  
  // Portal-specific NEXTAUTH_URL variables
  ADMIN_NEXTAUTH_URL: z.string().url().optional(),
  OWNER_NEXTAUTH_URL: z.string().url().optional(),
  TENANT_NEXTAUTH_URL: z.string().url().optional(),
  
  // OAuth Providers (optional)
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  
  // File Storage (optional)
  UPLOADTHING_SECRET: z.string().optional(),
  UPLOADTHING_APP_ID: z.string().optional(),
  
  // Email (optional)
  RESEND_API_KEY: z.string().optional(),
});

// Environment type
export type Env = z.infer<typeof envSchema>;

// Validate environment variables
export function validateEnv(): Env {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    console.error('❌ Invalid environment variables:', error);
    process.exit(1);
  }
}

// Get validated environment variables
export const env = validateEnv();

// Function to get NEXTAUTH_URL dynamically based on current port
export function getNextAuthUrl(): string {
  // Check for portal-specific NEXTAUTH_URL variables first
  if (process.env.ADMIN_NEXTAUTH_URL) {
    return process.env.ADMIN_NEXTAUTH_URL;
  }
  if (process.env.OWNER_NEXTAUTH_URL) {
    return process.env.OWNER_NEXTAUTH_URL;
  }
  if (process.env.TENANT_NEXTAUTH_URL) {
    return process.env.TENANT_NEXTAUTH_URL;
  }
  
  // If NEXTAUTH_URL is explicitly set, use it
  if (process.env.NEXTAUTH_URL) {
    return process.env.NEXTAUTH_URL;
  }
  
  // Otherwise, try to determine from the current request or default to localhost:3000
  // This is a fallback for development
  return "http://localhost:3000";
} 