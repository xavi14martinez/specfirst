
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const validatorPath = path.resolve(
  currentDirectory,
  "../validate-evals.mjs"
);

function createFixture(evaluationDocument) {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "specfirst-evals-")
  );

  const skillDirectory = path.join(temporaryDirectory, "skill");
  const evalsDirectory = path.join(skillDirectory, "evals");

  fs.mkdirSync(evalsDirectory, { recursive: true });

  fs.writeFileSync(
    path.join(evalsDirectory, "evals.json"),
    JSON.stringify(evaluationDocument, null, 2)
  );

  return {
    validator: path.join(evalsDirectory, "validate-evals.mjs"),
    cleanup: () =>
      fs.rmSync(temporaryDirectory, { recursive: true, force: true }),
  };
}

function runValidator(fixture) {
  return spawnSync(process.execPath, [fixture.validator], {
    encoding: "utf8",
  });
}

function validDocument() {
  return {
    skill_name: "specfirst",
    evals: [
      {
        id: 1,
        prompt: "Implement a feature.",
        expected_output: "The agent clarifies requirements first.",
        files: [],
        expectations: [
          "The agent asks questions before planning.",
        ],
      },
    ],
  };
}

function copyValidator(fixture) {
  fs.copyFileSync(validatorPath, fixture.validator);
}

test("accepts a valid evaluation document", () => {
  const fixture = createFixture(validDocument());

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Validation passed/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid JSON", () => {
  const fixture = createFixture(validDocument());

  try {
    copyValidator(fixture);
    fs.writeFileSync(
      path.join(path.dirname(fixture.validator), "evals.json"),
      "{ invalid json"
    );

    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Invalid JSON/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects null as the root document", () => {
  const fixture = createFixture(null);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /document must be a JSON object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects an array as the root document", () => {
  const fixture = createFixture([]);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /document must be a JSON object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate evaluation IDs", () => {
  const document = validDocument();
  document.evals.push({
    ...document.evals[0],
    prompt: "Another scenario.",
  });

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /duplicate id/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing referenced files", () => {
  const document = validDocument();
  document.evals[0].files = ["evals/files/nonexistent.md"];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /file does not exist/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects paths escaping the Skill directory", () => {
  const document = validDocument();
  document.evals[0].files = ["../../outside.txt"];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /escapes the Skill directory/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects evaluations without expectations", () => {
  const document = validDocument();
  delete document.evals[0].expectations;

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /expectations must be a non-empty array/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects symbolic links pointing outside the Skill directory", () => {
  const document = validDocument();
  document.evals[0].files = ["evals/files/external.txt"];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);

    const skillDirectory = path.resolve(
      path.dirname(fixture.validator),
      ".."
    );

    const externalFile = path.join(
      path.dirname(skillDirectory),
      "external.txt"
    );

    const linkedFile = path.join(
      skillDirectory,
      "evals",
      "files",
      "external.txt"
    );

    fs.mkdirSync(path.dirname(linkedFile), { recursive: true });
    fs.writeFileSync(externalFile, "External content");
    fs.symlinkSync(externalFile, linkedFile);

    const result = runValidator(fixture);

    assert.notEqual(result.status, 0);
    assert.match(
      result.stderr,
      /resolves outside the Skill directory/
    );
  } finally {
    fixture.cleanup();
  }
});
