const SHARP_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

const FLAT_TO_SHARP: Record<string, string> = {
  Db: "C#",
  Eb: "D#",
  Gb: "F#",
  Ab: "G#",
  Bb: "A#"
};

const CHORD_PATTERN =
  /(^|[\s[(])([A-G](?:#|b)?(?:m|maj|min|dim|aug|sus|add)?\d*(?:M|º|°)?(?:\/[A-G](?:#|b)?)?)(?=$|[\s)\]])/g;

function normalizeNote(note: string) {
  return FLAT_TO_SHARP[note] ?? note;
}

function transposeNote(note: string, semitones: number) {
  const normalized = normalizeNote(note);
  const index = SHARP_NOTES.indexOf(normalized);

  if (index === -1) {
    return note;
  }

  const nextIndex = (index + semitones + SHARP_NOTES.length * 10) % SHARP_NOTES.length;
  return SHARP_NOTES[nextIndex];
}

export function transposeChord(chord: string, semitones: number) {
  return chord.replace(/^([A-G](?:#|b)?)(.*?)(?:\/([A-G](?:#|b)?))?$/, (_, root: string, quality: string, bass?: string) => {
    const nextRoot = transposeNote(root, semitones);
    const nextBass = bass ? `/${transposeNote(bass, semitones)}` : "";
    return `${nextRoot}${quality}${nextBass}`;
  });
}

export function transposeChordLine(line: string, semitones: number) {
  return line.replace(CHORD_PATTERN, (_, prefix: string, chord: string) => {
    return `${prefix}${transposeChord(chord, semitones)}`;
  });
}

export function transposeLyrics(lyrics: string, semitones: number) {
  if (semitones === 0) {
    return lyrics;
  }

  return lyrics
    .split("\n")
    .map((line) => transposeChordLine(line, semitones))
    .join("\n");
}

export function semitoneLabel(semitones: number) {
  if (semitones === 0) {
    return "Tom original";
  }

  return semitones > 0 ? `+${semitones} semitom` : `${semitones} semitom`;
}
