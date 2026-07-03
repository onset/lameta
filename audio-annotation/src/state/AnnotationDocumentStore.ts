import { makeAutoObservable } from "mobx";
import type { AnnotationSegment } from "../model/AnnotationSegment";

/**
 * The source of truth for one session's annotations: the positional segments,
 * dirty tracking (version vs savedVersion), debounced autosave, and
 * external-change polling. The Phase-2 integration spine fills in the behavior;
 * this is the observable skeleton other tracks depend on.
 */
export class AnnotationDocumentStore {
  segments: AnnotationSegment[] = [];

  /** Bumped on every in-memory edit. */
  version = 0;
  /** The version last written to disk; dirty when `version !== savedVersion`. */
  savedVersion = 0;

  constructor() {
    makeAutoObservable(this);
  }

  get isDirty(): boolean {
    return this.version !== this.savedVersion;
  }

  // Phase 2 (integration spine) implements: applyEdit + version bump, debounced
  // save through the FileSystemAdapter + EAF serializer, external-change poll,
  // and reload (silent when clean, banner when dirty).
}
