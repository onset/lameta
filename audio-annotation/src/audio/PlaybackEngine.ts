import type { TimeRange } from "../model/TimeRange";

/**
 * Playback abstraction over HTMLMediaElement(s) (plan decision: no full-buffer
 * Web Audio decode of the source media). Sub-range playback stops via rAF
 * monitoring (~5–20ms slop, accepted). Careful/translation per-segment WAVs are
 * small object-URL Audio elements sequenced by `playSequence` for the grid's
 * "Both" column option.
 *
 * CONTRACT ONLY: the F2 track supplies the real media-element implementation.
 * `SpyPlaybackEngine` below is the test/dev double every other track uses.
 */
export interface PlayOptions {
  /** Playback rate 0.1–1.0 (native HTMLMediaElement.playbackRate; pitch preserved). */
  rate?: number;
  /** Loop the range up to this many times (grid autoplay uses ≤5). */
  maxLoops?: number;
}

/** A range to play, optionally from a different media source than the main media. */
export interface PlaySource {
  range: TimeRange;
  /** Object URL of a distinct clip (careful/translation WAV); omit for main media. */
  url?: string;
}

export interface PlaybackEngine {
  readonly isPlaying: boolean;
  /** Current playhead position in seconds. */
  readonly positionSec: number;

  /** Play a sub-range of the main media (or the whole thing if omitted). */
  play(range?: TimeRange, opts?: PlayOptions): Promise<void>;

  /** Play several clips back-to-back (the grid "Both" playback option). */
  playSequence(sources: PlaySource[], opts?: PlayOptions): Promise<void>;

  stop(): void;

  setPlaybackRate(rate: number): void;

  dispose(): void;
}

/** Recorded call for assertions in specs. */
export interface PlaybackCall {
  kind: "play" | "playSequence" | "stop" | "setPlaybackRate";
  range?: TimeRange;
  sources?: PlaySource[];
  opts?: PlayOptions;
  rate?: number;
}

/**
 * Non-audio test double. Records calls and lets a test flip `isPlaying` /
 * `positionSec`; never touches the DOM, so it works in the node vitest env.
 */
export class SpyPlaybackEngine implements PlaybackEngine {
  isPlaying = false;
  positionSec = 0;
  readonly calls: PlaybackCall[] = [];

  async play(range?: TimeRange, opts?: PlayOptions): Promise<void> {
    this.calls.push({ kind: "play", range, opts });
    this.isPlaying = true;
  }

  async playSequence(sources: PlaySource[], opts?: PlayOptions): Promise<void> {
    this.calls.push({ kind: "playSequence", sources, opts });
    this.isPlaying = true;
  }

  stop(): void {
    this.calls.push({ kind: "stop" });
    this.isPlaying = false;
  }

  setPlaybackRate(rate: number): void {
    this.calls.push({ kind: "setPlaybackRate", rate });
  }

  dispose(): void {
    this.stop();
  }
}
