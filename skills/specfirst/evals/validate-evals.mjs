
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

function isInsideDirectory(directory, target) {
  const relativePath = path.relative(directory, target);

  return (
    relativePath === "" ||
    (relativePath !== ".." &&
      !relativePath.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relativePath))
  );
}

function printResults(skillName) {
  console.log("\nSpecFirst Evaluation Validator");
  console.log("--------------------------------");

  for (const warning of warnings) {
    console.warn(`WARNING: ${warning}`);
  }

  if (errors.length > 0) {
    for (const message of errors) {
      console.error(`ERROR: ${message}`);
    }

    console.error(`\nValidation failed with ${errors.length} error(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Skill: ${skillName}`);
  console.log("Validation passed.");
}

function validate() {
  if (!fs.existsSync(evalsPath)) {
    error("evals.json not found.");
    printResults("unknown");
    return;
  }

  let document;

  try {
    document = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
  } catch (cause) {
    error(`Invalid JSON: ${cause.message}`);
    printResults("unknown");
    return;
  }

  if (
    document === null ||
    typeof document !== "object" ||
    Array.isArray(document)
  ) {
    error("The document must be a JSON object.");
    printResults("unknown");
    return;
  }

  if (typeof document.skill_name !== "string" || !document.skill_name.trim()) {
    error("skill_name must be a non-empty string.");
  }

  if (!Array.isArray(document.evals) || document.evals.length === 0) {
    error("evals must be a non-empty array.");
  }

  if (errors.length > 0) {
    printResults(document.skill_name || "unknown");
    return;
  }

  const usedIds = new Set();
  const realSkillDirectory = fs.realpathSync(skillDirectory);

  document.evals.forEach((evaluation, index) => {
    const label = `Evaluation ${index + 1}`;

    if (
      evaluation === null ||
      typeof evaluation !== "object" ||
      Array.isArray(evaluation)
    ) {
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

      if (!isInsideDirectory(skillDirectory, absolutePath)) {
        error(`${label}: file path escapes the Skill directory: ${file}`);
        continue;
      }

      if (!fs.existsSync(absolutePath)) {
        error(`${label}: referenced file does not exist: ${file}`);
        continue;
      }

      const realFilePath = fs.realpathSync(absolutePath);

      if (!isInsideDirectory(realSkillDirectory, realFilePath)) {
        error(`${label}: referenced file resolves outside the Skill directory: ${file}`);
        continue;
      }

      if (!fs.statSync(realFilePath).isFile()) {
        error(`${label}: referenced path is not a file: ${file}`);
      }
    }
  });

  if (document.evals.length < 2) {
    warnings.push("Consider adding more evaluation scenarios.");
  }

  printResults(document.skill_name);
}

validate();
