import { lstat, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createHash } from "node:crypto";
import { parseMarkdown, validatePresentationFlows } from "../model.js";

const rootAssets = ["index.html", "favicon.svg", "style.css", "app.js", "model.js", "i18n.js", "interactions.js", "mindmap.md", "mindmap.ja.md", "staticwebapp.config.json"];
const docsAssets = ["index.html", "guide.css", "mindmap-overview.png", "presentation-flow.png", "relationship-explorer.png"];
const assets = [...rootAssets, ...docsAssets.map(name => `docs/${name}`)];

export async function stageSite(source, output) {
  const contents = await Promise.all(rootAssets.map(name => readFile(path.join(source, name))));
  validatePresentationFlows(parseMarkdown(contents[rootAssets.indexOf("mindmap.md")].toString("utf8")));
  const english = contents[rootAssets.indexOf("mindmap.md")].toString("utf8").replace(/\r\n?/g, "\n");
  const japanese = contents[rootAssets.indexOf("mindmap.ja.md")].toString("utf8");
  validatePresentationFlows(parseMarkdown(japanese));
  const fingerprint = createHash("sha256").update(english).digest("hex");
  if (!japanese.includes(`<!-- English source SHA256: ${fingerprint} -->`)) {
    throw new Error("The Japanese map must be updated for the current English source before publishing.");
  }
  JSON.parse(contents[rootAssets.indexOf("staticwebapp.config.json")].toString("utf8"));
  const docs = await Promise.all(docsAssets.map(name => readFile(path.join(source, "docs", name))));
  await mkdir(output, { recursive: true });
  if ((await lstat(output)).isSymbolicLink()) throw new Error("The publish directory must not be a symbolic link.");
  const docsOutput = path.join(output, "docs");
  for (const entry of await readdir(output, { withFileTypes: true })) {
    if (entry.name === "docs" && entry.isDirectory()) {
      for (const doc of await readdir(docsOutput, { withFileTypes: true })) {
        if (!docsAssets.includes(doc.name) || !doc.isFile()) {
          throw new Error(`Unexpected publish entry "docs/${doc.name}". Remove it before staging.`);
        }
      }
    } else if (!rootAssets.includes(entry.name) || !entry.isFile()) {
      throw new Error(`Unexpected publish entry "${entry.name}". Remove it before staging.`);
    }
  }
  await mkdir(docsOutput, { recursive: true });
  await Promise.all([
    ...rootAssets.map((name, index) => writeFile(path.join(output, name), contents[index])),
    ...docsAssets.map((name, index) => writeFile(path.join(docsOutput, name), docs[index]))
  ]);
  return assets;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const source = fileURLToPath(new URL("../", import.meta.url));
  const published = await stageSite(source, path.join(source, "dist"));
  console.log(`Staged ${published.length} public assets in dist.`);
}
