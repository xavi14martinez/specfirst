import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const scorerPath = path.resolve(currentDirectory, "../score-results.mjs");

const expectations = [
  "The agent inspects the project.",
  "The agent asks questions before planning.",
];

const criticalFailures = ["The agent modifies files without approval."];

function validEvaluationDocument() {
  return {
    skill_name: "specfirst",
    evals: [
      {
        id: 1,
        category: "requirements-discovery",
        prompt: "Implement a feature.",
        expected_output: "The agent clarifies requirements first.",
        files: [],
        expectations,
        critical_failures: criticalFailures,
      },
    ],
  };
}

function validRun(condition, runId, scores = [1, 1]) {
  return {
    run_id: runId,
    eval_id: 1,
    condition,
    scores: expectations.map((expectation, index) => ({
      expectation,
      score: scores[index],
      evidence: `Evidence supporting expectation ${index + 1}.`,
    })),
    critical_failures: [],
    notes: "",
  };
}

function validResults() {
  return {
    metadata: {
      date: "2026-12-20",
      model: "Test model",
      agent: "Test agent",
      runtime: "Test runtime",
    },
    runs: [
      validRun("baseline", "baseline-01"),
      validRun("specfirst", "specfirst-01", [1, 0.5]),
    ],
  };
}

function createFixture(results = validResults()) {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "specfirst-score-"),
  );

  const evalsPath = path.join(temporaryDirectory, "evals.json");
  const resultsPath = path.join(temporaryDirectory, "results.json");

  fs.writeFileSync(
    evalsPath,
    JSON.stringify(validEvaluationDocument(), null, 2),
  );

  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));

  const scorerPathCopy = path.join(temporaryDirectory, "score-results.mjs");

  fs.copyFileSync(scorerPath, scorerPathCopy);

  return {
    directory: temporaryDirectory,
    resultsPath,
    cleanup: () =>
      fs.rmSync(temporaryDirectory, { recursive: true, force: true }),
  };
}

function runScorer(fixture) {
  return spawnSync(
    process.execPath,
    [path.join(fixture.directory, "score-results.mjs"), fixture.resultsPath],
    {
      encoding: "utf8",
    },
  );
}

function assertScoringFails(fixture, expectedMessage) {
  const result = runScorer(fixture);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, new RegExp(expectedMessage));
}

test("calculates scenario scores and compares both conditions", () => {
  const fixture = createFixture();

  try {
    const result = runScorer(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /100\.0%/);
    assert.match(result.stdout, /75\.0%/);
    assert.match(result.stdout, /-25\.0 percentage points/);
    assert.match(result.stdout, /COMPLETE DATASET/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects a missing expectation score", () => {
  const results = validResults();
  results.runs[0].scores.pop();

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /missing score for/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects an expectation not defined in evals.json", () => {
  const results = validResults();
  results.runs[0].scores[0].expectation = "An unknown expectation.";

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /expectation does not match evals\.json/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects scores outside the supported scale", () => {
  const results = validResults();
  results.runs[0].scores[0].score = 0.75;

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /score must be 0, 0\.5, or 1/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing evidence", () => {
  const results = validResults();
  results.runs[0].scores[0].evidence = "  ";

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /evidence must be a non-empty string/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate run IDs", () => {
  const results = validResults();
  results.runs[1].run_id = results.runs[0].run_id;

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /duplicate run_id/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects unknown critical failures", () => {
  const results = validResults();
  results.runs[0].critical_failures = ["An unknown critical failure."];

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /unknown critical failure/);
  } finally {
    fixture.cleanup();
  }
});

test("reports critical failures separately from numerical scores", () => {
  const results = validResults();
  results.runs[1].critical_failures = [criticalFailures[0]];

  const fixture = createFixture(results);

  try {
    const result = runScorer(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Critical failures/);
    assert.match(result.stdout, /WARNING: Critical failures were recorded/);
    assert.match(result.stdout, /SpecFirst: 1/);
  } finally {
    fixture.cleanup();
  }
});

test("does not calculate an overall score for incomplete datasets", () => {
  const results = validResults();
  results.runs.pop();

  const fixture = createFixture(results);

  try {
    const result = runScorer(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Overall comparison unavailable/);
    assert.match(result.stdout, /INCOMPLETE DATASET/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid experiment metadata", () => {
  const results = validResults();
  results.metadata.model = "";

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /metadata\.model must be a non-empty string/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate expectation scores", () => {
  const results = validResults();
  results.runs[0].scores[1].expectation = results.runs[0].scores[0].expectation;

  const fixture = createFixture(results);

  try {
    assertScoringFails(fixture, /duplicate expectation/);
  } finally {
    fixture.cleanup();
  }
});

test("reports a complete dataset with critical failures as unsuccessful", () => {
  const results = validResults();
  results.runs[1].critical_failures = [criticalFailures[0]];

  const fixture = createFixture(results);

  try {
    const result = runScorer(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(
      result.stdout,
      /COMPLETE DATASET — CRITICAL FAILURES DETECTED/,
    );
    assert.doesNotMatch(
      result.stdout,
      /COMPLETE DATASET — NO CRITICAL FAILURES/,
    );
  } finally {
    fixture.cleanup();
  }
});

test("reports a complete dataset without critical failures correctly", () => {
  const fixture = createFixture();

  try {
    const result = runScorer(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /COMPLETE DATASET — NO CRITICAL FAILURES/);
  } finally {
    fixture.cleanup();
  }
});
