"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { chordShapes } from "@/data/chords";
import type { ChordShape } from "@/types";

function ChordDiagram({ chord }: { chord: ChordShape }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-black text-white">{chord.name}</h2>
          <p className="text-sm text-zinc-400">{chord.family}</p>
        </div>
        <Badge>{chord.instrument}</Badge>
      </div>

      <div className="mt-5 grid grid-cols-6 gap-2">
        {chord.frets.map((fret, index) => (
          <div key={`${chord.name}-${index}`} className="text-center">
            <div className="text-xs font-bold text-zinc-500">{["E", "A", "D", "G", "B", "e"][index]}</div>
            <div className="mt-2 grid h-14 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-sm font-black text-white">
              {fret}
            </div>
            <div className="mt-1 text-[11px] text-zinc-500">{chord.fingers[index]}</div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-zinc-400">Notas: {chord.notes.join(" · ")}</p>
    </div>
  );
}

export function ChordDictionary() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return chordShapes;
    }

    return chordShapes.filter((chord) => chord.name.toLowerCase().includes(normalized));
  }, [query]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
        <Input
          className="pl-10"
          placeholder="Buscar acorde: C, G, Em, A5..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((chord) => (
          <ChordDiagram key={chord.name} chord={chord} />
        ))}
      </div>
    </div>
  );
}
