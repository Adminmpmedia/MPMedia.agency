import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { getSupabasePublicConfig, isAdminRole } from "./config";

function copyResponseState(from: NextResponse, to: NextResponse): NextResponse {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie);
  });
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = from.headers.get(header);
    if (value) {
      to.headers.set(header, value);
    }
  }
  return to;
}

function getSafeNextPath(nextParam: string | null): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return "/admin";
  }
  return nextParam;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const { pathname, search } = request.nextUrl;
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isLoginRoute = pathname === "/admin/login";
  const config = getSupabasePublicConfig();

  if (!config) {
    if (isAdminRoute && !isLoginRoute) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
        Object.entries(headers).forEach(([key, value]) =>
          supabaseResponse.headers.set(key, value)
        );
      }
    }
  });

  // Verify JWT signature and refresh session if needed.
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (isAdminRoute && !isLoginRoute) {
    if (!claims) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return copyResponseState(supabaseResponse, NextResponse.redirect(loginUrl));
    }

    if (!isAdminRole(claims.app_metadata)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("error", "forbidden");
      return copyResponseState(supabaseResponse, NextResponse.redirect(loginUrl));
    }
  }

  if (isLoginRoute && claims && isAdminRole(claims.app_metadata)) {
    const nextUrl = request.nextUrl.clone();
    nextUrl.pathname = getSafeNextPath(request.nextUrl.searchParams.get("next"));
    nextUrl.search = "";
    return copyResponseState(supabaseResponse, NextResponse.redirect(nextUrl));
  }

  return supabaseResponse;
}
