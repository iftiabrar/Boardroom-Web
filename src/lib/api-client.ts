import { ApiError, errorMessage } from "./api-error";
import type { ApiSuccess } from "./types";

// For client components. It calls our own Next.js server, which adds the token.
export async function apiClient<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiSuccess<T>> {
  const res = await fetch("/api/backend" + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  // A full page load is wanted here, so the old page state is cleared
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  if (res.status === 401) window.location.href = "/api/auth/expired";

  const body = await res.json();
  if (!res.ok) throw new ApiError(res.status, errorMessage(body));
  return body;
}
