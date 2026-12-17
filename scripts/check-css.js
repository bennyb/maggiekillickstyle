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

  // Normalise CSS spelling before comparing the declarations.
  const normalised = compileString(css, { syntax: "css", style: "compressed" });
  return postcss.parse(normalised.css).nodes;
}

const inline = rules(new URL("inline.css", original));
const migrated = new Set(inline.filter(node => node.type === "rule").map(node => node.selector));

// Template rules now live alongside their components. Compare their final
// declarations by selector, preserving the order of other rules and media queries.
function snapshot(nodes) {
  const ordered = [];
  const components = new Map();
  for (const node of nodes) {
    if (!migrated.has(node.selector)) {
      ordered.push(node.toString());
      continue;
    }
    for (const declaration of node.nodes) {
      components.set(node.selector + " | " + declaration.prop, declaration.toString());
    }
  }
  return { ordered, components };
}

const expected = snapshot([...rules(normalize), ...rules(original), ...inline]);
const built = rules(output);
assert.deepEqual(snapshot(built), expected, "CSS differs from the recovered stylesheets and template styles");
assert.deepEqual(rules(minified).map(String), built.map(String), "Minified CSS differs from main.css");
console.log("Both CSS builds include the recovered template styles. Verified %d asset URLs.", assets.size);
