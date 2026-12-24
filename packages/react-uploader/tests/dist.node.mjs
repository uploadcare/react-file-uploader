// Loads the built package the way Node does when a bundler keeps it external
// (Next.js Pages Router). Runs against dist, so build first: `npm run test:dist`.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const pkgUrl = new URL("../package.json", import.meta.url);
const pkg = JSON.parse(readFileSync(pkgUrl, "utf8"));
const components = [
  "FileUploaderInline",
  "FileUploaderMinimal",
  "FileUploaderRegular",
];

test("ESM /next entry resolves next/dynamic in plain Node", async () => {
  const mod = await import("@uploadcare/react-uploader/next");
  assert.deepEqual(Object.keys(mod).sort(), components);
});

test("CJS /next entry loads", () => {
  const mod = require("@uploadcare/react-uploader/next");
  assert.deepEqual(Object.keys(mod).sort(), components);
});

test("every exports and typesVersions target is in dist", () => {
  const targets = (value) =>
    typeof value === "string" ? [value] : Object.values(value).flatMap(targets);
  for (const target of targets([pkg.exports, pkg.typesVersions])) {
    assert.ok(existsSync(new URL(target, pkgUrl)), target);
  }
});
