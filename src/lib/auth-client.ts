import { createAuthClient } from "better-auth/react";
const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
export const authClient = createAuthClient({
  baseURL,
  fetchOptions: {
    credentials: "include",
    headers: {
      Origin:
        typeof window === "undefined"
          ? "http://localhost:3000"
          : window.location.origin,
    },
  },
});
