import { NextResponse, NextRequest } from "next/server";
import { withAuth } from "next-auth/middleware";
import { getToken } from "next-auth/jwt";

export default withAuth(
  function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const token = (request as any).nextauth?.token;

    if (
      token &&
      (pathname === "/signup" || pathname === "/login" || pathname === "/")
    ) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if(!token &&
      (pathname === "/" || pathname === "/dashboard")
    ){
      return NextResponse.redirect(new URL("/login", request.url))
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized({ req, token }) {
        const { pathname } = req.nextUrl;

        if (
          pathname.startsWith("/api/auth") ||
          pathname.startsWith("/api/imagekit-auth") ||
          pathname === "/signup" ||
          pathname === "/login" ||
          pathname.startsWith("/api/video") ||
          pathname === "/api/signup" ||
          pathname === "/"
        ) {
          return true;
        }

        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
