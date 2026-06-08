"use client";

import { useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

function autoCorrelate(buffer: Float32Array, sampleRate: number) {
  let rms = 0;
  for (let index = 0; index < buffer.length; index += 1) {
    rms += buffer[index] * buffer[index];
  }
  rms = Math.sqrt(rms / buffer.length);

  if (rms < 0.01) {
    return -1;
  }

  let bestOffset = -1;
  let bestCorrelation = 0;
  const maxSamples = Math.floor(buffer.length / 2);

  for (let offset = 30; offset < maxSamples; offset += 1) {
    let correlation = 0;
    for (let index = 0; index < maxSamples; index += 1) {
      correlation += Math.abs(buffer[index] - buffer[index + offset]);
    }
    correlation = 1 - correlation / maxSamples;

    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestOffset = offset;
    }
  }

  return bestCorrelation > 0.86 && bestOffset > 0 ? sampleRate / bestOffset : -1;
}

function frequencyToNote(frequency: number) {
  const noteNumber = Math.round(12 * Math.log2(frequency / 440) + 69);
  const noteName = NOTE_NAMES[((noteNumber % 12) + 12) % 12];
  const exactFrequency = 440 * 2 ** ((noteNumber - 69) / 12);
  const cents = Math.floor(1200 * Math.log2(frequency / exactFrequency));

  return { noteName, cents, frequency: Math.round(frequency) };
}

export function SimpleTuner() {
  const [listening, setListening] = useState(false);
  const [note, setNote] = useState<{ noteName: string; cents: number; frequency: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);

  async function start() {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const audioContext = new AudioContextClass();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      const buffer = new Float32Array(analyser.fftSize);
      source.connect(analyser);

      const tick = () => {
        analyser.getFloatTimeDomainData(buffer);
        const frequency = autoCorrelate(buffer, audioContext.sampleRate);
        if (frequency > 0) {
          setNote(frequencyToNote(frequency));
        }
        frameRef.current = window.requestAnimationFrame(tick);
      };

      tick();
      setListening(true);
    } catch {
      setError("Nao foi possivel acessar o microfone. Verifique a permissao do navegador.");
    }
  }

  function stop() {
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setListening(false);
  }

  const cents = note?.cents ?? 0;
  const meterPosition = Math.max(0, Math.min(100, 50 + cents));

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">Afinador</p>
          <h1 className="mt-2 font-display text-4xl font-black text-white">
            {note ? note.noteName : "--"}
          </h1>
        </div>
        <Button variant={listening ? "danger" : "primary"} onClick={listening ? stop : start}>
          {listening ? <Square size={18} /> : <Mic size={18} />}
          {listening ? "Parar" : "Usar microfone"}
        </Button>
      </div>

      <div className="mt-8 rounded-lg border border-white/10 bg-black/25 p-5">
        <div className="relative h-5 rounded-full bg-white/10">
          <div className="absolute left-1/2 top-0 h-5 w-0.5 bg-emerald" />
          <div
            className="absolute top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-orange transition"
            style={{ left: `${meterPosition}%` }}
          />
        </div>
        <div className="mt-4 flex justify-between text-xs font-semibold text-zinc-500">
          <span>Baixo</span>
          <span>Afinado</span>
          <span>Alto</span>
        </div>
      </div>

      <p className="mt-5 text-sm leading-6 text-zinc-400">
        {note
          ? `${note.frequency} Hz · ${cents > 0 ? "+" : ""}${cents} cents`
          : "Toque uma corda por vez perto do microfone para detectar a nota."}
      </p>
      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
    </div>
  );
}
