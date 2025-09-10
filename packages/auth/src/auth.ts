import NextAuth from 'next-auth';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from '@aethernest/db';
import { User } from './types';

// Function to get the appropriate NEXTAUTH_URL based on the portal
function getNextAuthUrl(): string {
  // Check for portal-specific NEXTAUTH_URL variables
  if (process.env.ADMIN_NEXTAUTH_URL) {
    return process.env.ADMIN_NEXTAUTH_URL;
  }
  if (process.env.OWNER_NEXTAUTH_URL) {
    return process.env.OWNER_NEXTAUTH_URL;
  }
  if (process.env.TENANT_NEXTAUTH_URL) {
    return process.env.TENANT_NEXTAUTH_URL;
  }
  
  // Fallback to generic NEXTAUTH_URL or localhost
  return process.env.NEXTAUTH_URL || "http://localhost:3000";
}

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          console.log('[Auth] Authorize attempt for:', credentials?.email);
          
          if (!credentials?.email || !credentials?.password) {
            console.log('[Auth] Missing credentials');
            return null;
          }

          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
            include: {
              role: true,
              organization: true,
            },
          });

          if (!user) {
            console.log('[Auth] User not found:', credentials.email);
            return null;
          }

          if (!user.password) {
            console.log('[Auth] User has no password:', credentials.email);
            return null;
          }

          const isPasswordValid = await bcrypt.compare(credentials.password, user.password);

          if (!isPasswordValid) {
            console.log('[Auth] Invalid password for:', credentials.email);
            return null;
          }

          console.log('[Auth] Successful authentication for:', credentials.email, 'Role:', user.role?.name);

        // Transform the user to match the expected User type
        const transformedUser: User = {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          phone: user.phone,
          address: user.address,
          organizationId: user.organizationId,
          roleId: user.roleId,
          role: user.role ? {
            id: user.role.id,
            name: user.role.name,
            description: user.role.description || undefined,
          } : null,
          organization: user.organization ? {
            id: user.organization.id,
            name: user.organization.name,
            slug: user.organization.slug,
            description: user.organization.description || undefined,
          } : null,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        };

        return transformedUser;
        } catch (error) {
          console.error('[Auth] Authorization error:', error);
          return null;
        }
      },
    }),
  ],
  session: { 
    strategy: 'jwt' as const,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        // Type assertion to handle custom user properties
        const customUser = user as any;
        token.id = customUser.id;
        token.email = customUser.email;
        token.name = customUser.name;
        token.image = customUser.image;
        token.role = customUser.role?.name || null;
        token.organizationId = customUser.organizationId || null;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (token) {
        // Type assertion to handle custom session properties
        const customSession = session as any;
        customSession.user.id = token.id as string;
        customSession.user.role = token.role as string | null;
        customSession.user.organizationId = token.organizationId as string | null;
      }
      return session;
    },
  },
  pages: { 
    signIn: '/auth/signin', 
    error: '/auth/error',
    signOut: '/auth/signout',
  },
  debug: process.env.NODE_ENV !== 'production', // Only debug in development
  secret: process.env.NEXTAUTH_SECRET,
  useSecureCookies: process.env.NODE_ENV === 'production',
  trustHost: true, // Trust the host header for Vercel deployments
  url: getNextAuthUrl(), // Use portal-specific NEXTAUTH_URL
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === 'production' 
        ? '__Secure-next-auth.session-token' 
        : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
};

export const handler = (NextAuth as any)(authOptions);
export { handler as GET, handler as POST };

// Utility functions for server-side session checks
export async function getServerSession() {
  const nextAuth = await import('next-auth');
  const getSession = (nextAuth as any).getServerSession;
  return getSession(authOptions);
}

export async function getCurrentUser() {
  const session = await getServerSession();
  if (!session?.user) return null;

  // Type assertion to handle custom user properties
  const customSession = session as any;
  if (!customSession.user?.id) return null;

  return await prisma.user.findUnique({
    where: { id: customSession.user.id },
    include: {
      role: true,
      organization: true,
    },
  });
}

export async function requireAuth() {
  const session = await getServerSession();
  if (!session) {
    throw new Error('Authentication required');
  }
  return session;
}