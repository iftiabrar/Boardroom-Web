export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// The API sends message as a string, or as a list for validation errors
export function errorMessage(body: unknown) {
  const message = (body as { message?: string | string[] } | null)?.message;
  if (Array.isArray(message)) return message.join(". ");
  return message ?? "Something went wrong. Please try again.";
}
