import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const checks = [
  {
    name: "Cursor plugin validation",
    script: "validate-plugin.mjs",
  },
  {
    name: "Cursor plugin validator tests",
    script: path.join("test", "validate-plugin.test.mjs"),
    args: ["--test"],
  },
  {
    name: "Evaluation document validation",
    script: "validate-evals.mjs",
  },
  {
    name: "Evaluation validator tests",
    script: path.join("test", "validate-evals.test.mjs"),
    args: ["--test"],
  },
  {
    name: "Documentation validation",
    script: "validate-docs.mjs",
  },
  {
    name: "Documentation validator tests",
    script: path.join("test", "validate-docs.test.mjs"),
    args: ["--test"],
  },
  {
    name: "Behavioral results scorer tests",
    script: path.join("test", "score-results.test.mjs"),
    args: ["--test"],
  },
];

for (const check of checks) {
  console.log(`\nRunning: ${check.name}`);
  console.log("--------------------------------");

  const result = spawnSync(
    process.execPath,
    [...(check.args ?? []), path.join(currentDirectory, check.script)],
    {
      stdio: "inherit",
    },
  );

  if (result.error) {
    console.error(`Could not execute ${check.name}:`, result.error.message);
    process.exitCode = 1;
    break;
  }

  if (result.status !== 0) {
    console.error(`\nFailed: ${check.name}`);
    process.exitCode = result.status ?? 1;
    break;
  }

  console.log(`Passed: ${check.name}`);
}

if (!process.exitCode) {
  console.log("\nAll SpecFirst checks passed.");
}
