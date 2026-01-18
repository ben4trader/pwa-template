import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Middleware runs on every request before reaching your application.
 *
 * Use it for:
 * - Refreshing Supabase auth sessions
 * - Protecting routes based on authentication
 * - Redirecting users
 * - Adding custom headers
 *
 * IMPORTANT: This middleware runs on the Edge runtime, so not all Node.js
 * APIs are available. Keep it lightweight.
 */
export async function middleware(request: NextRequest) {
  // Skip Supabase if env vars not set (for template preview)
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.next();
  }
  
  // Update Supabase session (handles token refresh)
  const { supabase, response, user } = await updateSession(request);

  // Example: Protect /dashboard routes
  // Uncomment and customize for your needs:
  //
  // if (request.nextUrl.pathname.startsWith('/dashboard')) {
  //   if (!user) {
  //     return NextResponse.redirect(new URL('/login', request.url));
  //   }
  // }

  // Example: Redirect authenticated users away from auth pages
  //
  // if (request.nextUrl.pathname.startsWith('/login') ||
  //     request.nextUrl.pathname.startsWith('/signup')) {
  //   if (user) {
  //     return NextResponse.redirect(new URL('/dashboard', request.url));
  //   }
  // }

  // Example: Add custom headers
  //
  // response.headers.set('x-custom-header', 'my-value');

  return response;
}

/**
 * Configure which routes this middleware runs on.
 *
 * This matcher excludes:
 * - _next/static (static files)
 * - _next/image (image optimization)
 * - favicon.ico
 * - Common static file types (images, fonts, etc.)
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Common static file extensions
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|ttf|eot|ico)$).*)',
  ],
};
