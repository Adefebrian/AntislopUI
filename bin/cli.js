#!/usr/bin/env node
"use strict";

/**
 * AntiSlopUI CLI
 * by brian (Ade Febrian) - https://github.com/Adefebrian
 *
 * npx antislopui install [dir]   copy the bundled plugin into [dir] (default: ./antislopui)
 * npx antislopui path            print the path to the bundled plugin
 * npx antislopui help            show help
 */

const fs = require("fs");
const path = require("path");

const PKG_ROOT = path.resolve(__dirname, "..");
const PLUGIN_SRC = path.join(PKG_ROOT, "plugins", "antislopui");

function help() {
  process.stdout.write(
    [
      "",
      "AntiSlopUI  by brian (Ade Febrian)",
      "Build interactive, immersive, awwwards-grade animated React/Next.js sites.",
      "",
      "Usage:",
      "  npx antislopui install [dir]   Copy the bundled plugin into [dir] (default: ./antislopui)",
      "  npx antislopui path            Print the path to the bundled plugin",
      "  npx antislopui help            Show this help",
      "",
      "Install in Claude Code (recommended):",
      "  claude plugin marketplace add Adefebrian/AntislopUI",
      "  claude plugin install antislopui@antislopui",
      "",
      "Or from inside Claude Code / Cowork:",
      "  /plugin marketplace add Adefebrian/AntislopUI",
      "  /plugin install antislopui@antislopui",
      "",
    ].join("\n") + "\n"
  );
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

const cmd = process.argv[2];

if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
  help();
  process.exit(0);
}

if (cmd === "path") {
  process.stdout.write(PLUGIN_SRC + "\n");
  process.exit(0);
}

if (cmd === "install") {
  if (!fs.existsSync(PLUGIN_SRC)) {
    process.stderr.write("Bundled plugin not found at: " + PLUGIN_SRC + "\n");
    process.exit(1);
  }
  const dest = path.resolve(process.cwd(), process.argv[3] || "antislopui");
  copyDir(PLUGIN_SRC, dest);
  process.stdout.write("AntiSlopUI plugin copied to: " + dest + "\n");
  process.stdout.write("Next, in Claude Code:\n");
  process.stdout.write("  claude plugin marketplace add Adefebrian/AntislopUI\n");
  process.stdout.write("  claude plugin install antislopui@antislopui\n");
  process.exit(0);
}

process.stderr.write("Unknown command: " + cmd + "\n");
help();
process.exit(1);
