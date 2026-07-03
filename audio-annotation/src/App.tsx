/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { t } from "./l10n";

// Phase 0 shell: a hello-world that proves the toolchain (Vite + React 18 +
// Emotion css prop + MobX-ready) renders. The real shell (OpenScreen → Segmenter
// | Grid tools) is built in the F4 track.
export function App() {
  return (
    <div
      css={css`
        font-family: system-ui, sans-serif;
        max-width: 40rem;
        margin: 4rem auto;
        padding: 0 1rem;
        line-height: 1.5;
      `}
    >
      <h1
        css={css`
          font-size: 1.5rem;
        `}
      >
        {t("app.title", "lameta Audio Annotation")}
      </h1>
      <p>
        {t(
          "app.scaffold.notice",
          "Phase 0 scaffold. Manual Segmenter, Auto Segmenter, and the Transcription grid are built in later phases."
        )}
      </p>
    </div>
  );
}
