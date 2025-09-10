// Define role types
export type RoleType = 'MANAGER' | 'OWNER' | 'TENANT' | 'LEASING_AGENT' | 'ACCOUNTANT';

// Define permission action types
export type PermissionAction = 
  | 'CREATE'
  | 'READ'
  | 'UPDATE'
  | 'DELETE'
  | 'MANAGE'
  | 'VIEW'
  | 'APPROVE'
  | 'REJECT';

// Define permission subject types
export type PermissionSubject = 
  | 'Property'
  | 'Unit'
  | 'Lease'
  | 'WorkOrder'
  | 'User'
  | 'Vendor'
  | 'Applicant'
  | 'Budget'
  | 'Financial'
  | 'Document'
  | 'Amenity'
  | 'Booking';

// Define role interface
export interface Role {
  id: string;
  name: string;
  description?: string;
}

// Define organization interface
export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

// Define permission interface
export interface Permission {
  id: string;
  action: string;
  subject: string;
  createdAt: Date;
  updatedAt: Date;
}

// Define user interface with role and organization
export interface User {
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

// Define user with role and permissions
export interface UserWithRole extends User {
  role: Role & {
    permissions?: Array<{
      permission: Permission;
    }>;
  };
}

// Define session with basic user information
export interface Session {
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

// Define session with permissions
export interface SessionWithPermissions extends Session {
  permissions?: Permission[];
}