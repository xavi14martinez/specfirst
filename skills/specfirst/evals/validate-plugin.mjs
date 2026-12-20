import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const rootDirectory = path.resolve(currentDirectory, "../../../");

const manifestPath = path.join(rootDirectory, ".cursor-plugin", "plugin.json");
const packagePath = path.join(rootDirectory, "package.json");
const skillPath = path.join(rootDirectory, "skills", "specfirst", "SKILL.md");

const errors = [];

function fail(message) {
  errors.push(message);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidUrl(value) {
  if (!isNonEmptyString(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateSkillFrontmatter() {
  if (!fs.existsSync(skillPath)) {
    fail("Missing skills/specfirst/SKILL.md.");
    return;
  }

  const content = fs.readFileSync(skillPath, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

  if (!match) {
    fail("SKILL.md must start with YAML frontmatter delimited by ---.");
    return;
  }

  const frontmatter = match[1];
  const nameMatch = frontmatter.match(/^name:\s*(.*?)\s*$/m);
  const descriptionMatch = frontmatter.match(/^description:\s*(.*?)\s*$/m);

  if (!nameMatch || !isNonEmptyString(nameMatch[1])) {
    fail("SKILL.md frontmatter must contain a non-empty name.");
  } else if (nameMatch[1].trim() !== "specfirst") {
    fail('SKILL.md name must match the Skill directory name "specfirst".');
  }

  if (!descriptionMatch || !isNonEmptyString(descriptionMatch[1])) {
    fail("SKILL.md frontmatter must contain a non-empty description.");
  }
}

console.log("SpecFirst Cursor Plugin Validator");
console.log("--------------------------------");

if (!fs.existsSync(manifestPath)) {
  fail("Missing .cursor-plugin/plugin.json.");
} else {
  let manifest;

  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  } catch (error) {
    fail(`Invalid plugin.json: ${error.message}`);
  }

  if (manifest !== undefined) {
    if (
      manifest === null ||
      typeof manifest !== "object" ||
      Array.isArray(manifest)
    ) {
      fail("The plugin manifest root must be a JSON object.");
    } else {
      const requiredStrings = [
        "name",
        "displayName",
        "description",
        "license",
        "category",
      ];

      for (const field of requiredStrings) {
        if (!isNonEmptyString(manifest[field])) {
          fail(`Missing or invalid required field: ${field}.`);
        }
      }

      if (
        isNonEmptyString(manifest.name) &&
        !/^[a-z0-9][a-z0-9-]*$/.test(manifest.name)
      ) {
        fail(
          "The plugin name must use lowercase letters, numbers, and hyphens.",
        );
      }

      if (
        !isNonEmptyString(manifest.version) ||
        !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(manifest.version)
      ) {
        fail("The plugin version must use semantic versioning.");
      }

      if (
        !manifest.author ||
        typeof manifest.author !== "object" ||
        Array.isArray(manifest.author) ||
        !isNonEmptyString(manifest.author.name)
      ) {
        fail("The author field must be an object containing a non-empty name.");
      }

      for (const field of ["repository", "homepage"]) {
        if (!isValidUrl(manifest[field])) {
          fail(`The ${field} field must contain a valid HTTPS URL.`);
        }
      }

      if (
        !Array.isArray(manifest.keywords) ||
        manifest.keywords.length === 0 ||
        !manifest.keywords.every(isNonEmptyString)
      ) {
        fail("Keywords must be a non-empty array of strings.");
      } else if (new Set(manifest.keywords).size !== manifest.keywords.length) {
        fail("Keywords must not contain duplicates.");
      }

      if (fs.existsSync(packagePath)) {
        try {
          const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));

          if (
            isNonEmptyString(manifest.version) &&
            manifest.version !== packageJson.version
          ) {
            fail(
              `Plugin version (${manifest.version}) does not match package.json (${packageJson.version}).`,
            );
          }
        } catch (error) {
          fail(`Could not validate package.json: ${error.message}`);
        }
      }
    }
  }
}

validateSkillFrontmatter();

if (errors.length > 0) {
  console.error("\nValidation failed:");

  for (const error of errors) {
    console.error(`- ${error}`);
  }

  process.exitCode = 1;
} else {
  console.log("Plugin manifest validation passed.");
  console.log("SpecFirst Skill entry point found.");
  console.log("Skill frontmatter validation passed.");
}
