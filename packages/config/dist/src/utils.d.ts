import { type ClassValue } from "clsx";
export declare function cn(...inputs: ClassValue[]): string;
export declare function formatCurrency(amount: number, currency?: string): string;
export declare function formatDate(date: Date | string): string;
export declare function formatDateTime(date: Date | string): string;
export declare function formatPhoneNumber(phone: string): string;
export declare function generateId(): string;
export declare function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void;
export declare function throttle<T extends (...args: any[]) => any>(func: T, limit: number): (...args: Parameters<T>) => void;
export declare function isValidEmail(email: string): boolean;
export declare function isValidPhone(phone: string): boolean;
export declare function truncateText(text: string, maxLength: number): string;
export declare function capitalizeFirst(str: string): string;
export declare function slugify(text: string): string;
export declare function getInitials(name: string): string;
export declare function calculatePercentage(value: number, total: number): number;
export declare function sleep(ms: number): Promise<void>;
//# sourceMappingURL=utils.d.ts.map