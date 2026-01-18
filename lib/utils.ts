import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class names and merges Tailwind CSS classes intelligently.
 *
 * This utility function:
 * - Accepts any number of class values (strings, objects, arrays)
 * - Filters out falsy values for conditional classes
 * - Merges conflicting Tailwind classes (last one wins)
 *
 * @example
 * ```tsx
 * // Basic usage
 * cn('px-2 py-1', 'text-red-500')
 * // => 'px-2 py-1 text-red-500'
 *
 * // Conditional classes
 * cn('px-2 py-1', isActive && 'bg-blue-500')
 * // => 'px-2 py-1 bg-blue-500' (if isActive is true)
 * // => 'px-2 py-1' (if isActive is false)
 *
 * // Merging conflicting classes
 * cn('px-2 py-1', 'px-4')
 * // => 'py-1 px-4' (px-4 overrides px-2)
 *
 * // Object syntax
 * cn({
 *   'text-red-500': hasError,
 *   'text-green-500': !hasError,
 * })
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a date into a human-readable string.
 *
 * @example
 * ```tsx
 * formatDate(new Date('2024-01-15'))
 * // => 'Jan 15, 2024'
 * ```
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats a number as currency (USD by default).
 *
 * @example
 * ```tsx
 * formatCurrency(1234.56)
 * // => '$1,234.56'
 *
 * formatCurrency(1234.56, 'EUR')
 * // => '€1,234.56'
 * ```
 */
export function formatCurrency(
  amount: number,
  currency: string = "USD"
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Truncates a string to a maximum length and adds ellipsis.
 *
 * @example
 * ```tsx
 * truncate('This is a long string', 10)
 * // => 'This is a...'
 * ```
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

/**
 * Debounces a function call.
 *
 * @example
 * ```tsx
 * const handleSearch = debounce((query: string) => {
 *   console.log('Searching for:', query);
 * }, 300);
 * ```
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Delays execution for a specified number of milliseconds.
 *
 * @example
 * ```tsx
 * await sleep(1000); // Wait 1 second
 * console.log('Done!');
 * ```
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates a random ID string.
 *
 * @example
 * ```tsx
 * generateId()
 * // => 'xyz123abc'
 * ```
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

/**
 * Safely parses JSON with error handling.
 *
 * @example
 * ```tsx
 * const data = safeJsonParse<User>('{"name":"John"}', { name: 'Unknown' });
 * ```
 */
export function safeJsonParse<T>(
  json: string,
  fallback: T
): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * Capitalizes the first letter of a string.
 *
 * @example
 * ```tsx
 * capitalize('hello world')
 * // => 'Hello world'
 * ```
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Converts a string to kebab-case.
 *
 * @example
 * ```tsx
 * kebabCase('Hello World')
 * // => 'hello-world'
 * ```
 */
export function kebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

/**
 * Groups an array of items by a key.
 *
 * @example
 * ```tsx
 * const users = [
 *   { name: 'John', role: 'admin' },
 *   { name: 'Jane', role: 'user' },
 *   { name: 'Bob', role: 'admin' },
 * ];
 * groupBy(users, 'role')
 * // => {
 * //   admin: [{ name: 'John', role: 'admin' }, { name: 'Bob', role: 'admin' }],
 * //   user: [{ name: 'Jane', role: 'user' }],
 * // }
 * ```
 */
export function groupBy<T>(
  array: T[],
  key: keyof T
): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
}
