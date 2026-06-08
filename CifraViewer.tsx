"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/cifras/FavoriteButton";
import { PdfExportButton } from "@/components/pdf/PdfExportButton";
import { semitoneLabel, transposeLyrics } from "@/lib/utils/transposer";
import type { Cifra } from "@/types";

interface CifraViewerProps {
  cifra: Cifra;
}

export function CifraViewer({ cifra }: CifraViewerProps) {
  const [semitones, setSemitones] = useState(0);
  const transposedLyrics = useMemo(
    () => transposeLyrics(cifra.lyrics, semitones),
    [cifra.lyrics, semitones]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <article className="print-surface rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-soft md:p-8">
        <div className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">{cifra.genre}</p>
            <h1 className="mt-2 font-display text-3xl font-black text-white print:text-slate-950 md:text-4xl">
              {cifra.title}
            </h1>
            <p className="mt-2 text-sm text-zinc-400 print:text-slate-600">{cifra.artist}</p>
          </div>
          <div className="flex flex-wrap gap-2 no-print">
            <FavoriteButton type="cifra" id={cifra.slug} />
            <PdfExportButton />
          </div>
        </div>

        <pre className="whitespace-pre-wrap break-words font-mono text-[15px] leading-8 text-zinc-100 print:text-slate-950 md:text-base">
          {transposedLyrics}
        </pre>
      </article>

      <aside className="space-y-4 no-print">
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
          <h2 className="font-display text-xl font-black text-white">Transpositor</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Ajuste por semitons mantendo os acordes dentro da cifra.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <Button variant="secondary" size="icon" onClick={() => setSemitones((value) => value - 1)} aria-label="Descer semitom">
              <Minus size={18} />
            </Button>
            <div className="h-10 flex-1 rounded-md border border-white/10 bg-black/25 px-3 text-center text-sm font-bold leading-10 text-white">
              {semitoneLabel(semitones)}
            </div>
            <Button variant="secondary" size="icon" onClick={() => setSemitones((value) => value + 1)} aria-label="Subir semitom">
              <Plus size={18} />
            </Button>
          </div>

          <Button className="mt-3 w-full" variant="ghost" onClick={() => setSemitones(0)}>
            <RotateCcw size={17} />
            Tom original
          </Button>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
          <h2 className="font-display text-xl font-black text-white">Dados da cifra</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Tom {cifra.key}</Badge>
            <Badge>{cifra.bpm} BPM</Badge>
            <Badge>Nivel {cifra.difficulty}/7</Badge>
          </div>
          {cifra.capo ? <p className="mt-4 text-sm leading-6 text-zinc-400">{cifra.capo}</p> : null}
          <p className="mt-4 text-sm leading-6 text-zinc-300">{cifra.starterTip}</p>
        </div>
      </aside>
    </div>
  );
}
