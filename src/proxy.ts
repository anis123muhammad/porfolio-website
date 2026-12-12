import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import {
  getConfiguredAdminEmail,
  getSupabasePublicEnv,
} from "@/lib/supabase/env";

/**
 * Next.js 16 Proxy guarding all `/admin` routes and refreshing Supabase SSR cookies.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === "/admin/login";

  const env = getSupabasePublicEnv();
  if (!env) {
    if (!isLoginRoute) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user && user.email) {
    const configuredEmail = getConfiguredAdminEmail();
    const emailMatches =
      !configuredEmail || user.email.toLowerCase() === configuredEmail;

    if (emailMatches) {
      const { data: adminRow } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      isAdmin = Boolean(adminRow);
    }
  }

  // Server Actions enforce `requireAdmin()` themselves, and its redirect is one
  // the client can follow. Redirecting the action POST here only produces an
  // "unexpected response" error in the form.
  const isServerAction = request.headers.has("next-action");

  if (!isAdmin && !isLoginRoute && !isServerAction) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdmin && isLoginRoute) {
    const adminUrl = new URL("/admin", request.url);
    return NextResponse.redirect(adminUrl);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
