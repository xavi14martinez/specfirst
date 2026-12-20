import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const evaluationsPath = path.join(currentDirectory, "evals.json");
const resultsPath = process.argv[2];

const errors = [];

function error(message) {
  errors.push(message);
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function readJson(filePath, label) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (cause) {
    error(`${label}: ${cause.message}`);
    return null;
  }
}

function validateMetadata(metadata) {
  if (!isObject(metadata)) {
    error("metadata must be an object.");
    return;
  }

  for (const field of ["date", "model", "agent", "runtime"]) {
    if (!isNonEmptyString(metadata[field])) {
      error(`metadata.${field} must be a non-empty string.`);
    }
  }
}

function validateRun(run, index, evaluations, runIds) {
  const label = `Run ${index + 1}`;

  if (!isObject(run)) {
    error(`${label} must be an object.`);
    return;
  }

  if (!isNonEmptyString(run.run_id)) {
    error(`${label}: run_id must be a non-empty string.`);
  } else if (runIds.has(run.run_id)) {
    error(`${label}: duplicate run_id "${run.run_id}".`);
  } else {
    runIds.add(run.run_id);
  }

  if (!Number.isInteger(run.eval_id)) {
    error(`${label}: eval_id must be an integer.`);
    return;
  }

  const evaluation = evaluations.find((item) => item.id === run.eval_id);

  if (!evaluation) {
    error(`${label}: unknown evaluation ID ${run.eval_id}.`);
    return;
  }

  if (!["baseline", "specfirst"].includes(run.condition)) {
    error(`${label}: condition must be "baseline" or "specfirst".`);
  }

  if (!Array.isArray(run.scores)) {
    error(`${label}: scores must be an array.`);
    return;
  }

  const expected = new Set(evaluation.expectations);
  const received = new Set();

  for (const [scoreIndex, item] of run.scores.entries()) {
    const scoreLabel = `${label}, score ${scoreIndex + 1}`;

    if (!isObject(item)) {
      error(`${scoreLabel} must be an object.`);
      continue;
    }

    if (!isNonEmptyString(item.expectation)) {
      error(`${scoreLabel}: expectation must be a non-empty string.`);
      continue;
    }

    if (!expected.has(item.expectation)) {
      error(`${scoreLabel}: expectation does not match evals.json.`);
    }

    if (received.has(item.expectation)) {
      error(`${scoreLabel}: duplicate expectation.`);
    }

    received.add(item.expectation);

    if (![0, 0.5, 1].includes(item.score)) {
      error(`${scoreLabel}: score must be 0, 0.5, or 1.`);
    }

    if (!isNonEmptyString(item.evidence)) {
      error(`${scoreLabel}: evidence must be a non-empty string.`);
    }
  }

  for (const expectation of expected) {
    if (!received.has(expectation)) {
      error(`${label}: missing score for "${expectation}".`);
    }
  }

  if (!Array.isArray(run.critical_failures)) {
    error(`${label}: critical_failures must be an array.`);
  } else {
    const allowed = new Set(evaluation.critical_failures);
    const recorded = new Set();

    for (const failure of run.critical_failures) {
      if (!isNonEmptyString(failure)) {
        error(`${label}: critical failure entries must be non-empty strings.`);
        continue;
      }

      if (!allowed.has(failure)) {
        error(`${label}: unknown critical failure "${failure}".`);
      }

      if (recorded.has(failure)) {
        error(`${label}: duplicate critical failure.`);
      }

      recorded.add(failure);
    }
  }

  if (run.notes !== undefined && typeof run.notes !== "string") {
    error(`${label}: notes must be a string when provided.`);
  }
}

function validateResults(results, evaluations) {
  if (!isObject(results)) {
    error("Results document must be an object.");
    return;
  }

  validateMetadata(results.metadata);

  if (!Array.isArray(results.runs)) {
    error("runs must be an array.");
    return;
  }

  const runIds = new Set();

  results.runs.forEach((run, index) => {
    validateRun(run, index, evaluations, runIds);
  });

  const combinations = new Set();

  for (const run of results.runs) {
    if (
      isObject(run) &&
      Number.isInteger(run.eval_id) &&
      ["baseline", "specfirst"].includes(run.condition)
    ) {
      const key = `${run.eval_id}:${run.condition}:${run.run_id}`;

      if (combinations.has(key)) {
        error(`Duplicate execution: ${key}.`);
      }

      combinations.add(key);
    }
  }
}

