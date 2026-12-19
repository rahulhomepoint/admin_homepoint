// Turns any thrown value into a message a user can act on.
export function getErrorMessage(error: unknown): string {
  if (!error) return "Something went wrong.";
  if (error instanceof TypeError && /fetch|network/i.test(error.message)) {
    return "Cannot reach the server. Check your connection or that the API is running.";
  }
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Something went wrong.";
}
