import { build } from "esbuild";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

await build({
  absWorkingDir: root,
  stdin: {
    contents: 'import mermaid from "mermaid"; globalThis.mermaid = mermaid;',
    resolveDir: root,
    sourcefile: "mermaid-entry.js",
  },
  bundle: true,
  platform: "browser",
  format: "iife",
  minify: true,
  legalComments: "eof",
  outfile: "assets/lib/mermaid/mermaid.min.js",
  logLevel: "info",
});