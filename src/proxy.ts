import { auth } from "@/auth";
import { getSafeCallbackUrl } from "@/lib/authRedirect";

export const proxy = auth((req) => {
  const isLoggedIn = !!req.auth;
  const userRole = req.auth?.user?.role;
  const isOnAdmin = req.nextUrl.pathname.startsWith("/admin");
  const isOnLogin = req.nextUrl.pathname.startsWith("/login");

  const isAdmin = userRole === "ADMIN" || userRole === "SUPER_ADMIN";

  if (isOnAdmin) {
    if (!isLoggedIn) {
      const current = `${req.nextUrl.pathname}${req.nextUrl.search}`;
      const loginUrl = new URL("/login", req.nextUrl);
      loginUrl.searchParams.set("callbackUrl", current);
      return Response.redirect(loginUrl);
    }
    if (!isAdmin) {
      return Response.redirect(new URL("/dashboard", req.nextUrl));
    }
  }

  if (isOnLogin && isLoggedIn) {
    const target = getSafeCallbackUrl(
      req.nextUrl.searchParams.get("callbackUrl")
    );
    return Response.redirect(new URL(target, req.nextUrl));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
