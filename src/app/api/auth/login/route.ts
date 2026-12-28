import { NextResponse } from "next/server";
import { apiUrl, cookieOptions, TOKEN_COOKIE } from "@/lib/session";

export async function POST(request: Request) {
  const input = await request.text();

  let res: Response;
  try {
    res = await fetch(apiUrl("/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: input,
    });
  } catch {
    return NextResponse.json({ message: "The server is not running" }, { status: 503 });
  }

  const body = await res.json();
  if (!res.ok) return NextResponse.json(body, { status: res.status });

  // Send the user to the browser, but never the token
  const response = NextResponse.json({ success: true, data: { user: body.data.user } });
  response.cookies.set(TOKEN_COOKIE, body.data.access_token, cookieOptions);
  return response;
}
