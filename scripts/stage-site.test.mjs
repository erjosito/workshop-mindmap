import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stageSite } from "./stage-site.mjs";

const source = fileURLToPath(new URL("../", import.meta.url));

test("publishing stages only the browser assets and host configuration", async t => {
  const output = await mkdtemp(path.join(os.tmpdir(), "mindmap-stage-"));
  t.after(() => rm(output, { recursive: true, force: true }));
  await stageSite(source, output);
  assert.deepEqual((await readdir(output)).sort(),
    ["app.js", "favicon.svg", "index.html", "mindmap.md", "model.js", "staticwebapp.config.json", "style.css"]);
  const html = await readFile(path.join(output, "index.html"), "utf8");
  assert.match(html, /<title>Security and Resiliency Mindmap<\/title>/);
  assert.match(html, /<h1>Security and Resiliency Mindmap<\/h1>/);
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" sizes="any" href="favicon\.svg">/);
  assert.equal(await readFile(path.join(output, "favicon.svg"), "utf8"),
    await readFile(path.join(source, "favicon.svg"), "utf8"));
  assert.equal(await readFile(path.join(output, "mindmap.md"), "utf8"),
    await readFile(path.join(source, "mindmap.md"), "utf8"));
  await stageSite(source, output);
});

test("publishing rejects unexpected files and directories rather than including them", async t => {
  for (const directory of [false, true]) {
    const output = await mkdtemp(path.join(os.tmpdir(), "mindmap-stage-"));
    t.after(() => rm(output, { recursive: true, force: true }));
    if (directory) await mkdir(path.join(output, "private"));
    else await writeFile(path.join(output, ".env"), "not public");
    await assert.rejects(stageSite(source, output), /Unexpected publish entry/);
    assert.ok(!(await readdir(output)).includes("index.html"));
  }
});

test("publishing validates the map before writing output", async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), "mindmap-invalid-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = path.join(root, "input"), output = path.join(root, "output");
  await mkdir(input);
  for (const name of ["index.html", "favicon.svg", "style.css", "app.js", "model.js", "staticwebapp.config.json"]) {
    await writeFile(path.join(input, name), await readFile(path.join(source, name)));
  }
  await writeFile(path.join(input, "mindmap.md"), "# Invalid without ID");
  await assert.rejects(stageSite(input, output), /id|root/i);
  await assert.rejects(readdir(output), { code: "ENOENT" });
});
