import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const validatorPath = path.resolve(currentDirectory, "../validate-plugin.mjs");

function validManifest() {
  return {
    name: "specfirst",
    displayName: "SpecFirst",
    version: "1.0.0",
    description: "Requirements-first engineering workflow.",
    author: {
      name: "Test Author",
    },
    license: "MIT",
    repository: "https://github.com/example/specfirst",
    homepage: "https://github.com/example/specfirst",
    keywords: ["engineering", "requirements"],
    category: "Developer Tools",
  };
}

function validSkillContent() {
  return `---
name: specfirst
description: Requirements-first engineering workflow for AI coding agents.
---

# SpecFirst
`;
}

function createFixture(
  manifest = validManifest(),
  skillContent = validSkillContent(),
) {
  const rootDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "specfirst-plugin-"),
  );

  const evalsDirectory = path.join(
    rootDirectory,
    "skills",
    "specfirst",
    "evals",
  );

  fs.mkdirSync(evalsDirectory, { recursive: true });
  fs.mkdirSync(path.join(rootDirectory, ".cursor-plugin"), {
    recursive: true,
  });

  fs.writeFileSync(
    path.join(rootDirectory, "package.json"),
    JSON.stringify({ version: "1.0.0" }),
  );

  fs.writeFileSync(
    path.join(rootDirectory, ".cursor-plugin", "plugin.json"),
    JSON.stringify(manifest),
  );

  fs.writeFileSync(
    path.join(rootDirectory, "skills", "specfirst", "SKILL.md"),
    skillContent,
  );

  const fixtureValidator = path.join(evalsDirectory, "validate-plugin.mjs");

  fs.copyFileSync(validatorPath, fixtureValidator);

  return {
    rootDirectory,
    manifestPath: path.join(rootDirectory, ".cursor-plugin", "plugin.json"),
    skillPath: path.join(rootDirectory, "skills", "specfirst", "SKILL.md"),
    cleanup: () => fs.rmSync(rootDirectory, { recursive: true, force: true }),
    run: () =>
      spawnSync(process.execPath, [fixtureValidator], {
        encoding: "utf8",
      }),
  };
}

function assertValidationFails(fixture, expectedMessage) {
  const result = fixture.run();

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, new RegExp(expectedMessage));
}

test("accepts a valid Cursor plugin manifest and Skill frontmatter", () => {
  const fixture = createFixture();

  try {
    const result = fixture.run();

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Plugin manifest validation passed/);
    assert.match(result.stdout, /Skill entry point found/);
    assert.match(result.stdout, /Skill frontmatter validation passed/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid JSON", () => {
  const fixture = createFixture();

  try {
    fs.writeFileSync(fixture.manifestPath, "{ invalid json");

    assertValidationFails(fixture, /Invalid plugin\.json/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects null as the manifest root", () => {
  const fixture = createFixture(null);

  try {
    assertValidationFails(fixture, /root must be a JSON object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects an array as the manifest root", () => {
  const fixture = createFixture([]);

  try {
    assertValidationFails(fixture, /root must be a JSON object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing required fields", () => {
  const manifest = validManifest();
  delete manifest.description;

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /required field: description/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid plugin names", () => {
  const manifest = validManifest();
  manifest.name = "SpecFirst Plugin";

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /plugin name must use lowercase/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid semantic versions", () => {
  const manifest = validManifest();
  manifest.version = "1.0";

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /semantic versioning/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid author metadata", () => {
  const manifest = validManifest();
  manifest.author = "Test Author";

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /author field must be an object/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects non-HTTPS repository URLs", () => {
  const manifest = validManifest();
  manifest.repository = "http://github.com/example/specfirst";

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /repository field must contain/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects empty or invalid keywords", () => {
  const manifest = validManifest();
  manifest.keywords = ["engineering", " "];

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /Keywords must be a non-empty array/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects duplicate keywords", () => {
  const manifest = validManifest();
  manifest.keywords = ["engineering", "engineering"];

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /Keywords must not contain duplicates/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects a plugin version that differs from package.json", () => {
  const manifest = validManifest();
  manifest.version = "2.0.0";

  const fixture = createFixture(manifest);

  try {
    assertValidationFails(fixture, /does not match package\.json/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects a missing Skill entry point", () => {
  const fixture = createFixture();

  try {
    fs.unlinkSync(fixture.skillPath);

    assertValidationFails(fixture, /Missing skills\/specfirst\/SKILL\.md/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects invalid opening frontmatter delimiters", () => {
  const fixture = createFixture(
    validManifest(),
    `***
name: specfirst
description: Valid description.
---

# SpecFirst
`,
  );

  try {
    assertValidationFails(
      fixture,
      /SKILL\.md must start with YAML frontmatter/,
    );
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing Skill name metadata", () => {
  const fixture = createFixture(
    validManifest(),
    `---
description: Valid description.
---

# SpecFirst
`,
  );

  try {
    assertValidationFails(fixture, /frontmatter must contain a non-empty name/);
  } finally {
    fixture.cleanup();
  }
});

test("rejects missing Skill description metadata", () => {
  const fixture = createFixture(
    validManifest(),
    `---
name: specfirst
---

# SpecFirst
`,
  );

  try {
    assertValidationFails(
      fixture,
      /frontmatter must contain a non-empty description/,
    );
  } finally {
    fixture.cleanup();
  }
});

test("rejects a Skill name that differs from its directory", () => {
  const fixture = createFixture(
    validManifest(),
    `---
name: another-skill
description: Valid description.
---

# SpecFirst
`,
  );

  try {
    assertValidationFails(fixture, /name must match the Skill directory name/);
  } finally {
    fixture.cleanup();
  }
});
