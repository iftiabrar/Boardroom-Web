import { NextResponse } from "next/server";
import { TOKEN_COOKIE } from "@/lib/session";

// A server component cannot delete a cookie, so it redirects here after a 401
export async function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete(TOKEN_COOKIE);
  return response;
}
