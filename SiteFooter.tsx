import Link from "next/link";
import { Guitar } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#07070b]">
      <div className="container grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-orange text-white">
              <Guitar size={22} />
            </span>
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.16em] text-white">
                Curso Mestre
              </p>
              <p className="text-xs text-zinc-500">MVP START vendavel e escalavel</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
            Ensino de violao e guitarra com base solida, cifras inteligentes, ferramentas
            essenciais e arquitetura pronta para as proximas fases.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Plataforma</h2>
          <div className="mt-3 grid gap-2 text-sm text-zinc-400">
            <Link href="/cursos" className="hover:text-white">
              Cursos
            </Link>
            <Link href="/cifras" className="hover:text-white">
              Cifras
            </Link>
            <Link href="/favoritos" className="hover:text-white">
              Favoritos
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Ferramentas</h2>
          <div className="mt-3 grid gap-2 text-sm text-zinc-400">
            <Link href="/ferramentas/metronomo" className="hover:text-white">
              Metronomo
            </Link>
            <Link href="/ferramentas/afinador" className="hover:text-white">
              Afinador
            </Link>
            <Link href="/ferramentas/dicionario-acordes" className="hover:text-white">
              Dicionario de acordes
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-zinc-500">
        © 2026 Curso Mestre de Violao e Guitarra. Conteudo autoral START.
      </div>
    </footer>
  );
}
