"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth/AuthProvider";

interface AuthFormProps {
  mode: "login" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, signUp, isDemoMode } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const authError = isLogin ? await signIn(email, password) : await signUp(email, password);
    setSubmitting(false);

    if (authError) {
      setError(authError);
      return;
    }

    const redirectTo = searchParams.get("redirectedFrom") ?? "/dashboard";
    router.push(redirectTo);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isDemoMode ? (
        <div className="rounded-md border border-gold/30 bg-gold/10 p-3 text-sm text-gold">
          Modo local ativo: configure o Supabase em `.env.local` para autenticacao real.
        </div>
      ) : null}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-zinc-200" htmlFor="email">
          Email
        </label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          required
          placeholder="voce@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-zinc-200" htmlFor="password">
          Senha
        </label>
        <Input
          id="password"
          type="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          required
          minLength={6}
          placeholder="minimo 6 caracteres"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}

      <Button type="submit" className="w-full" disabled={submitting}>
        {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
        {submitting ? "Processando..." : isLogin ? "Entrar" : "Criar conta"}
      </Button>

      <p className="text-center text-sm text-zinc-400">
        {isLogin ? "Ainda nao tem conta?" : "Ja tem conta?"}{" "}
        <Link className="font-semibold text-orange hover:text-orange/80" href={isLogin ? "/cadastro" : "/login"}>
          {isLogin ? "Cadastrar" : "Entrar"}
        </Link>
      </p>
    </form>
  );
}
