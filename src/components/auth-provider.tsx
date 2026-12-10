"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { authClient } from "@/lib/auth-client";
import { api, clearToken, createJwt } from "@/lib/api";
import type { User } from "@/lib/types";

type AuthValue = {
  user: User | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthValue>({
  user: null,
  loading: true,
  refresh: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const session = await authClient.getSession();
      if (!session.data?.user) {
        setUser(null);
        clearToken();
        return;
      }

      await createJwt();
      const profile = await api<{ success: boolean; user: User }>(
        "/api/auth-tools/me",
      );
      setUser(profile.user);
    } catch (error) {
      console.error("AUTH PROVIDER ERROR:", error);
      setUser(null);
      clearToken();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      await refresh();
    };
    void initialize();
  }, [refresh]);

  const logout = useCallback(async () => {
    try {
      await authClient.signOut();
    } finally {
      clearToken();
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
