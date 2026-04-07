#!/usr/bin/env node

import { Command } from "commander";
import { resolve } from "path";
import { writeFileSync } from "fs";
import { dtcgToTailwind, formatTailwindConfig } from "./dtcg-to-tailwind.js";
import { tailwindToDTCG, formatDTCG } from "./tailwind-to-dtcg.js";

const program = new Command();

program
  .name("tailwind-token-bridge")
  .description("Convert between DTCG design tokens and Tailwind CSS config")
  .version("0.1.0");

program
  .command("generate")
  .description("Generate Tailwind config from DTCG tokens")
  .requiredOption("--input <file>", "DTCG tokens JSON file")
  .option("-o, --output <file>", "Output file (prints to stdout if omitted)")
  .action((opts) => {
    const theme = dtcgToTailwind(resolve(opts.input));
    const output = formatTailwindConfig(theme);

    if (opts.output) {
      writeFileSync(resolve(opts.output), output);
      console.log(`Tailwind config written to ${opts.output}`);
    } else {
      console.log(output);
    }
  });

program
  .command("extract")
  .description("Extract DTCG tokens from Tailwind config")
  .requiredOption("--input <file>", "Tailwind config file")
  .option("-o, --output <file>", "Output file (prints to stdout if omitted)")
  .action((opts) => {
    const tokens = tailwindToDTCG(resolve(opts.input));
    const output = formatDTCG(tokens);

    if (opts.output) {
      writeFileSync(resolve(opts.output), output);
      console.log(`DTCG tokens written to ${opts.output}`);
    } else {
      console.log(output);
    }
  });

program.parse();
