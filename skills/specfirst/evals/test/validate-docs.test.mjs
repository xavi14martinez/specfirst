import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const validatorPath = path.resolve(currentDirectory, "../validate-docs.mjs");

function createFixture() {
  const rootDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "specfirst-docs-"),
  );

  const evalsDirectory = path.join(
    rootDirectory,
    "skills",
    "specfirst",
    "evals",
  );

  fs.mkdirSync(evalsDirectory, { recursive: true });

  const fixtureValidator = path.join(evalsDirectory, "validate-docs.mjs");

  fs.copyFileSync(validatorPath, fixtureValidator);

  return {
    rootDirectory,
    write(relativePath, content) {
      const filePath = path.join(rootDirectory, relativePath);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, content);
    },
    run() {
      return spawnSync(process.execPath, [fixtureValidator], {
        encoding: "utf8",
      });
    },
    cleanup() {
      fs.rmSync(rootDirectory, { recursive: true, force: true });
    },
  };
}

test("accepts valid local file links", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "[Guide](docs/guide.md)");
    fixture.write("docs/guide.md", "# Guide");

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
    assert.match(
      result.stdout,
      /All local links and heading references are valid/,
    );
  } finally {
    fixture.cleanup();
  }
});

test("rejects links to missing files", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "[Missing](docs/missing.md)");

    const result = fixture.run();

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /linked file does not exist/);
  } finally {
    fixture.cleanup();
  }
});

test("accepts valid heading references", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "[Installation](docs/guide.md#installation)");
    fixture.write("docs/guide.md", "# Guide\n\n## Installation");

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing heading references", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "[Missing](docs/guide.md#missing)");
    fixture.write("docs/guide.md", "# Guide\n\n## Installation");

    const result = fixture.run();

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /heading "#missing" does not exist/);
  } finally {
    fixture.cleanup();
  }
});

test("accepts links to headings in the same document", () => {
  const fixture = createFixture();

  try {
    fixture.write(
      "README.md",
      "# Guide\n\n[Installation](#installation)\n\n## Installation",
    );

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
  } finally {
    fixture.cleanup();
  }
});

test("ignores external links", () => {
  const fixture = createFixture();

  try {
    fixture.write(
      "README.md",
      [
        "[GitHub](https://github.com)",
        "[Email](mailto:test@example.com)",
        "[External](//example.com)",
      ].join("\n"),
    );

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
  } finally {
    fixture.cleanup();
  }
});

test("ignores links inside fenced code blocks", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "```markdown\n[Missing](missing.md)\n```\n");

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
  } finally {
    fixture.cleanup();
  }
});

test("rejects links escaping the repository", () => {
  const fixture = createFixture();

  try {
    fixture.write("README.md", "[Outside](../outside.md)");

    const result = fixture.run();

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /link escapes repository/);
  } finally {
    fixture.cleanup();
  }
});

test("accepts duplicate headings using GitHub-style suffixes", () => {
  const fixture = createFixture();

  try {
    fixture.write(
      "README.md",
      "# Guide\n\n## Installation\n\n## Installation\n\n[Second](#installation-1)",
    );

    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
  } finally {
    fixture.cleanup();
  }
});
