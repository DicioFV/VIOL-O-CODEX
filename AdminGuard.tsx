"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { buttonClasses } from "@/components/ui/button";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isDemoMode } = useAuth();

  if (loading) {
    return (
      <div className="container flex min-h-[70vh] items-center justify-center text-zinc-300">
        Verificando credenciais...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container flex min-h-[70vh] items-center justify-center">
        <div className="max-w-md rounded-lg border border-white/10 bg-white/[0.05] p-6 text-center">
          <ShieldAlert className="mx-auto text-orange" size={36} />
          <h1 className="mt-4 font-display text-2xl font-black text-white">Admin protegido</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Esta rota e oculta e exige login com perfil administrador.
          </p>
          <Link className={buttonClasses({ className: "mt-5 w-full" })} href="/login?redirectedFrom=/mestre-admin-2024">
            Entrar
          </Link>
        </div>
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="container flex min-h-[70vh] items-center justify-center">
        <div className="max-w-md rounded-lg border border-white/10 bg-white/[0.05] p-6 text-center">
          <ShieldAlert className="mx-auto text-red-300" size={36} />
          <h1 className="mt-4 font-display text-2xl font-black text-white">Acesso negado</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Seu perfil atual nao possui permissao administrativa.
          </p>
          {isDemoMode ? (
            <p className="mt-3 text-xs leading-5 text-gold">
              Para liberar demo admin localmente, use `NEXT_PUBLIC_ENABLE_DEMO_ADMIN=true` e faca
              login com email iniciado por `admin@`.
            </p>
          ) : null}
          <Link className={buttonClasses({ variant: "secondary", className: "mt-5 w-full" })} href="/dashboard">
            Voltar para area do aluno
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
