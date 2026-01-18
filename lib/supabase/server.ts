import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Creates a Supabase client for use in Server Components and Server Actions.
 *
 * This client automatically handles cookie-based authentication and is optimized
 * for server-side rendering. Use this in:
 * - Server Components
 * - Server Actions
 * - Route Handlers
 * - Middleware
 *
 * @example
 * ```tsx
 * // In a Server Component
 * import { createClient } from '@/lib/supabase/server';
 *
 * export default async function Page() {
 *   const supabase = await createClient();
 *   const { data, error } = await supabase.from('posts').select();
 *   return <div>{JSON.stringify(data)}</div>;
 * }
 * ```
 *
 * @example
 * ```tsx
 * // In a Server Action
 * 'use server';
 * import { createClient } from '@/lib/supabase/server';
 *
 * export async function createPost(formData: FormData) {
 *   const supabase = await createClient();
 *   const { data, error } = await supabase
 *     .from('posts')
 *     .insert({ title: formData.get('title') });
 *   return data;
 * }
 * ```
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  );
}

/**
 * Creates a Supabase admin client with service role privileges.
 *
 * WARNING: This client bypasses Row Level Security (RLS) policies.
 * Only use in server-side code where you need elevated permissions.
 * Never expose the service role key to the client.
 *
 * Common use cases:
 * - Admin operations
 * - Bulk data operations
 * - Background jobs
 * - Migrations
 *
 * @example
 * ```tsx
 * // In a Server Action (admin-only)
 * 'use server';
 * import { createAdminClient } from '@/lib/supabase/server';
 *
 * export async function deleteAllPosts() {
 *   const supabase = createAdminClient();
 *   await supabase.from('posts').delete().neq('id', 0);
 * }
 * ```
 */
export function createAdminClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {
          // Admin client doesn't need to set cookies
        },
      },
    }
  );
}
