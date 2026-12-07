import { authClient } from "@/lib/auth-client";

const TOKEN_KEY = "token";

export async function getAuthToken({ forceRefresh = false } = {}) {
  if (typeof window === "undefined") {
    return null;
  }

  if (!forceRefresh) {
    const existingToken = localStorage.getItem(TOKEN_KEY);
    if (existingToken) {
      return existingToken;
    }
  }

  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error(error?.message || "Failed to retrieve JWT token");
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  return data.token;
}

export function clearAuthToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}