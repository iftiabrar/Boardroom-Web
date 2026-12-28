import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { apiUrl, TOKEN_COOKIE } from "@/lib/session";

type Context = { params: Promise<{ path: string[] }> };

// Browser -> this handler -> NestJS. The token is added here, on the server.
async function forward(request: NextRequest, { params }: Context) {
  const { path } = await params;
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  const hasBody = request.method !== "GET" && request.method !== "DELETE";
  const input = hasBody ? (await request.text()) || "{}" : undefined;

  const target = "/" + path.map(encodeURIComponent).join("/") + request.nextUrl.search;

  try {
    const res = await fetch(apiUrl(target), {
      method: request.method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        // Lets the API see each visitor, not only our own server
        "X-Forwarded-For": request.headers.get("x-forwarded-for") ?? "",
      },
      body: input,
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ message: "The server is not running" }, { status: 503 });
  }
}

export { forward as GET, forward as POST, forward as PATCH, forward as DELETE };
