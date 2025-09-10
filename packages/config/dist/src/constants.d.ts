export declare const APP_NAME = "AetherNest";
export declare const APP_DESCRIPTION = "Multi-tenant property management platform";
export declare const APP_VERSION = "1.0.0";
export declare const API_BASE_URL: string;
export declare const API_VERSION = "v1";
export declare const DEFAULT_PAGE_SIZE = 20;
export declare const MAX_PAGE_SIZE = 100;
export declare const MAX_FILE_SIZE: number;
export declare const ALLOWED_FILE_TYPES: string[];
export declare const SESSION_MAX_AGE: number;
export declare const SESSION_UPDATE_AGE: number;
export declare const RATE_LIMIT_MAX = 1000;
export declare const RATE_LIMIT_WINDOW: number;
export declare const DB_CONNECTION_TIMEOUT = 30000;
export declare const DB_QUERY_TIMEOUT = 10000;
export declare const PASSWORD_MIN_LENGTH = 8;
export declare const PASSWORD_REQUIREMENTS: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
};
export declare const EMAIL_FROM = "noreply@aethernest.co.za";
export declare const EMAIL_SUBJECT_PREFIX = "[AetherNest]";
export declare const NOTIFICATION_TYPES: {
    readonly MAINTENANCE_REQUEST: "maintenance_request";
    readonly PAYMENT_RECEIVED: "payment_received";
    readonly LEASE_EXPIRING: "lease_expiring";
    readonly VIOLATION_ISSUED: "violation_issued";
    readonly WORK_ORDER_COMPLETED: "work_order_completed";
};
export declare const PROPERTY_STATUS: {
    readonly AVAILABLE: "available";
    readonly OCCUPIED: "occupied";
    readonly MAINTENANCE: "maintenance";
    readonly RESERVED: "reserved";
};
export declare const LEASE_STATUS: {
    readonly ACTIVE: "active";
    readonly EXPIRED: "expired";
    readonly TERMINATED: "terminated";
    readonly PENDING: "pending";
};
export declare const WORK_ORDER_STATUS: {
    readonly PENDING: "pending";
    readonly IN_PROGRESS: "in_progress";
    readonly COMPLETED: "completed";
    readonly CANCELLED: "cancelled";
};
export declare const WORK_ORDER_PRIORITY: {
    readonly LOW: "low";
    readonly MEDIUM: "medium";
    readonly HIGH: "high";
    readonly URGENT: "urgent";
};
export declare const APPLICANT_STATUS: {
    readonly INQUIRY: "Inquiry";
    readonly SCREENING: "Screening";
    readonly APPROVED: "Approved";
    readonly REJECTED: "Rejected";
    readonly LEASED: "Leased";
};
export declare const USER_ROLES: {
    readonly MANAGER: "MANAGER";
    readonly OWNER: "OWNER";
    readonly TENANT: "TENANT";
    readonly LEASING_AGENT: "LEASING_AGENT";
    readonly ACCOUNTANT: "ACCOUNTANT";
};
export declare const PERMISSIONS: {
    readonly CREATE_PROPERTY: "CREATE_PROPERTY";
    readonly READ_PROPERTY: "READ_PROPERTY";
    readonly UPDATE_PROPERTY: "UPDATE_PROPERTY";
    readonly DELETE_PROPERTY: "DELETE_PROPERTY";
    readonly CREATE_LEASE: "CREATE_LEASE";
    readonly READ_LEASE: "READ_LEASE";
    readonly UPDATE_LEASE: "UPDATE_LEASE";
    readonly DELETE_LEASE: "DELETE_LEASE";
    readonly CREATE_WORK_ORDER: "CREATE_WORK_ORDER";
    readonly READ_WORK_ORDER: "READ_WORK_ORDER";
    readonly UPDATE_WORK_ORDER: "UPDATE_WORK_ORDER";
    readonly DELETE_WORK_ORDER: "DELETE_WORK_ORDER";
    readonly VIEW_FINANCIALS: "VIEW_FINANCIALS";
    readonly MANAGE_FINANCIALS: "MANAGE_FINANCIALS";
    readonly MANAGE_USERS: "MANAGE_USERS";
    readonly MANAGE_APPLICANTS: "MANAGE_APPLICANTS";
    readonly VIEW_APPLICANTS: "VIEW_APPLICANTS";
};
export declare const ERROR_MESSAGES: {
    readonly AUTHENTICATION_REQUIRED: "Authentication required";
    readonly INSUFFICIENT_PERMISSIONS: "Insufficient permissions";
    readonly ORGANIZATION_ACCESS_REQUIRED: "Organization access required";
    readonly RESOURCE_NOT_FOUND: "Resource not found";
    readonly VALIDATION_ERROR: "Validation error";
    readonly INTERNAL_SERVER_ERROR: "Internal server error";
};
export declare const SUCCESS_MESSAGES: {
    readonly CREATED: "Resource created successfully";
    readonly UPDATED: "Resource updated successfully";
    readonly DELETED: "Resource deleted successfully";
    readonly OPERATION_COMPLETED: "Operation completed successfully";
};
//# sourceMappingURL=constants.d.ts.map