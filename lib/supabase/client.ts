import { createBrowserClient } from "@supabase/ssr";

/**
 * Creates a Supabase client for use in Client Components.
 *
 * This client is optimized for browser usage and automatically handles
 * cookie-based authentication. Use this in:
 * - Client Components (with 'use client' directive)
 * - Browser event handlers
 * - React hooks
 *
 * Note: This function creates a singleton instance, so you can call it
 * multiple times without creating new clients.
 *
 * @example
 * ```tsx
 * 'use client';
 * import { createClient } from '@/lib/supabase/client';
 * import { useEffect, useState } from 'react';
 *
 * export default function Posts() {
 *   const [posts, setPosts] = useState([]);
 *   const supabase = createClient();
 *
 *   useEffect(() => {
 *     supabase.from('posts').select().then(({ data }) => setPosts(data));
 *   }, [supabase]);
 *
 *   return <div>{JSON.stringify(posts)}</div>;
 * }
 * ```
 *
 * @example
 * ```tsx
 * 'use client';
 * import { createClient } from '@/lib/supabase/client';
 *
 * export default function LoginButton() {
 *   const supabase = createClient();
 *
 *   const handleLogin = async () => {
 *     await supabase.auth.signInWithOAuth({ provider: 'github' });
 *   };
 *
 *   return <button onClick={handleLogin}>Login</button>;
 * }
 * ```
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
