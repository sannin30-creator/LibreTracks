import { memo, useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";

import {
  getEffectiveBpmAt,
  type SongRegionSummary,
  type SongView,
} from "@libretracks/shared/models";

import { getRemoteStrings } from "./i18n";
import { lyricsRegionAt } from "./lyricsWidget";
import { parseGp5, type TabSong } from "./tabs/gp5";
import {
  DRUM_LANES,
  buildQuarterTable,
  defaultTrackIndex,
  drawMeasure,
  packTab,
  positionInTab,
  quartersAt,
  unpackTab,
} from "./tabs/tabLogic";

const STRINGS = getRemoteStrings();
const POLL_MS = 100;
const STORAGE_PREFIX = "libretracks.remote.tab.";
const SETTINGS_PREFIX = "libretracks.remote.tabsettings.";
const MAX_FILE_BYTES = 8 * 1024 * 1024;

type TabSettings = { track: number; shift: number; bars: number };
const DEFAULT_SETTINGS: TabSettings = { track: -1, shift: 0, bars: 2 };

function readSettings(regionId: string): TabSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_PREFIX + regionId);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<TabSettings>;
    return {
      track: typeof parsed.track === "number" ? parsed.track : -1,
      shift: typeof parsed.shift === "number" ? Math.round(parsed.shift) : 0,
      bars: parsed.bars === 1 || parsed.bars === 3 ? parsed.bars : 2,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeSettings(regionId: string, settings: TabSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_PREFIX + regionId, JSON.stringify(settings));
  } catch {
    // Private mode: the choice just does not stick.
  }
}

function readStoredTab(regionId: string): TabSong | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + regionId);
    return raw ? unpackTab(raw) : null;
  } catch {
    return null;
  }
}

const ROW_GAP = 15;
const TOP_PAD = 16;
const BAR_WIDTH = 240;
const LEFT_PAD = 6;

type StaffProps = {
  song: TabSong;
  trackIndex: number;
  measureIndex: number;
  /** 0..1 position of the playhead inside this bar, or null for none. */
  playhead: number | null;
  label: string;
};

