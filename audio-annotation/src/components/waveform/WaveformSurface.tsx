/** @jsxImportSource @emotion/react */
import { forwardRef, useImperativeHandle } from "react";
import type { Envelope } from "../../audio/EnvelopeCache";

/**
 * Renderer-agnostic wrapper around the waveform renderer (wavesurfer.js v7 in
 * the F4 track, fed precomputed peaks + explicit duration so it never decodes
 * media). Every interaction component (BoundaryLayer, SegmentShading, the
 * segmenter, the grid) programs against THIS API only — so if wavesurfer's
 * high-zoom performance on hour-long files fails the F4 perf gate, the renderer
 * can be swapped for a viewport-windowed custom canvas without touching them.
 *
 * CONTRACT ONLY (Phase 0): the imperative API shape is fixed here; the real
 * wavesurfer-backed implementation lands in F4. The stub renders a placeholder
 * and returns zeros so the shape compiles and consumers can wire against it.
 */
export interface WaveformSurfaceApi {
  /** Convert a media time (seconds) to an x pixel in surface coordinates. */
  secondsToPx(seconds: number): number;
  /** Inverse of secondsToPx. */
  pxToSeconds(px: number): number;
  /** Set zoom as pixels-per-second (SayMore 100% ≈ 96 px/s; range ×1–×10). */
  setZoom(minPxPerSec: number): void;
  /** Scroll so `seconds` is visible. */
  scrollToSeconds(seconds: number): void;
  /** Subscribe to horizontal scroll (px). Returns an unsubscribe fn. */
  onScroll(cb: (scrollLeftPx: number) => void): () => void;
  /** Subscribe to zoom changes (px/s). Returns an unsubscribe fn. */
  onZoom(cb: (minPxPerSec: number) => void): () => void;
}

export interface WaveformSurfaceProps {
  /** Precomputed envelope used as wavesurfer `peaks`. Undefined until F2 provides it. */
  envelope?: Envelope;
  /** Explicit media duration (seconds) so the renderer never decodes the media. */
  durationSec: number;
  /** Media element source (Blob/file URL) for transport. */
  mediaUrl?: string;
}

export const WaveformSurface = forwardRef<WaveformSurfaceApi, WaveformSurfaceProps>(
  function WaveformSurface(_props, ref) {
    useImperativeHandle(
      ref,
      (): WaveformSurfaceApi => ({
        secondsToPx: () => 0,
        pxToSeconds: () => 0,
        setZoom: () => {},
        scrollToSeconds: () => {},
        onScroll: () => () => {},
        onZoom: () => () => {}
      }),
      []
    );

    return (
      <div
        data-testid="waveform-surface-stub"
        style={{ height: 96, background: "#f0f0f0" }}
      />
    );
  }
);
