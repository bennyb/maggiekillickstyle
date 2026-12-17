import { compileString } from "sass";
import { defineConfig, minifySync } from "vite";

const cssFile = "css/main.css";
const jsFile = "js/main.js";

export default defineConfig({
  // Keep image and font URLs relative to the deployed stylesheet.
  base: "./",
  dev: { sourcemap: { css: true } },
  plugins: [
    {
      name: "minified-copies",
      apply: "build",
      enforce: "post",
      generateBundle(_, bundle) {
        // Compress the final assets so both versions use Vite's rewritten URLs.
        const css = compileString(bundle[cssFile].source, {
          syntax: "css",
          style: "compressed",
        });
        const js = minifySync(jsFile, bundle[jsFile].code, { module: false });
        if (js.errors.length) this.error(js.errors[0].message);

        this.emitFile({ type: "asset", fileName: "css/main.min.css", source: css.css });
        this.emitFile({ type: "asset", fileName: "js/main.min.js", source: js.code });
      },
    },
  ],
  build: {
    minify: false,
    cssCodeSplit: false,
    rolldownOptions: {
      // Keep the local preview HTML out of the deployable assets.
      input: "src/main.js",
      output: {
        format: "iife",
        entryFileNames: jsFile,
        assetFileNames: ({ names }) =>
          names[0].endsWith(".css") ? cssFile : "assets/[name][extname]",
      },
    },
  },
});
