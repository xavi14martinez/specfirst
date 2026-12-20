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

function warning(message) {
  warnings.push(message);
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isInsideDirectory(directory, target) {
  const relativePath = path.relative(directory, target);

  return (
    relativePath === "" ||
    (!relativePath.startsWith(`..${path.sep}`) &&
      relativePath !== ".." &&
      !path.isAbsolute(relativePath))
  );
}

function validateUniqueStrings(values, label, description) {
  const usedValues = new Set();

  values.forEach((value, index) => {
    if (!isNonEmptyString(value)) {
      error(
        `${label}: ${description} ${index + 1} must be a non-empty string.`,
      );
      return;
    }

    const normalizedValue = value.trim().toLowerCase();

    if (usedValues.has(normalizedValue)) {
      error(`${label}: duplicate ${description}: "${value.trim()}".`);
      return;
    }

    usedValues.add(normalizedValue);
  });
}

function validateFiles(evaluation, label, realSkillDirectory) {
  if (evaluation.files === undefined) {
    warning(
      `${label}: files is not defined; use an empty array when no files are required.`,
    );
    return;
  }

  if (!Array.isArray(evaluation.files)) {
    error(`${label}: files must be an array.`);
    return;
  }

  validateUniqueStrings(evaluation.files, label, "file reference");

  for (const file of evaluation.files) {
    if (!isNonEmptyString(file)) {
      continue;
    }

    if (path.isAbsolute(file)) {
      error(`${label}: file references must be relative paths: ${file}`);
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

    let realFilePath;

    try {
      realFilePath = fs.realpathSync(absolutePath);
    } catch (cause) {
      error(
        `${label}: could not resolve file path "${file}": ${cause.message}`,
      );
      continue;
    }

    if (!isInsideDirectory(realSkillDirectory, realFilePath)) {
      error(
        `${label}: referenced file resolves outside the Skill directory: ${file}`,
      );
      continue;
    }

    let stats;

    try {
      stats = fs.statSync(realFilePath);
    } catch (cause) {
      error(
        `${label}: could not inspect referenced file "${file}": ${cause.message}`,
      );
      continue;
    }

    if (!stats.isFile()) {
      error(`${label}: referenced path is not a file: ${file}`);
    }
  }
}

function validateEvaluation(evaluation, index, usedIds, realSkillDirectory) {
  const label = `Evaluation ${index + 1}`;

  if (!isObject(evaluation)) {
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

  if (!isNonEmptyString(evaluation.prompt)) {
    error(`${label}: prompt must be a non-empty string.`);
  }

  if (!isNonEmptyString(evaluation.expected_output)) {
    error(`${label}: expected_output must be a non-empty string.`);
  }

  if (
    !Array.isArray(evaluation.expectations) ||
    evaluation.expectations.length === 0
  ) {
    error(`${label}: expectations must be a non-empty array.`);
  } else {
    validateUniqueStrings(evaluation.expectations, label, "expectation");
  }

  if (evaluation.category === undefined) {
    warning(`${label}: category is missing.`);
  } else if (!isNonEmptyString(evaluation.category)) {
    error(`${label}: category must be a non-empty string.`);
  }

  if (evaluation.critical_failures === undefined) {
    warning(
      `${label}: critical_failures is missing; use an empty array when there are no critical failures.`,
    );
  } else if (!Array.isArray(evaluation.critical_failures)) {
    error(`${label}: critical_failures must be an array.`);
  } else {
    validateUniqueStrings(
      evaluation.critical_failures,
      label,
      "critical failure",
    );
  }

  validateFiles(evaluation, label, realSkillDirectory);
}

function printResults(skillName) {
  console.log("\nSpecFirst Evaluation Validator");
  console.log("--------------------------------");

  for (const message of warnings) {
    console.warn(`WARNING: ${message}`);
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

  if (warnings.length > 0) {
    console.log(`Completed with ${warnings.length} warning(s).`);
  }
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

  if (!isObject(document)) {
    error("The document must be a JSON object.");
    printResults("unknown");
    return;
  }

  if (!isNonEmptyString(document.skill_name)) {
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
    validateEvaluation(evaluation, index, usedIds, realSkillDirectory);
  });

  if (document.evals.length < 2) {
    warning("Consider adding more evaluation scenarios.");
  }

  printResults(document.skill_name);
}

validate();
