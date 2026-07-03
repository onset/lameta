// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { App } from "./App";

// happy-dom spec: proves the React 18 + Emotion css-prop + @testing-library
// component-testing path works (this is how the segmenter/grid specs will run).
describe("App shell", () => {
  it("renders the title", () => {
    render(<App />);
    expect(screen.getByText("lameta Audio Annotation")).toBeTruthy();
  });
});
