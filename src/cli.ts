#!/usr/bin/env node

import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Command } from "commander";
import { buildThemeFromFile } from "./index.js";
import { formatTailwindConfig } from "./format-config.js";

const program = new Command();

program
  .name("tailwind-token-bridge")
  .description("Generate a Tailwind config from DTCG design tokens")
  .version("0.0.1");

program
  .command("generate", { isDefault: true })
  .description("Generate Tailwind config from DTCG tokens")
  .requiredOption("-i, --input <file>", "DTCG tokens JSON file")
  .option("-o, --output <file>", "Output file (prints to stdout if omitted)")
  .action((opts: { input: string; output?: string }) => {
    const inputPath = resolve(opts.input);
    if (!existsSync(inputPath)) {
      process.stderr.write(`error: input file not found: ${opts.input}\n`);
      process.exit(1);
    }

    const theme = buildThemeFromFile(inputPath);
    const output = formatTailwindConfig(theme);

    if (opts.output) {
      writeFileSync(resolve(opts.output), output);
      process.stderr.write(`Tailwind config written to ${opts.output}\n`);
    } else {
      process.stdout.write(output);
    }
  });

program.parse();
