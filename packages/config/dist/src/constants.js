// Application constants
export const APP_NAME = 'AetherNest';
export const APP_DESCRIPTION = 'Multi-tenant property management platform';
export const APP_VERSION = '1.0.0';
// Import the getNextAuthUrl function
import { getNextAuthUrl } from './env';
// API constants
export const API_BASE_URL = getNextAuthUrl();
export const API_VERSION = 'v1';
// Pagination constants
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
// File upload constants
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
// Session constants
export const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // 30 days
export const SESSION_UPDATE_AGE = 24 * 60 * 60; // 24 hours
// Rate limiting constants
export const RATE_LIMIT_MAX = 1000; // requests per hour
export const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in milliseconds
// Database constants
export const DB_CONNECTION_TIMEOUT = 30000; // 30 seconds
export const DB_QUERY_TIMEOUT = 10000; // 10 seconds
// Security constants
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_REQUIREMENTS = {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
};
// Email constants
export const EMAIL_FROM = 'noreply@aethernest.co.za';
export const EMAIL_SUBJECT_PREFIX = '[AetherNest]';
// Notification constants
export const NOTIFICATION_TYPES = {
    MAINTENANCE_REQUEST: 'maintenance_request',
    PAYMENT_RECEIVED: 'payment_received',
    LEASE_EXPIRING: 'lease_expiring',
    VIOLATION_ISSUED: 'violation_issued',
    WORK_ORDER_COMPLETED: 'work_order_completed',
};
// Property status constants
export const PROPERTY_STATUS = {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    MAINTENANCE: 'maintenance',
    RESERVED: 'reserved',
};
// Lease status constants
export const LEASE_STATUS = {
    ACTIVE: 'active',
    EXPIRED: 'expired',
    TERMINATED: 'terminated',
    PENDING: 'pending',
};
// Work order status constants
export const WORK_ORDER_STATUS = {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
};
// Work order priority constants
export const WORK_ORDER_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    URGENT: 'urgent',
};
// Applicant status constants
export const APPLICANT_STATUS = {
    INQUIRY: 'Inquiry',
    SCREENING: 'Screening',
    APPROVED: 'Approved',
    REJECTED: 'Rejected',
    LEASED: 'Leased',
};
// Role constants
export const USER_ROLES = {
    MANAGER: 'MANAGER',
    OWNER: 'OWNER',
    TENANT: 'TENANT',
    LEASING_AGENT: 'LEASING_AGENT',
    ACCOUNTANT: 'ACCOUNTANT',
};
// Permission constants
export const PERMISSIONS = {
    // Property permissions
    CREATE_PROPERTY: 'CREATE_PROPERTY',
    READ_PROPERTY: 'READ_PROPERTY',
    UPDATE_PROPERTY: 'UPDATE_PROPERTY',
    DELETE_PROPERTY: 'DELETE_PROPERTY',
    // Lease permissions
    CREATE_LEASE: 'CREATE_LEASE',
    READ_LEASE: 'READ_LEASE',
    UPDATE_LEASE: 'UPDATE_LEASE',
    DELETE_LEASE: 'DELETE_LEASE',
    // Work order permissions
    CREATE_WORK_ORDER: 'CREATE_WORK_ORDER',
    READ_WORK_ORDER: 'READ_WORK_ORDER',
    UPDATE_WORK_ORDER: 'UPDATE_WORK_ORDER',
    DELETE_WORK_ORDER: 'DELETE_WORK_ORDER',
    // Financial permissions
    VIEW_FINANCIALS: 'VIEW_FINANCIALS',
    MANAGE_FINANCIALS: 'MANAGE_FINANCIALS',
    // User permissions
    MANAGE_USERS: 'MANAGE_USERS',
    // Applicant permissions
    MANAGE_APPLICANTS: 'MANAGE_APPLICANTS',
    VIEW_APPLICANTS: 'VIEW_APPLICANTS',
};
// Error messages
export const ERROR_MESSAGES = {
    AUTHENTICATION_REQUIRED: 'Authentication required',
    INSUFFICIENT_PERMISSIONS: 'Insufficient permissions',
    ORGANIZATION_ACCESS_REQUIRED: 'Organization access required',
    RESOURCE_NOT_FOUND: 'Resource not found',
    VALIDATION_ERROR: 'Validation error',
    INTERNAL_SERVER_ERROR: 'Internal server error',
};
// Success messages
export const SUCCESS_MESSAGES = {
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    OPERATION_COMPLETED: 'Operation completed successfully',
};
