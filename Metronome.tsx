"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Play, Plus, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

function playClick(accent: boolean) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = accent ? 1220 : 860;
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(accent ? 0.7 : 0.42, context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.08);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.09);
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export function Metronome() {
  const [bpm, setBpm] = useState(80);
  const [beats, setBeats] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(1);
  const intervalRef = useRef<number | null>(null);
  const beatRef = useRef(1);

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
      return;
    }

    beatRef.current = 1;
    setCurrentBeat(1);
    playClick(true);
    intervalRef.current = window.setInterval(() => {
      const next = beatRef.current >= beats ? 1 : beatRef.current + 1;
      beatRef.current = next;
      setCurrentBeat(next);
      playClick(next === 1);
    }, 60000 / bpm);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [bpm, beats, playing]);

  function changeBpm(delta: number) {
    setBpm((value) => Math.min(220, Math.max(40, value + delta)));
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Metronomo</p>
          <h1 className="mt-2 font-display text-4xl font-black text-white">{bpm} BPM</h1>
        </div>
        <Button variant={playing ? "danger" : "primary"} onClick={() => setPlaying((value) => !value)}>
          {playing ? <Square size={18} /> : <Play size={18} />}
          {playing ? "Parar" : "Tocar"}
        </Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="rounded-lg border border-white/10 bg-black/25 p-5">
          <div className="flex items-center justify-between gap-3">
            <Button variant="secondary" size="icon" onClick={() => changeBpm(-5)} aria-label="Diminuir BPM">
              <Minus size={18} />
            </Button>
            <input
              aria-label="BPM"
              type="range"
              min={40}
              max={220}
              value={bpm}
              onChange={(event) => setBpm(Number(event.target.value))}
              className="w-full accent-orange"
            />
            <Button variant="secondary" size="icon" onClick={() => changeBpm(5)} aria-label="Aumentar BPM">
              <Plus size={18} />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-4 gap-3">
            {Array.from({ length: beats }, (_, index) => index + 1).map((beat) => (
              <div
                key={beat}
                className={`grid aspect-square place-items-center rounded-md border text-lg font-black ${
                  playing && beat === currentBeat
                    ? "border-orange bg-orange text-white"
                    : "border-white/10 bg-white/[0.06] text-zinc-400"
                }`}
              >
                {beat}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-black/25 p-5">
          <h2 className="font-display text-xl font-black text-white">Compasso</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[2, 3, 4, 6].map((value) => (
              <button
                key={value}
                className={`h-11 rounded-md border text-sm font-bold transition ${
                  beats === value
                    ? "border-orange bg-orange text-white"
                    : "border-white/10 bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]"
                }`}
                onClick={() => {
                  setBeats(value);
                  setCurrentBeat(1);
                }}
              >
                {value}/4
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
