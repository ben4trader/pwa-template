/**
 * Common TypeScript types and interfaces used throughout the application.
 */

/**
 * Database types
 *
 * These should match your Supabase database schema.
 * Generate these automatically with:
 * npx supabase gen types typescript --local > types/database.ts
 */

// Example: User type
export interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
}

// Example: Profile type
export interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * API Response types
 */

export interface ApiResponse<T = unknown> {
  data: T | null;
  error: string | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Form types
 */

export interface FormState {
  message: string;
  errors?: Record<string, string[]>;
  success?: boolean;
}

/**
 * Utility types
 */

// Make all properties optional recursively
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Make all properties required recursively
export type DeepRequired<T> = {
  [P in keyof T]-?: T[P] extends object ? DeepRequired<T[P]> : T[P];
};

// Extract non-null properties
export type NonNullableFields<T> = {
  [P in keyof T]: NonNullable<T[P]>;
};

// Make specific keys optional
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Make specific keys required
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;
