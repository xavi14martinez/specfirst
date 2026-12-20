import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const rootDirectory = path.resolve(currentDirectory, "../../../");

const ignoredDirectories = new Set([
  ".git",
  "node_modules",
  "coverage",
  "dist",
  "build",
]);

const errors = [];

function error(message) {
  errors.push(message);
}

function collectMarkdownFiles(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        collectMarkdownFiles(path.join(directory, entry.name), files);
      }

      continue;
    }

    if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      files.push(path.join(directory, entry.name));
    }
  }

  return files;
}

function removeCodeBlocks(content) {
  return content.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, "");
}

function createHeadingSlugs(content) {
  const slugs = new Set();
  const usedSlugs = new Map();

  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);

    if (!match) {
      continue;
    }

    const heading = match[1]
      .replace(/`([^`]*)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/<[^>]+>/g, "")
      .trim();

    const baseSlug = heading
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s+/g, "-");

    const count = usedSlugs.get(baseSlug) ?? 0;
    const slug = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    usedSlugs.set(baseSlug, count + 1);
    slugs.add(slug);
  }

  return slugs;
}

function extractLinks(content) {
  const links = [];
  const lines = removeCodeBlocks(content).split(/\r?\n/);

  lines.forEach((line, index) => {
    const cleanedLine = line.replace(/`[^`]*`/g, "");

    const inlinePattern =
      /!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)/g;

    const referencePattern = /^\s*\[[^\]]+\]:\s*(?:<([^>]+)>|(\S+))/;

    let match;

    while ((match = inlinePattern.exec(cleanedLine)) !== null) {
      links.push({
        target: match[1] ?? match[2],
        line: index + 1,
      });
    }

    match = cleanedLine.match(referencePattern);

    if (match) {
      links.push({
        target: match[1] ?? match[2],
        line: index + 1,
      });
    }
  });

  return links;
}

function validateLink(filePath, link, headingCache) {
  const { target, line } = link;

  if (
    !target ||
    target.startsWith("//") ||
    /^[a-z][a-z\d+.-]*:/i.test(target)
  ) {
    return;
  }

  let decodedTarget;

  try {
    decodedTarget = decodeURIComponent(target);
  } catch {
    error(
      `${path.relative(rootDirectory, filePath)}:${line}: invalid URL encoding in "${target}".`,
    );
    return;
  }

  const hashIndex = decodedTarget.indexOf("#");
  const fileReference =
    hashIndex === -1 ? decodedTarget : decodedTarget.slice(0, hashIndex);
  const fragment = hashIndex === -1 ? "" : decodedTarget.slice(hashIndex + 1);

  const targetPath = fileReference
    ? path.resolve(path.dirname(filePath), fileReference)
    : filePath;

  if (
    !targetPath.startsWith(`${rootDirectory}${path.sep}`) &&
    targetPath !== rootDirectory
  ) {
    error(
      `${path.relative(rootDirectory, filePath)}:${line}: link escapes repository: "${target}".`,
    );
    return;
  }

  if (!fs.existsSync(targetPath)) {
    error(
      `${path.relative(rootDirectory, filePath)}:${line}: linked file does not exist: "${target}".`,
    );
    return;
  }

  if (!fragment) {
    return;
  }

  if (!fs.statSync(targetPath).isFile()) {
    error(
      `${path.relative(rootDirectory, filePath)}:${line}: cannot validate anchor in a directory: "${target}".`,
    );
    return;
  }

  if (path.extname(targetPath).toLowerCase() !== ".md") {
    return;
  }

  let slugs = headingCache.get(targetPath);

  if (!slugs) {
    const content = fs.readFileSync(targetPath, "utf8");
    slugs = createHeadingSlugs(removeCodeBlocks(content));
    headingCache.set(targetPath, slugs);
  }

  if (!slugs.has(fragment.toLowerCase())) {
    error(
      `${path.relative(rootDirectory, filePath)}:${line}: heading "#${fragment}" does not exist in "${path.relative(rootDirectory, targetPath)}".`,
    );
  }
}

function validate() {
  console.log("SpecFirst Documentation Validator");
  console.log("--------------------------------");

  const markdownFiles = collectMarkdownFiles(rootDirectory);
  const headingCache = new Map();

  for (const filePath of markdownFiles) {
    const content = fs.readFileSync(filePath, "utf8");

    for (const link of extractLinks(content)) {
      validateLink(filePath, link, headingCache);
    }
  }

  if (errors.length > 0) {
    console.error("\nDocumentation validation failed:");

    for (const message of errors) {
      console.error(`- ${message}`);
    }

    console.error(`\nFound ${errors.length} documentation error(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${markdownFiles.length} Markdown files.`);
  console.log("All local links and heading references are valid.");
}

validate();