const Staff = memo(function Staff({ song, trackIndex, measureIndex, playhead, label }: StaffProps) {
  const track = song.tracks[trackIndex];
  const measure = song.measures[measureIndex];
  if (!track || !measure) return <div className="tab-bar tab-bar-empty" />;
  const rows = track.isPercussion ? DRUM_LANES.length : Math.max(1, track.stringCount);
  const height = TOP_PAD + (rows - 1) * ROW_GAP + 12;
  const innerWidth = BAR_WIDTH - LEFT_PAD * 2;
  const notes = drawMeasure(track, measureIndex, measure);
  return (
    <div className="tab-bar">
      <div className="tab-bar-number">{label}</div>
      <svg
        viewBox={`0 0 ${BAR_WIDTH} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={label}
      >
        {Array.from({ length: rows }, (_, row) => (
          <line
            key={row}
            className="tab-string"
            x1={0}
            x2={BAR_WIDTH}
            y1={TOP_PAD + row * ROW_GAP}
            y2={TOP_PAD + row * ROW_GAP}
          />
        ))}
        <line className="tab-barline" x1={0} x2={0} y1={TOP_PAD} y2={TOP_PAD + (rows - 1) * ROW_GAP} />
        <line
          className="tab-barline"
          x1={BAR_WIDTH}
          x2={BAR_WIDTH}
          y1={TOP_PAD}
          y2={TOP_PAD + (rows - 1) * ROW_GAP}
        />
        {track.isPercussion
          ? DRUM_LANES.map((lane, row) => (
              <text key={lane} className="tab-lane-name" x={2} y={TOP_PAD + row * ROW_GAP + 3}>
                {lane}
              </text>
            ))
          : null}
        {notes.map((note, index) => {
          const x = LEFT_PAD + 8 + note.x * (innerWidth - 16);
          const y = TOP_PAD + note.row * ROW_GAP;
          return track.isPercussion ? (
            <circle key={index} className="tab-drum-hit" cx={x} cy={y} r={4.5} />
          ) : (
            <g key={index}>
              <rect className="tab-note-bg" x={x - 6} y={y - 7} width={12} height={14} rx={2} />
              <text className={note.tied ? "tab-note is-tied" : "tab-note"} x={x} y={y + 4} textAnchor="middle">
                {note.label}
              </text>
            </g>
          );
        })}
        {playhead !== null ? (
          <line
            className="tab-playhead"
            x1={LEFT_PAD + 8 + playhead * (innerWidth - 16)}
            x2={LEFT_PAD + 8 + playhead * (innerWidth - 16)}
            y1={2}
            y2={height - 2}
          />
        ) : null}
      </svg>
    </div>
  );
});

type Props = {
  songView: SongView | null;
  getPositionSeconds: () => number;
};

export function TabWidget({ songView, getPositionSeconds }: Props) {
  const [region, setRegion] = useState<SongRegionSummary | null>(null);
  const [song, setSong] = useState<TabSong | null>(null);
  const [settings, setSettings] = useState<TabSettings>(DEFAULT_SETTINGS);
  const [position, setPosition] = useState<{ measureIndex: number; fraction: number }>({
    measureIndex: 0,
    fraction: 0,
  });
  const [message, setMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const songViewRef = useRef(songView);
  songViewRef.current = songView;

  // Follow the song the playhead is in (else the next one, else the first).
  useEffect(() => {
    const update = () => {
      const current = songViewRef.current;
      if (!current || current.regions.length === 0) {
        setRegion(null);
        return;
      }
      const next = lyricsRegionAt(current.regions, getPositionSeconds());
      setRegion((previous) => (previous?.id === next?.id ? previous : next));
    };
    update();
    const timer = window.setInterval(update, 400);
    return () => window.clearInterval(timer);
  }, [getPositionSeconds]);

  const regionId = region?.id ?? null;
  useEffect(() => {
    setMessage(null);
    if (!regionId) {
      setSong(null);
      return;
    }
    setSong(readStoredTab(regionId));
    setSettings(readSettings(regionId));
  }, [regionId]);

  const tempoSignature = songView
    ? songView.tempoMarkers.map((marker) => `${marker.startSeconds}:${marker.bpm}:${marker.ramp ? 1 : 0}`).join("|") +
      `#${songView.bpm}`
    : "";
  const regionStart = region?.startSeconds ?? 0;
  const regionEnd = region?.endSeconds ?? 0;
  const regionWarp = region ? `${region.transposeSemitones}:${region.warpEnabled ? 1 : 0}` : "";
  // The cumulative quarter-note table follows the project's tempo (and varispeed).
  const quarterTable = useMemo(() => {
    if (!songViewRef.current || !regionId) return null;
    const view = songViewRef.current;
    return buildQuarterTable((seconds) => getEffectiveBpmAt(view, seconds), regionStart, regionEnd);
    // tempoSignature/regionWarp stand in for the parts of songView that change timing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regionId, regionStart, regionEnd, tempoSignature, regionWarp]);

  const trackIndex = useMemo(() => {
    if (!song) return 0;
    if (settings.track >= 0 && settings.track < song.tracks.length) return settings.track;
    return defaultTrackIndex(song);
  }, [song, settings.track]);

  useEffect(() => {
    if (!song || !quarterTable || !songViewRef.current) return undefined;
    const bpmAtStart = getEffectiveBpmAt(songViewRef.current, regionStart);
    const tick = () => {
      const quarters = quartersAt(quarterTable, regionStart, getPositionSeconds(), bpmAtStart);
      const next = positionInTab(song.measures, quarters, settings.shift);
      setPosition((previous) =>
        previous.measureIndex === next.measureIndex && Math.abs(previous.fraction - next.fraction) < 0.02
          ? previous
          : next,
      );
    };
    tick();
    const timer = window.setInterval(tick, POLL_MS);
    return () => window.clearInterval(timer);
  }, [song, quarterTable, regionStart, settings.shift, getPositionSeconds]);

  const changeSettings = useCallback(
    (patch: Partial<TabSettings>) => {
      setSettings((previous) => {
        const next = { ...previous, ...patch };
        if (regionId) writeSettings(regionId, next);
        return next;
      });
    },
    [regionId],
  );

  const onFileChosen = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      event.currentTarget.value = "";
      if (!file || !regionId) return;
      try {
        if (file.size > MAX_FILE_BYTES) throw new Error("too big");
        const parsed = parseGp5(await file.arrayBuffer());
        setSong(parsed);
        setMessage(null);
        try {
          window.localStorage.setItem(STORAGE_PREFIX + regionId, packTab(parsed));
        } catch {
          setMessage(STRINGS.tabsNotSaved);
        }
        changeSettings({ track: -1 });
      } catch {
        setMessage(STRINGS.tabsBadFile);
      }
    },
    [regionId, changeSettings],
  );

  const removeTab = useCallback(() => {
    if (!regionId) return;
    try {
      window.localStorage.removeItem(STORAGE_PREFIX + regionId);
    } catch {
      // nothing to remove
    }
    setSong(null);
  }, [regionId]);

  const fileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept=".gp5"
      className="tab-file-input"
      onChange={onFileChosen}
    />
  );

  if (!region) {
    return <div className="tab-widget tab-widget-empty">{STRINGS.tabsNoSong}</div>;
  }

  if (!song) {
    return (
      <div className="tab-widget tab-widget-empty">
        <p>{STRINGS.tabsEmpty}</p>
        <button type="button" className="tab-button" onClick={() => fileInputRef.current?.click()}>
          {STRINGS.tabsLoad}
        </button>
        {message ? <p className="tab-message">{message}</p> : null}
        {fileInput}
      </div>
    );
  }

  const lastIndex = song.measures.length - 1;
  const firstShown = Math.min(Math.max(position.measureIndex, 0), lastIndex);
  const shownIndexes: number[] = [];
  for (let i = 0; i < settings.bars && firstShown + i <= lastIndex; i += 1) shownIndexes.push(firstShown + i);
  const outside = position.measureIndex < 0 ? STRINGS.tabsBeforeStart : position.measureIndex > lastIndex ? STRINGS.tabsAfterEnd : null;

  return (
    <div className="tab-widget">
      <div className="tab-toolbar">
        <label className="tab-field">
          <span>{STRINGS.tabsTrack}</span>
          <select value={trackIndex} onChange={(event) => changeSettings({ track: Number(event.target.value) })}>
            {song.tracks.map((track) => (
              <option key={track.index} value={track.index}>
                {track.name || `#${track.index + 1}`}
              </option>
            ))}
          </select>
        </label>
        <div className="tab-field">
          <span>{STRINGS.tabsShift}</span>
          <div className="tab-stepper">
            <button type="button" onClick={() => changeSettings({ shift: settings.shift - 1 })} aria-label="−">
              −
            </button>
            <output>{settings.shift > 0 ? `+${settings.shift}` : settings.shift}</output>
            <button type="button" onClick={() => changeSettings({ shift: settings.shift + 1 })} aria-label="+">
              +
            </button>
          </div>
        </div>
        <div className="tab-field">
          <span>{STRINGS.tabsBarsShown}</span>
          <div className="tab-stepper">
            {[1, 2, 3].map((count) => (
              <button
                key={count}
                type="button"
                className={settings.bars === count ? "is-active" : ""}
                onClick={() => changeSettings({ bars: count })}
              >
                {count}
              </button>
            ))}
          </div>
        </div>
      </div>
      {outside ? <div className="tab-outside">{outside}</div> : null}
      <div className="tab-bars">
        {shownIndexes.map((measureIndex, order) => (
          <Staff
            key={measureIndex}
            song={song}
            trackIndex={trackIndex}
            measureIndex={measureIndex}
            playhead={order === 0 && position.measureIndex === measureIndex ? position.fraction : null}
            label={STRINGS.tabsBar.replace("{n}", String(measureIndex + 1))}
          />
        ))}
      </div>
      <div className="tab-footer">
        <span className="tab-title">{song.title}</span>
        <button type="button" className="tab-button tab-button-small" onClick={() => fileInputRef.current?.click()}>
          {STRINGS.tabsReplace}
        </button>
        <button type="button" className="tab-button tab-button-small" onClick={removeTab}>
          {STRINGS.tabsRemove}
        </button>
      </div>
      {message ? <p className="tab-message">{message}</p> : null}
      {fileInput}
    </div>
  );
}
