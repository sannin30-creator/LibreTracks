/**
 * Pure logic of the tablature widget: time -> bar mapping, what to draw for a
 * bar, drum lanes, and (de)serialisation of a parsed tab for localStorage.
 * No React, no DOM: testable with plain Node.
 */
import type { TabBeat, TabMeasure, TabNote, TabSong, TabTrack } from "./gp5";

export const TAB_SCHEMA_VERSION = 1;

/* ---------------------------------------------------------------- time map */

/** Resolution of the cumulative quarter-note table, in seconds. */
export const QUARTER_STEP_SECONDS = 0.05;

/**
 * Cumulative quarter notes elapsed since `fromSeconds`, sampled every
 * QUARTER_STEP_SECONDS up to `toSeconds`. `bpmAt` receives timeline seconds,
 * so tempo changes (and varispeed) of the project are followed.
 */
export function buildQuarterTable(
  bpmAt: (seconds: number) => number,
  fromSeconds: number,
  toSeconds: number,
): Float64Array {
  const steps = Math.max(1, Math.ceil((toSeconds - fromSeconds) / QUARTER_STEP_SECONDS) + 1);
  const table = new Float64Array(steps + 1);
  for (let i = 1; i <= steps; i += 1) {
    const middle = fromSeconds + (i - 0.5) * QUARTER_STEP_SECONDS;
    const bpm = bpmAt(middle);
    const safeBpm = Number.isFinite(bpm) && bpm > 0 ? bpm : 120;
    table[i] = table[i - 1] + (QUARTER_STEP_SECONDS * safeBpm) / 60;
  }
  return table;
}

/** Quarter notes since the start of the song for a position (seconds). */
export function quartersAt(
  table: Float64Array,
  fromSeconds: number,
  positionSeconds: number,
  bpmAtStart: number,
): number {
  const offset = positionSeconds - fromSeconds;
  if (offset <= 0) return (offset * bpmAtStart) / 60; // negative: before the song
  const exact = offset / QUARTER_STEP_SECONDS;
  const index = Math.floor(exact);
  if (index >= table.length - 1) {
    return table[table.length - 1] + ((exact - (table.length - 1)) * QUARTER_STEP_SECONDS * bpmAtStart) / 60;
  }
  const fraction = exact - index;
  return table[index] + (table[index + 1] - table[index]) * fraction;
}

export type TabPosition = {
  /** Zero-based measure index (may be < 0 before the tab, >= length after). */
  measureIndex: number;
  /** 0..1 inside that measure. */
  fraction: number;
};

/** Which bar of the tab a number of quarter notes falls in, shifted by whole bars. */
export function positionInTab(
  measures: readonly TabMeasure[],
  quarters: number,
  shiftBars: number,
): TabPosition {
  if (measures.length === 0) return { measureIndex: 0, fraction: 0 };
  // A hair of tolerance: the quarter table accumulates float error, and a
  // position exactly on a bar line must count as the NEW bar.
  quarters += 1e-6;
  const last = measures[measures.length - 1];
  const end = last.startQuarters + last.lengthQuarters;
  let measureIndex: number;
  let fraction: number;
  if (quarters < 0) {
    measureIndex = -1;
    fraction = 0;
  } else if (quarters >= end) {
    measureIndex = measures.length;
    fraction = 0;
  } else {
    // Binary search for the last measure starting at or before `quarters`.
    let low = 0;
    let high = measures.length - 1;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (measures[middle].startQuarters <= quarters) low = middle;
      else high = middle - 1;
    }
    measureIndex = low;
    const measure = measures[low];
    fraction = Math.min(1, Math.max(0, (quarters - measure.startQuarters) / measure.lengthQuarters));
  }
  return { measureIndex: measureIndex + shiftBars, fraction };
}

/* -------------------------------------------------------------- what to draw */

export type DrawnNote = {
  /** 0..1 across the bar. */
  x: number;
  /** Row from the top, 0-based (guitar: 0 = highest string). */
  row: number;
  label: string;
  tied: boolean;
};

export const DRUM_LANES = ["C", "R", "H", "S", "T", "K"] as const;
export type DrumLane = (typeof DRUM_LANES)[number];

/** General MIDI drum note -> lane of the drum chart. */
export function drumLane(midiNote: number): DrumLane | null {
  switch (midiNote) {
    case 35:
    case 36:
      return "K";
    case 37:
    case 38:
    case 39:
    case 40:
      return "S";
    case 41:
    case 43:
    case 45:
    case 47:
    case 48:
    case 50:
      return "T";
    case 42:
    case 44:
    case 46:
      return "H";
    case 49:
    case 52:
    case 55:
    case 57:
      return "C";
    case 51:
    case 53:
    case 59:
      return "R";
    default:
      return null;
  }
}

