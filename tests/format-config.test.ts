import { describe, it, expect } from "vitest";
import { formatTailwindConfig } from "../src/format-config.js";

describe("formatTailwindConfig", () => {
  it("wraps the theme inside a default export", () => {
    const out = formatTailwindConfig({});
    expect(out).toContain("export default {");
    expect(out).toContain("theme: {");
    expect(out.trimEnd().endsWith("};")).toBe(true);
  });

  it("renders the @type JSDoc comment", () => {
    const out = formatTailwindConfig({});
    expect(out.startsWith("/** @type {import('tailwindcss').Config} */")).toBe(true);
  });

  it("emits colors as a JSON-like literal under theme", () => {
    const out = formatTailwindConfig({ colors: { primary: "#3B82F6" } });
    expect(out).toContain("colors: {");
    expect(out).toContain("\"primary\": \"#3B82F6\"");
  });

  it("omits sections that are not in the theme", () => {
    const out = formatTailwindConfig({ colors: { primary: "#000" } });
    expect(out).not.toContain("spacing");
    expect(out).not.toContain("borderRadius");
    expect(out).not.toContain("fontFamily");
  });
});
