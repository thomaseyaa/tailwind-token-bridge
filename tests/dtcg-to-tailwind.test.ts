import { describe, it, expect } from "vitest";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildThemeFromFile } from "../src/index.js";

function withTempTokenFile(tokens: unknown, fn: (path: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "ttb-"));
  const path = join(dir, "tokens.json");
  writeFileSync(path, JSON.stringify(tokens));
  try {
    fn(path);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("buildThemeFromFile", () => {
  it("projects DTCG colors onto Tailwind colors", () => {
    withTempTokenFile(
      {
        color: {
          primary: { $value: "#3B82F6", $type: "color" },
          accent: { $value: "#F59E0B", $type: "color" },
        },
      },
      (path) => {
        const theme = buildThemeFromFile(path);
        expect(theme.colors).toEqual({
          primary: "#3B82F6",
          accent: "#F59E0B",
        });
      },
    );
  });

  it("projects DTCG spacing onto Tailwind spacing", () => {
    withTempTokenFile(
      {
        spacing: {
          sm: { $value: "8px", $type: "dimension" },
          md: { $value: "16px", $type: "dimension" },
        },
      },
      (path) => {
        const theme = buildThemeFromFile(path);
        expect(theme.spacing).toEqual({ sm: "8px", md: "16px" });
      },
    );
  });

  it("preserves nested color groups (shades)", () => {
    withTempTokenFile(
      {
        color: {
          neutral: {
            "50": { $value: "#FAFAFA", $type: "color" },
            "500": { $value: "#737373", $type: "color" },
            "900": { $value: "#171717", $type: "color" },
          },
        },
      },
      (path) => {
        const theme = buildThemeFromFile(path);
        expect(theme.colors).toEqual({
          neutral: {
            "50": "#FAFAFA",
            "500": "#737373",
            "900": "#171717",
          },
        });
      },
    );
  });

  it("projects borderRadius tokens", () => {
    withTempTokenFile(
      {
        borderRadius: {
          sm: { $value: "4px", $type: "dimension" },
          lg: { $value: "16px", $type: "dimension" },
        },
      },
      (path) => {
        const theme = buildThemeFromFile(path);
        expect(theme.borderRadius).toEqual({ sm: "4px", lg: "16px" });
      },
    );
  });

  it("projects composite typography tokens onto fontFamily and fontSize", () => {
    withTempTokenFile(
      {
        typography: {
          heading: {
            $type: "typography",
            $value: { fontFamily: "Inter", fontSize: "24px" },
          },
          body: {
            $type: "typography",
            $value: { fontFamily: "System UI", fontSize: "16px" },
          },
        },
      },
      (path) => {
        const theme = buildThemeFromFile(path);
        expect(theme.fontFamily).toEqual({
          heading: ["Inter"],
          body: ["System UI"],
        });
        expect(theme.fontSize).toEqual({
          heading: "24px",
          body: "16px",
        });
      },
    );
  });

  it("returns an empty theme for an empty token file", () => {
    withTempTokenFile({}, (path) => {
      const theme = buildThemeFromFile(path);
      expect(theme).toEqual({});
    });
  });
});
