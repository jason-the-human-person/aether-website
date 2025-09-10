import { z } from 'zod';
export declare const envSchema: z.ZodObject<{
    DATABASE_URL: z.ZodString;
    NEXTAUTH_URL: z.ZodOptional<z.ZodString>;
    NEXTAUTH_SECRET: z.ZodString;
    ADMIN_NEXTAUTH_URL: z.ZodOptional<z.ZodString>;
    OWNER_NEXTAUTH_URL: z.ZodOptional<z.ZodString>;
    TENANT_NEXTAUTH_URL: z.ZodOptional<z.ZodString>;
    GOOGLE_CLIENT_ID: z.ZodOptional<z.ZodString>;
    GOOGLE_CLIENT_SECRET: z.ZodOptional<z.ZodString>;
    UPLOADTHING_SECRET: z.ZodOptional<z.ZodString>;
    UPLOADTHING_APP_ID: z.ZodOptional<z.ZodString>;
    RESEND_API_KEY: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    DATABASE_URL: string;
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL?: string | undefined;
    ADMIN_NEXTAUTH_URL?: string | undefined;
    OWNER_NEXTAUTH_URL?: string | undefined;
    TENANT_NEXTAUTH_URL?: string | undefined;
    GOOGLE_CLIENT_ID?: string | undefined;
    GOOGLE_CLIENT_SECRET?: string | undefined;
    UPLOADTHING_SECRET?: string | undefined;
    UPLOADTHING_APP_ID?: string | undefined;
    RESEND_API_KEY?: string | undefined;
}, {
    DATABASE_URL: string;
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL?: string | undefined;
    ADMIN_NEXTAUTH_URL?: string | undefined;
    OWNER_NEXTAUTH_URL?: string | undefined;
    TENANT_NEXTAUTH_URL?: string | undefined;
    GOOGLE_CLIENT_ID?: string | undefined;
    GOOGLE_CLIENT_SECRET?: string | undefined;
    UPLOADTHING_SECRET?: string | undefined;
    UPLOADTHING_APP_ID?: string | undefined;
    RESEND_API_KEY?: string | undefined;
}>;
export type Env = z.infer<typeof envSchema>;
export declare function validateEnv(): Env;
export declare const env: {
    DATABASE_URL: string;
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL?: string | undefined;
    ADMIN_NEXTAUTH_URL?: string | undefined;
    OWNER_NEXTAUTH_URL?: string | undefined;
    TENANT_NEXTAUTH_URL?: string | undefined;
    GOOGLE_CLIENT_ID?: string | undefined;
    GOOGLE_CLIENT_SECRET?: string | undefined;
    UPLOADTHING_SECRET?: string | undefined;
    UPLOADTHING_APP_ID?: string | undefined;
    RESEND_API_KEY?: string | undefined;
};
export declare function getNextAuthUrl(): string;
//# sourceMappingURL=env.d.ts.map