
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const skillDirectory = path.resolve(currentDirectory, "..");
const evalsPath = path.join(currentDirectory, "evals.json");

const errors = [];
const warnings = [];

function error(message) {
  errors.push(message);
}

function validate() {
  if (!fs.existsSync(evalsPath)) {
    console.error("ERROR: evals.json not found.");
    process.exitCode = 1;
    return;
  }

  let document;

  try {
    document = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
  } catch (cause) {
    console.error(`ERROR: Invalid JSON: ${cause.message}`);
    process.exitCode = 1;
    return;
  }

  if (!document || typeof document !== "object" || Array.isArray(document)) {
    error("The document must be a JSON object.");
  }

  if (typeof document.skill_name !== "string" || !document.skill_name.trim()) {
    error("skill_name must be a non-empty string.");
  }

  if (!Array.isArray(document.evals) || document.evals.length === 0) {
    error("evals must be a non-empty array.");
  }

  if (errors.length > 0) {
    printResults();
    return;
  }

  const usedIds = new Set();

  document.evals.forEach((evaluation, index) => {
    const label = `Evaluation ${index + 1}`;

    if (!evaluation || typeof evaluation !== "object" || Array.isArray(evaluation)) {
      error(`${label}: must be an object.`);
      return;
    }

    if (!Number.isInteger(evaluation.id) || evaluation.id < 1) {
      error(`${label}: id must be a positive integer.`);
    } else if (usedIds.has(evaluation.id)) {
      error(`${label}: duplicate id ${evaluation.id}.`);
    } else {
      usedIds.add(evaluation.id);
    }

    if (typeof evaluation.prompt !== "string" || !evaluation.prompt.trim()) {
      error(`${label}: prompt must be a non-empty string.`);
    }

    if (
      typeof evaluation.expected_output !== "string" ||
      !evaluation.expected_output.trim()
    ) {
      error(`${label}: expected_output must be a non-empty string.`);
    }

    if (
      !Array.isArray(evaluation.expectations) ||
      evaluation.expectations.length === 0
    ) {
      error(`${label}: expectations must be a non-empty array.`);
    } else {
      evaluation.expectations.forEach((expectation, expectationIndex) => {
        if (typeof expectation !== "string" || !expectation.trim()) {
          error(
            `${label}: expectation ${expectationIndex + 1} must be a non-empty string.`
          );
        }
      });
    }

    if (evaluation.files !== undefined && !Array.isArray(evaluation.files)) {
      error(`${label}: files must be an array when provided.`);
      return;
    }

    for (const file of evaluation.files ?? []) {
      if (typeof file !== "string" || !file.trim()) {
        error(`${label}: files must contain non-empty paths.`);
        continue;
      }

      const absolutePath = path.resolve(skillDirectory, file);
      const relativePath = path.relative(skillDirectory, absolutePath);

      if (
        relativePath === ".." ||
        relativePath.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativePath)
      ) {
        error(`${label}: file path escapes the Skill directory: ${file}`);
        continue;
      }

      if (!fs.existsSync(absolutePath)) {
        error(`${label}: referenced file does not exist: ${file}`);
        continue;
      }

      if (!fs.statSync(absolutePath).isFile()) {
        error(`${label}: referenced path is not a file: ${file}`);
      }
    }
  });

  if (document.evals.length < 2) {
    warnings.push("Consider adding more evaluation scenarios.");
  }

  printResults();
}

function printResults() {
  console.log("\nSpecFirst Evaluation Validator");
  console.log("--------------------------------");

  if (warnings.length > 0) {
    for (const warning of warnings) {
      console.warn(`WARNING: ${warning}`);
    }
  }

  if (errors.length > 0) {
    for (const message of errors) {
      console.error(`ERROR: ${message}`);
    }

    console.error(`\nValidation failed with ${errors.length} error(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Skill: ${documentName()}`);
  console.log("Validation passed.");
}

function documentName() {
  try {
    const document = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
    return document.skill_name;
  } catch {
    return "unknown";
  }
}

validate();
