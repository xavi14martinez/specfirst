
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
    skillDirectory,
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
        category: "requirements",
        prompt: "Implement a feature.",
        expected_output: "The agent clarifies requirements first.",
        files: [],
        expectations: [
          "The agent asks questions before planning.",
        ],
        critical_failures: [
          "The agent modifies files before requirements are approved.",
        ],
      },
    ],
  };
}

function copyValidator(fixture) {
  fs.copyFileSync(validatorPath, fixture.validator);
}

function assertValidationFails(fixture, expectedMessage) {
  const result = runValidator(fixture);

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, new RegExp(expectedMessage));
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

    assertValidationFails(fixture, /Invalid JSON/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects null as the root document", () => {
  const fixture = createFixture(null);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /document must be a JSON object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects an array as the root document", () => {
  const fixture = createFixture([]);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /document must be a JSON object/);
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
    assertValidationFails(fixture, /duplicate id/);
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
    assertValidationFails(fixture, /referenced file does not exist/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects absolute file references", () => {
  const document = validDocument();
  document.evals[0].files = [path.resolve(os.tmpdir(), "external.txt")];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /must be relative paths/);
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
    assertValidationFails(fixture, /escapes the Skill directory/);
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
    assertValidationFails(fixture, /expectations must be a non-empty array/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate expectations", () => {
  const document = validDocument();
  document.evals[0].expectations.push(
    "  THE AGENT ASKS QUESTIONS BEFORE PLANNING.  "
  );

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /duplicate expectation/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects an empty category", () => {
  const document = validDocument();
  document.evals[0].category = "  ";

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /category must be a non-empty string/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects critical_failures when it is not an array", () => {
  const document = validDocument();
  document.evals[0].critical_failures = "Do not modify files.";

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /critical_failures must be an array/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects empty critical failure descriptions", () => {
  const document = validDocument();
  document.evals[0].critical_failures = [""];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /critical failure 1 must be a non-empty string/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate file references", () => {
  const document = validDocument();
  document.evals[0].files = [
    "evals/files/sample.md",
    "evals/files/SAMPLE.md",
  ];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    assertValidationFails(fixture, /duplicate file reference/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects directories referenced as files", () => {
  const document = validDocument();
  document.evals[0].files = ["evals/files"];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    fs.mkdirSync(path.join(fixture.skillDirectory, "evals", "files"));

    assertValidationFails(fixture, /referenced path is not a file/);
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

    const externalFile = path.join(
      path.dirname(fixture.skillDirectory),
      "external.txt"
    );

    const linkedFile = path.join(
      fixture.skillDirectory,
      "evals",
      "files",
      "external.txt"
    );

    fs.mkdirSync(path.dirname(linkedFile), { recursive: true });
    fs.writeFileSync(externalFile, "External content");
    fs.symlinkSync(externalFile, linkedFile);

    assertValidationFails(
      fixture,
      /referenced file resolves outside the Skill directory/
    );
  } finally {
    fixture.cleanup();
  }
});

test("accepts an empty critical_failures array", () => {
  const document = validDocument();
  document.evals[0].critical_failures = [];

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Validation passed/);
  } finally {
    fixture.cleanup();
  }
});

test("warns when optional evaluation metadata is missing", () => {
  const document = validDocument();
  delete document.evals[0].category;
  delete document.evals[0].critical_failures;

  const fixture = createFixture(document);

  try {
    copyValidator(fixture);
    const result = runValidator(fixture);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /category is missing/);
    assert.match(result.stderr, /critical_failures is missing/);
  } finally {
    fixture.cleanup();
  }
});