export function noteLabel(note: TabNote): string {
  if (note.dead) return "x";
  if (note.tied) return "(" + note.fret + ")";
  return String(note.fret);
}

/** Notes of one bar of one track, ready to place on a staff. */
export function drawMeasure(track: TabTrack, measureIndex: number, measure: TabMeasure): DrawnNote[] {
  const beats: TabBeat[] | undefined = track.measures[measureIndex];
  if (!beats) return [];
  const drawn: DrawnNote[] = [];
  for (const beat of beats) {
    if (beat.rest || beat.notes.length === 0) continue;
    const x = Math.min(1, Math.max(0, beat.start / measure.lengthQuarters));
    for (const note of beat.notes) {
      if (track.isPercussion) {
        const lane = drumLane(note.fret);
        if (lane === null) continue;
        drawn.push({ x, row: DRUM_LANES.indexOf(lane), label: "●", tied: false });
      } else {
        drawn.push({ x, row: note.string - 1, label: noteLabel(note), tied: note.tied });
      }
    }
  }
  return drawn;
}

/** The first track that is not drums, used when the player has not chosen one. */
export function defaultTrackIndex(song: TabSong): number {
  const index = song.tracks.findIndex((track) => !track.isPercussion && track.stringCount > 0);
  return index >= 0 ? index : 0;
}

/* ------------------------------------------------------------- persistence */

type PackedNote = [number, number, number]; // string, fret, flags (1 tied, 2 dead)
type PackedBeat = [number, number, PackedNote[]]; // start, length, notes

type PackedTab = {
  v: number;
  title: string;
  artist: string;
  tempo: number;
  measures: [number, number, number, number][]; // startQuarters, numerator, denominator, length
  tracks: {
    name: string;
    perc: boolean;
    strings: number;
    tuning: number[];
    capo: number;
    bars: PackedBeat[][];
  }[];
};

/** Compact form: rests are dropped, notes are tuples. Keeps localStorage small. */
export function packTab(song: TabSong): string {
  const packed: PackedTab = {
    v: TAB_SCHEMA_VERSION,
    title: song.title,
    artist: song.artist,
    tempo: song.tempo,
    measures: song.measures.map((m) => [m.startQuarters, m.numerator, m.denominator, m.lengthQuarters]),
    tracks: song.tracks.map((track) => ({
      name: track.name,
      perc: track.isPercussion,
      strings: track.stringCount,
      tuning: track.tuning,
      capo: track.capo,
      bars: track.measures.map((beats) =>
        beats
          .filter((beat) => !beat.rest && beat.notes.length > 0)
          .map(
            (beat): PackedBeat => [
              Math.round(beat.start * 1000) / 1000,
              Math.round(beat.length * 1000) / 1000,
              beat.notes.map((n): PackedNote => [n.string, n.fret, (n.tied ? 1 : 0) | (n.dead ? 2 : 0)]),
            ],
          ),
      ),
    })),
  };
  return JSON.stringify(packed);
}

export function unpackTab(text: string): TabSong | null {
  try {
    const raw = JSON.parse(text) as PackedTab;
    if (!raw || raw.v !== TAB_SCHEMA_VERSION || !Array.isArray(raw.measures) || !Array.isArray(raw.tracks)) {
      return null;
    }
    const measures: TabMeasure[] = raw.measures.map((m, index) => ({
      number: index + 1,
      startQuarters: m[0],
      numerator: m[1],
      denominator: m[2],
      lengthQuarters: m[3],
    }));
    const tracks: TabTrack[] = raw.tracks.map((t, index) => ({
      index,
      name: t.name,
      isPercussion: t.perc,
      stringCount: t.strings,
      tuning: t.tuning,
      capo: t.capo,
      measures: t.bars.map((beats) =>
        beats.map(
          (beat): TabBeat => ({
            start: beat[0],
            length: beat[1],
            rest: false,
            notes: beat[2].map(
              (n): TabNote => ({ string: n[0], fret: n[1], tied: (n[2] & 1) !== 0, dead: (n[2] & 2) !== 0 }),
            ),
          }),
        ),
      ),
    }));
    return { title: raw.title, artist: raw.artist, version: "stored", tempo: raw.tempo, measures, tracks };
  } catch {
    return null;
  }
}
