import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import postcss from "postcss";
import { compileString } from "sass";

const output = new URL("../dist/css/main.css", import.meta.url);
const minified = new URL("main.min.css", output);
const original = new URL("../archive/css/main.css", import.meta.url);
const normalize = new URL("normalize.css", original);
const assets = new Set();

function rules(file) {
  // All stylesheets resolve their assets relative to the deployed CSS directory.
  const css = readFileSync(file, "utf8").replace(
    /url\((['"]?)([^'")]+)\1\)/g,
    (_, quote, path) => {
      const asset = new URL(path, output);
      assert.ok(existsSync(asset), "Missing built asset " + path);
      assets.add(asset.href);
      return 'url("' + asset.href + '")';
    },
  );

  // Normalise CSS spelling and compare in order, including fallback declarations.
  const normalised = compileString(css, { syntax: "css", style: "compressed" });
  return postcss.parse(normalised.css).nodes.map((node) => node.toString());
}

const expected = [...rules(normalize), ...rules(original)];
for (const file of [output, minified]) {
  assert.deepEqual(rules(file), expected, file.pathname + " differs from the recovered stylesheets");
}
console.log("Both CSS builds match Normalize followed by the site styles. Verified %d asset URLs.", assets.size);
