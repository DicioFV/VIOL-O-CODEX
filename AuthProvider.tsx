"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import type { AppUser } from "@/types";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  isDemoMode: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USER_KEY = "curso-mestre-demo-user";

function readDemoUser() {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(DEMO_USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AppUser;
  } catch {
    window.localStorage.removeItem(DEMO_USER_KEY);
    return null;
  }
}

function writeDemoUser(user: AppUser | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!user) {
    window.localStorage.removeItem(DEMO_USER_KEY);
    return;
  }

  window.localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const isDemoMode = !isSupabaseConfigured || !supabase;

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      if (isDemoMode) {
        if (mounted) {
          setUser(readDemoUser());
          setLoading(false);
        }
        return;
      }

      const {
        data: { session }
      } = await supabase.auth.getSession();

      if (!mounted) {
        return;
      }

      if (!session?.user) {
        setUser(null);
        setLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role, plan")
        .eq("id", session.user.id)
        .maybeSingle();

      setUser({
        id: session.user.id,
        email: session.user.email ?? "",
        role: profile?.role === "admin" ? "admin" : "student",
        plan: profile?.plan ?? "free"
      });
      setLoading(false);
    }

    void loadUser();

    if (isDemoMode) {
      return () => {
        mounted = false;
      };
    }

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(() => {
      void loadUser();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [isDemoMode, supabase]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (password.length < 6) {
        return "Use uma senha com pelo menos 6 caracteres.";
      }

      if (isDemoMode) {
        const demoUser: AppUser = {
          id: `demo-${email}`,
          email,
          role:
            process.env.NEXT_PUBLIC_ENABLE_DEMO_ADMIN === "true" && email.startsWith("admin@")
              ? "admin"
              : "student",
          plan: email.includes("premium") ? "premium_yearly" : "free"
        };
        writeDemoUser(demoUser);
        setUser(demoUser);
        return null;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error?.message ?? null;
    },
    [isDemoMode, supabase]
  );

  const signUp = useCallback(
    async (email: string, password: string) => {
      if (password.length < 6) {
        return "Use uma senha com pelo menos 6 caracteres.";
      }

      if (isDemoMode) {
        const demoUser: AppUser = {
          id: `demo-${email}`,
          email,
          role: "student",
          plan: "free"
        };
        writeDemoUser(demoUser);
        setUser(demoUser);
        return null;
      }

      const { error } = await supabase.auth.signUp({ email, password });
      return error?.message ?? null;
    },
    [isDemoMode, supabase]
  );

  const signOut = useCallback(async () => {
    if (isDemoMode) {
      writeDemoUser(null);
      setUser(null);
      return;
    }

    await supabase.auth.signOut();
    setUser(null);
  }, [isDemoMode, supabase]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, isDemoMode, signIn, signUp, signOut }),
    [user, loading, isDemoMode, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
