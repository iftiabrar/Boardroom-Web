import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, errorMessage } from "./api-error";
import { apiUrl, TOKEN_COOKIE } from "./session";
import type { ApiSuccess } from "./types";

// For server components and server actions
export async function api<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiSuccess<T>> {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  const res = await fetch(apiUrl(path), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...init.headers,
    },
  });
  if (res.status === 401) redirect("/api/auth/expired");

  const body = await res.json();
  if (!res.ok) throw new ApiError(res.status, errorMessage(body));
  return body;
}
