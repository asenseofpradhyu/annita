"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

interface User {
  username: string;
  role: "brand" | "influencer";
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const DEMO_ACCOUNTS: { username: string; password: string; role: User["role"]; displayName: string }[] = [
  { username: "Myannita", password: "Myannita2021", role: "brand", displayName: "MyAnnita" },
  { username: "Influencer", password: "Influencer2021", role: "influencer", displayName: "Carolina Tomé" },
];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("auth_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("auth_user");
      }
    }
    setMounted(true);
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const account = DEMO_ACCOUNTS.find(
      (a) => a.username === username && a.password === password
    );
    if (account) {
      const newUser: User = {
        username: account.displayName,
        role: account.role,
      };
      setUser(newUser);
      localStorage.setItem("auth_user", JSON.stringify(newUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("auth_user");
  }, []);

  if (!mounted) {
    return (
      <AuthContext.Provider
        value={{ user: null, login, logout, isAuthenticated: false }}
      >
        {children}
      </AuthContext.Provider>
    );
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
