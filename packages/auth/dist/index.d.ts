import * as _prisma_client from '@prisma/client';
import * as next_auth_providers_credentials from 'next-auth/providers/credentials';
import * as next_auth_adapters from 'next-auth/adapters';

declare const authOptions: {
    adapter: next_auth_adapters.Adapter;
    providers: next_auth_providers_credentials.CredentialsConfig<{
        email: {
            label: string;
            type: string;
        };
        password: {
            label: string;
            type: string;
        };
    }>[];
    session: {
        strategy: "jwt";
        maxAge: number;
    };
    callbacks: {
        jwt({ token, user }: {
            token: any;
            user: any;
        }): Promise<any>;
        session({ session, token }: {
            session: any;
            token: any;
        }): Promise<any>;
    };
    pages: {
        signIn: string;
        error: string;
        signOut: string;
    };
    debug: boolean;
    secret: string | undefined;
    useSecureCookies: boolean;
    trustHost: boolean;
    url: string;
    cookies: {
        sessionToken: {
            name: string;
            options: {
                httpOnly: boolean;
                sameSite: string;
                path: string;
                secure: boolean;
            };
        };
    };
};
declare const handler: any;

declare function getServerSession(): Promise<any>;
declare function getCurrentUser(): Promise<({
    organization: {
        name: string;
        id: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
    role: {
        name: _prisma_client.$Enums.UserRole;
        id: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
    } | null;
} & {
    name: string | null;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    organizationId: string | null;
    address: string | null;
    email: string;
    image: string | null;
    phone: string | null;
    emergencyContact: string | null;
    dateOfBirth: Date | null;
    ssn: string | null;
    password: string | null;
    roleId: string | null;
}) | null>;
declare function requireAuth(): Promise<any>;

type RoleType = 'MANAGER' | 'OWNER' | 'TENANT' | 'LEASING_AGENT' | 'ACCOUNTANT';
type PermissionAction = 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'MANAGE' | 'VIEW' | 'APPROVE' | 'REJECT';
type PermissionSubject = 'Property' | 'Unit' | 'Lease' | 'WorkOrder' | 'User' | 'Vendor' | 'Applicant' | 'Budget' | 'Financial' | 'Document' | 'Amenity' | 'Booking';
interface Role {
    id: string;
    name: string;
    description?: string;
}
interface Organization {
    id: string;
    name: string;
    slug: string;
    description?: string;
}
interface Permission {
    id: string;
    action: string;
    subject: string;
    createdAt: Date;
    updatedAt: Date;
}
interface User {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
    phone: string | null;
    address: string | null;
    organizationId: string | null;
    roleId: string | null;
    role: Role | null;
    organization: Organization | null;
    createdAt: Date;
    updatedAt: Date;
}
interface UserWithRole extends User {
    role: Role & {
        permissions?: Array<{
            permission: Permission;
        }>;
    };
}
interface Session {
    user: {
        id: string;
        email: string;
        name: string | null;
        image: string | null;
        role: string | null;
        organizationId: string | null;
    };
    expires: string;
}
interface SessionWithPermissions extends Session {
    permissions?: Permission[];
}

export { handler as GET, type Organization, handler as POST, type Permission, type PermissionAction, type PermissionSubject, type Role, type RoleType, type Session, type SessionWithPermissions, type User, type UserWithRole, authOptions, getCurrentUser, getServerSession, handler, requireAuth };