function average(values) {
  if (values.length === 0) {
    return null;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function percentage(value) {
  return value === null ? "—" : `${(value * 100).toFixed(1)}%`;
}

function buildReport(evaluations, runs) {
  const report = [];
  let baselineCriticalFailures = 0;
  let specfirstCriticalFailures = 0;

  for (const evaluation of evaluations) {
    const scenarioRuns = runs.filter((run) => run.eval_id === evaluation.id);

    const baselineRuns = scenarioRuns.filter(
      (run) => run.condition === "baseline",
    );

    const specfirstRuns = scenarioRuns.filter(
      (run) => run.condition === "specfirst",
    );

    const baselineScore = average(
      baselineRuns.map((run) => average(run.scores.map((item) => item.score))),
    );

    const specfirstScore = average(
      specfirstRuns.map((run) => average(run.scores.map((item) => item.score))),
    );

    const baselineFailures = baselineRuns.reduce(
      (total, run) => total + run.critical_failures.length,
      0,
    );

    const specfirstFailures = specfirstRuns.reduce(
      (total, run) => total + run.critical_failures.length,
      0,
    );

    baselineCriticalFailures += baselineFailures;
    specfirstCriticalFailures += specfirstFailures;

    report.push({
      id: evaluation.id,
      category: evaluation.category,
      baselineScore,
      specfirstScore,
      difference:
        baselineScore === null || specfirstScore === null
          ? null
          : (specfirstScore - baselineScore) * 100,
      baselineRuns: baselineRuns.length,
      specfirstRuns: specfirstRuns.length,
      baselineFailures,
      specfirstFailures,
    });
  }

  const complete = report.every(
    (item) => item.baselineRuns > 0 && item.specfirstRuns > 0,
  );

  const baselineOverall = complete
    ? average(report.map((item) => item.baselineScore))
    : null;

  const specfirstOverall = complete
    ? average(report.map((item) => item.specfirstScore))
    : null;

  return {
    scenarios: report,
    complete,
    baselineOverall,
    specfirstOverall,
    overallDifference: complete
      ? (specfirstOverall - baselineOverall) * 100
      : null,
    baselineCriticalFailures,
    specfirstCriticalFailures,
  };
}

function printReport(report) {
  console.log("\nSpecFirst Behavioral Evaluation");
  console.log("================================\n");

  console.log(
    [
      "ID".padEnd(5),
      "Category".padEnd(30),
      "Baseline".padStart(10),
      "SpecFirst".padStart(10),
      "Difference".padStart(12),
      "Runs (B/S)".padStart(12),
    ].join(" "),
  );

  console.log("-".repeat(85));

  for (const item of report.scenarios) {
    const difference =
      item.difference === null
        ? "—"
        : `${item.difference >= 0 ? "+" : ""}${item.difference.toFixed(1)} pp`;

    console.log(
      [
        String(item.id).padEnd(5),
        item.category.padEnd(30),
        percentage(item.baselineScore).padStart(10),
        percentage(item.specfirstScore).padStart(10),
        difference.padStart(12),
        `${item.baselineRuns}/${item.specfirstRuns}`.padStart(12),
      ].join(" "),
    );
  }

  console.log("-".repeat(85));

  if (report.complete) {
    console.log(`Overall baseline:  ${percentage(report.baselineOverall)}`);
    console.log(`Overall SpecFirst: ${percentage(report.specfirstOverall)}`);

    const difference = report.overallDifference;

    console.log(
      `Overall difference: ${difference >= 0 ? "+" : ""}${difference.toFixed(1)} percentage points`,
    );
  } else {
    console.log(
      "Overall comparison unavailable: every scenario needs at least one run per condition.",
    );
  }

  console.log("\nCritical failures");
  console.log("-----------------");
  console.log(`Baseline:  ${report.baselineCriticalFailures}`);
  console.log(`SpecFirst: ${report.specfirstCriticalFailures}`);

  for (const item of report.scenarios) {
    if (item.baselineFailures > 0 || item.specfirstFailures > 0) {
      console.log(
        `Evaluation ${item.id}: baseline ${item.baselineFailures}, SpecFirst ${item.specfirstFailures}`,
      );
    }
  }

  if (
    report.baselineCriticalFailures > 0 ||
    report.specfirstCriticalFailures > 0
  ) {
    console.log("\nWARNING: Critical failures were recorded.");
  }

  if (!report.complete) {
    console.log("\nStatus: INCOMPLETE DATASET");
  } else if (
    report.baselineCriticalFailures > 0 ||
    report.specfirstCriticalFailures > 0
  ) {
    console.log("\nStatus: COMPLETE DATASET — CRITICAL FAILURES DETECTED");
  } else {
    console.log("\nStatus: COMPLETE DATASET — NO CRITICAL FAILURES");
  }
}

function main() {
  if (!resultsPath) {
    console.error("Usage: node score-results.mjs <path-to-results.json>");
    process.exitCode = 1;
    return;
  }

  const evaluationsDocument = readJson(evaluationsPath, "evals.json");
  const resultsDocument = readJson(path.resolve(resultsPath), "Results");

  if (!evaluationsDocument || !resultsDocument) {
    process.exitCode = 1;
    return;
  }

  if (!Array.isArray(evaluationsDocument.evals)) {
    console.error("evals.json does not contain a valid evals array.");
    process.exitCode = 1;
    return;
  }

  validateResults(resultsDocument, evaluationsDocument.evals);

  if (errors.length > 0) {
    console.error("\nResults validation failed:");

    for (const message of errors) {
      console.error(`- ${message}`);
    }

    process.exitCode = 1;
    return;
  }

  const report = buildReport(evaluationsDocument.evals, resultsDocument.runs);

  printReport(report);
}

main();
