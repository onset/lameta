import type { AnnotationSegment } from "../AnnotationSegment";

/**
 * DOM-preserving parse/serialize of a `<media>.annotations.eaf` file, mirroring
 * SayMore's `AnnotationFileHelper.cs`.
 *
 * ── CONTRACT ONLY (Phase 0) ──────────────────────────────────────────────────
 * The signatures below are what the F1 (Model & EAF) track implements. Bodies
 * throw so the package compiles and other tracks can code against the shape
 * without a real implementation yet.
 *
 * Compatibility rules the real implementation MUST honor (from the plan):
 *  - HEADER `MEDIA_DESCRIPTOR` MEDIA_URL = filename only; optional second
 *    descriptor with EXTRACTED_FROM for video-derived audio; `PROPERTY
 *    lastUsedAnnotationId`.
 *  - TIME_ORDER: TIME_SLOT ts{n}, TIME_VALUE = integer ms; tolerate missing
 *    TIME_VALUE via interpolation (ELAN "regular annotations").
 *  - Tier "Transcription" (ALIGNABLE_ANNOTATION a{n}); tier "Phrase Free
 *    Translation" (PARENT_REF, REF_ANNOTATION + ANNOTATION_REF). TIER_ID match
 *    is case-insensitive.
 *  - Never renumber existing annotation ids; continue from lastUsedAnnotationId.
 *  - Foreign tiers (e.g. ELAN "User Defined Tier") MUST survive a save — edit the
 *    existing DOM rather than regenerating it.
 *  - Segments past media duration are trimmed on save.
 */

export interface EafMediaDescriptor {
  /** Filename only (no path), e.g. "X.wav". */
  mediaUrl: string;
  mimeType?: string;
  /** Present for audio extracted from a video source. */
  extractedFrom?: string;
}

/**
 * A parsed EAF. In Phase 0 this is a read-oriented view; the F1 track adds the
 * mutation surface (apply boundary/text edits back onto the preserved DOM).
 */
export interface EafDocument {
  readonly media: EafMediaDescriptor | undefined;
  readonly lastUsedAnnotationId: number;
  /** Positional segments across the Transcription + Free Translation tiers. */
  readonly segments: readonly AnnotationSegment[];
}

const NOT_IMPL = "EafDocument: not implemented in Phase 0 (F1 track owns model/eaf).";

/** Parse an existing `.annotations.eaf` string, preserving foreign nodes. */
export function loadEaf(_xml: string): EafDocument {
  throw new Error(NOT_IMPL);
}

/** Seed a new document from `annotationTemplate.etf`, setting the media filename. */
export function createEafFromTemplate(
  _templateXml: string,
  _mediaFileName: string
): EafDocument {
  throw new Error(NOT_IMPL);
}

/** Serialize back to EAF XML, preserving the original DOM for foreign tiers. */
export function serializeEaf(_doc: EafDocument): string {
  throw new Error(NOT_IMPL);
}
