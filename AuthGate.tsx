"use client";

import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { buttonClasses } from "@/components/ui/button";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center text-zinc-300">
        Carregando area do aluno...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center">
        <div className="max-w-md rounded-lg border border-white/10 bg-white/[0.05] p-6 text-center">
          <LockKeyhole className="mx-auto mb-4 text-orange" size={34} />
          <h1 className="font-display text-2xl font-black text-white">Acesso protegido</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Entre com email e senha para acessar sua area, favoritos e progresso.
          </p>
          <Link className={buttonClasses({ className: "mt-5 w-full" })} href="/login">
            Fazer login
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
