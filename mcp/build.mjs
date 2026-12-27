// Bundles the server into one file people can download and run with Node.
// The website serves everything in public/, so a site deploy also releases this.
import { mkdir, readFile, writeFile } from "node:fs/promises";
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
  loader: { ".md": "text" },
  legalComments: "inline",
  logLevel: "warning"
});

// The same sheet as plain text, for agents that can't use MCP.
const { outputFiles } = await build({
  entryPoints: [path.join(here, "src/sheets.ts")],
  bundle: true,
  write: false,
  format: "esm",
  loader: { ".md": "text" }
});
const { sheets } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);
await mkdir(path.join(outDir, "skills"), { recursive: true });
for (const sheet of sheets) {
  await writeFile(path.join(outDir, "skills", `${sheet.slug}.md`), sheet.text);
}
