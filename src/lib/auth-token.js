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
    localStorage.removeItem(TOKEN_KEY);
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

export async function fetchWithAutoRefresh(requestFn) {
  let token = await getAuthToken();
  try {
    return await requestFn(token);
  } catch (err) {
    if (String(err?.message || "").includes("401")) {
      token = await getAuthToken({ forceRefresh: true });
      return await requestFn(token);
    }
    throw err;
  }
}