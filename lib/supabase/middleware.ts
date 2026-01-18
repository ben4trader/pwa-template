import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Creates a Supabase client for use in Next.js middleware.
 *
 * This function handles authentication state refresh and session management
 * in middleware. It's essential for protected routes and auth flows.
 *
 * Key features:
 * - Refreshes expired auth tokens
 * - Updates session cookies
 * - Provides auth state for route protection
 *
 * @example
 * ```tsx
 * // middleware.ts
 * import { updateSession } from '@/lib/supabase/middleware';
 *
 * export async function middleware(request: NextRequest) {
 *   return await updateSession(request);
 * }
 *
 * export const config = {
 *   matcher: [
 *     '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
 *   ],
 * };
 * ```
 *
 * @example
 * ```tsx
 * // middleware.ts with route protection
 * import { updateSession } from '@/lib/supabase/middleware';
 *
 * export async function middleware(request: NextRequest) {
 *   const { supabase, response } = await updateSession(request);
 *
 *   // Protect /dashboard routes
 *   if (request.nextUrl.pathname.startsWith('/dashboard')) {
 *     const { data: { user } } = await supabase.auth.getUser();
 *     if (!user) {
 *       return NextResponse.redirect(new URL('/login', request.url));
 *     }
 *   }
 *
 *   return response;
 * }
 * ```
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Return both the supabase client and response for custom middleware logic
  return { supabase, response: supabaseResponse, user };
}
