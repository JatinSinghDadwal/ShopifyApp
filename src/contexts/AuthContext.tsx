import { createContext, useContext, useState, ReactNode, useCallback } from "react";

type User = { username: string };
type AuthCtx = {
  user: User | null;
  signup: (username: string, password: string) => { ok: boolean; error?: string };
  login: (username: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
};

// In-memory store — wiped on refresh, as requested.
const usersDB = new Map<string, string>();

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const signup = useCallback((username: string, password: string) => {
    const u = username.trim();
    if (!u || !password) return { ok: false, error: "Username and password required." };
    if (usersDB.has(u)) return { ok: false, error: "Username already exists." };
    usersDB.set(u, password);
    setUser({ username: u });
    return { ok: true };
  }, []);

  const login = useCallback((username: string, password: string) => {
    const u = username.trim();
    const stored = usersDB.get(u);
    if (!stored) return { ok: false, error: "Account not found. Sign up first." };
    if (stored !== password) return { ok: false, error: "Wrong password." };
    setUser({ username: u });
    return { ok: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return <Ctx.Provider value={{ user, signup, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}