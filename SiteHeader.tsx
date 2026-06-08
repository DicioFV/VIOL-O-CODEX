"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Gauge,
  Guitar,
  Headphones,
  Home,
  Library,
  Menu,
  Music2,
  User,
  X
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/cursos", label: "Cursos", icon: BookOpen },
  { href: "/cifras", label: "Cifras", icon: Library },
  { href: "/ferramentas/metronomo", label: "Metronomo", icon: Gauge },
  { href: "/ferramentas/afinador", label: "Afinador", icon: Headphones },
  { href: "/planos", label: "Planos", icon: Music2 }
];

function NavLink({ href, label, icon: Icon, onClick }: (typeof navItems)[number] & { onClick?: () => void }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.08] hover:text-white",
        active && "bg-white/[0.1] text-white"
      )}
    >
      <Icon size={17} aria-hidden="true" />
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/86 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Curso Mestre">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-orange text-white shadow-glow">
            <Guitar size={22} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-black uppercase tracking-[0.16em] text-white">
              Curso Mestre
            </span>
            <span className="text-xs font-semibold text-zinc-400">Violao e Guitarra</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Menu principal">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Link className={buttonClasses({ variant: "secondary", size: "sm" })} href="/dashboard">
                <User size={16} />
                Minha area
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link className={buttonClasses({ variant: "primary", size: "sm" })} href="/login">
              <User size={16} />
              Entrar
            </Link>
          )}
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-background lg:hidden">
          <nav className="container flex flex-col gap-1 py-4" aria-label="Menu mobile">
            {navItems.map((item) => (
              <NavLink key={item.href} {...item} onClick={() => setOpen(false)} />
            ))}
            <Link
              className={buttonClasses({ variant: user ? "secondary" : "primary", className: "mt-3 w-full" })}
              href={user ? "/dashboard" : "/login"}
              onClick={() => setOpen(false)}
            >
              <User size={17} />
              {user ? "Minha area" : "Entrar"}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
