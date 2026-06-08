import type { ChordShape } from "@/types";

export const chordShapes: ChordShape[] = [
  {
    name: "C",
    instrument: "violao",
    frets: ["x", 3, 2, 0, 1, 0],
    fingers: ["x", 3, 2, "x", 1, "x"],
    baseFret: 1,
    notes: ["C", "E", "G"],
    family: "Maior"
  },
  {
    name: "G",
    instrument: "violao",
    frets: [3, 2, 0, 0, 3, 3],
    fingers: [2, 1, "x", "x", 3, 4],
    baseFret: 1,
    notes: ["G", "B", "D"],
    family: "Maior"
  },
  {
    name: "D",
    instrument: "violao",
    frets: ["x", "x", 0, 2, 3, 2],
    fingers: ["x", "x", "x", 1, 3, 2],
    baseFret: 1,
    notes: ["D", "F#", "A"],
    family: "Maior"
  },
  {
    name: "Em",
    instrument: "violao",
    frets: [0, 2, 2, 0, 0, 0],
    fingers: ["x", 2, 3, "x", "x", "x"],
    baseFret: 1,
    notes: ["E", "G", "B"],
    family: "Menor"
  },
  {
    name: "Am",
    instrument: "violao",
    frets: ["x", 0, 2, 2, 1, 0],
    fingers: ["x", "x", 2, 3, 1, "x"],
    baseFret: 1,
    notes: ["A", "C", "E"],
    family: "Menor"
  },
  {
    name: "F",
    instrument: "violao",
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    baseFret: 1,
    notes: ["F", "A", "C"],
    family: "Maior com pestana"
  },
  {
    name: "E5",
    instrument: "guitarra",
    frets: [0, 2, 2, "x", "x", "x"],
    fingers: ["x", 1, 3, "x", "x", "x"],
    baseFret: 1,
    notes: ["E", "B"],
    family: "Power chord"
  },
  {
    name: "A5",
    instrument: "guitarra",
    frets: ["x", 0, 2, 2, "x", "x"],
    fingers: ["x", "x", 1, 3, "x", "x"],
    baseFret: 1,
    notes: ["A", "E"],
    family: "Power chord"
  },
  {
    name: "D7M",
    instrument: "violao",
    frets: ["x", "x", 0, 2, 2, 2],
    fingers: ["x", "x", "x", 1, 1, 1],
    baseFret: 1,
    notes: ["D", "F#", "A", "C#"],
    family: "Setima maior"
  }
];
