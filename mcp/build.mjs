// Bundles the server into one file people can download and run with Node.
// The website serves everything in public/, so a site deploy also releases this.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(process.argv[2] ?? path.join(here, "../public"));

await build({
  entryPoints: [path.join(here, "src/server.ts")],
  outfile: path.join(outDir, "olite-mcp.cjs"),
  bundle: true,
  platform: "node",
  target: "node20",
  format: "cjs",
  // Lets npm run the file as a command.
  banner: { js: "#!/usr/bin/env node" },
  loader: { ".md": "text" },
  legalComments: "inline",
  logLevel: "warning"
});
