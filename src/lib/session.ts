export const TOKEN_COOKIE = "boardroom_token";

export const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read it
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24, // 1 day, the same as the token
};

export function apiUrl(path: string) {
  return process.env.API_BASE_URL + "/api/v1" + path;
}