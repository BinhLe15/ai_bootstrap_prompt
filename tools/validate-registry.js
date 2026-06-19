#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const registries = [
  "registry/prompts.json",
  "registry/skills.json",
  "registry/profiles.json",
  "registry/playbooks.json",
  "registry/presets.json"
];

let failed = false;

for (const registry of registries) {
  const fullPath = path.resolve(process.cwd(), registry);
  const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));

  if (!Array.isArray(data.items)) {
    console.error(`${registry}: expected "items" to be an array`);
    failed = true;
    continue;
  }

  for (const item of data.items) {
    for (const key of ["id", "title", "version", "path", "tags"]) {
      if (!(key in item)) {
        console.error(`${registry}: item is missing "${key}"`);
        failed = true;
      }
    }
  }
}

if (failed) {
  process.exit(1);
}

console.log("Registry validation passed.");
