import { makeAutoObservable } from "mobx";
import type { FileSystemAdapter } from "../fs/FileSystemAdapter";
import { EnvelopeCache } from "../audio/EnvelopeCache";
import { AnnotationDocumentStore } from "./AnnotationDocumentStore";

/**
 * Top-level session store: owns the FileSystemAdapter seam, the media
 * Blob/object-URL, the EnvelopeCache, the oral-annotation index (added in F3),
 * and the AnnotationDocumentStore. Assembled by the Phase-2 spine when a session
 * is opened; this skeleton pins the shape and proves MobX wiring in Phase 0.
 */
export class ProjectStore {
  readonly adapter: FileSystemAdapter;
  readonly envelopeCache = new EnvelopeCache();
  readonly document = new AnnotationDocumentStore();

  /** Object URL for the source media element; set on session load. */
  mediaUrl: string | undefined = undefined;

  constructor(adapter: FileSystemAdapter) {
    this.adapter = adapter;
    makeAutoObservable(this, { adapter: false, envelopeCache: false, document: false });
  }

  // Phase 2 implements: openSession(folder) → discover media/.annotations.eaf/
  // _Annotations, build media object URL, compute envelope, load the EAF into
  // `document`, start external-change polling.
}
