import { base } from "@spudly/eslint-config";

// This site is plain HTML today, so only the shared base set is
// composed: it covers any JavaScript the repo carries now (tooling
// scripts, this config) and any added later, with no app framework
// or TypeScript surface to scope extra sets to. The tools scope adds
// the Node globals the command-line tooling scripts run with, and
// lets them report to the console.
export default [
  { ignores: ["**/node_modules/**"] },
  ...base,
  {
    files: ["tools/**/*.mjs"],
    languageOptions: { globals: { console: "readonly" } },
    rules: { "no-console": "off" },
  },
];
