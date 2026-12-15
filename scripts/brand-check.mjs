import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const srcDir = join(root, "src");
const tokensPath = "src/styles/tokens.css";
const textExtensions = new Set([".astro", ".css", ".html", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".svg"]);
const hexColour = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;

const failures = [];

function maskSkippedRegions(source) {
  let out = "";
  let i = 0;

  while (i < source.length) {
    if (source.startsWith("/*", i)) {
      const end = source.indexOf("*/", i + 2);
      const jump = end === -1 ? source.length : end + 2;
      out += blank(source, i, jump);
      i = jump;
      continue;
    }

    if (source.startsWith("<!--", i)) {
      const end = source.indexOf("-->", i + 4);
      const jump = end === -1 ? source.length : end + 3;
      out += blank(source, i, jump);
      i = jump;
      continue;
    }

    if (source.startsWith("//", i) && source[i - 1] !== ":") {
      const end = source.indexOf("\n", i);
      const jump = end === -1 ? source.length : end;
      out += blank(source, i, jump);
      i = jump;
      continue;
    }

    if (source.startsWith("url(", i)) {
      let depth = 1;
      let j = i + 4;
      while (j < source.length && depth > 0) {
        if (source[j] === "(") depth += 1;
        else if (source[j] === ")") depth -= 1;
        j += 1;
      }
      out += blank(source, i, j);
      i = j;
      continue;
    }

    out += source[i];
    i += 1;
  }

  return out;
}

function blank(source, start, end) {
  let out = "";
  for (let i = start; i < end; i += 1) {
    out += source[i] === "\n" ? "\n" : " ";
  }
  return out;
}

function lineNumber(source, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (source[i] === "\n") line += 1;
  }
  return line;
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

for (const file of walk(srcDir)) {
  const rel = relative(root, file).split("\\").join("/");
  if (rel === tokensPath) continue;
  if (!textExtensions.has(extname(file))) continue;

  const source = readFileSync(file, "utf8");
  const masked = maskSkippedRegions(source);
  for (const match of masked.matchAll(hexColour)) {
    const index = match.index ?? 0;
    if (masked[index - 1] === "&") continue;
    const line = lineNumber(source, index);
    failures.push(`${rel}:${line} ${match[0]}`);
  }
}

const indexPath = join(root, "dist", "index.html");
let html = "";
try {
  html = readFileSync(indexPath, "utf8");
} catch {
  failures.push("dist/index.html is missing. Build the site before brand:check.");
}

if (html && !html.includes("general@westerlyai.com.au")) {
  failures.push('dist/index.html is missing general@westerlyai.com.au');
}

if (html && !html.includes("ABN 53 643 241 632")) {
  failures.push('dist/index.html is missing "ABN 53 643 241 632"');
}

if (failures.length > 0) {
  console.error("brand:check failed");
  for (const failure of failures) console.error(failure);
  process.exit(1);
}

console.log("brand:check passed");
