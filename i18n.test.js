import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { japanese, translate, initialLanguage } from "./i18n.js";
import { branchDoubleTap, presentationShortcut } from "./interactions.js";
import { nodeCard, parseMarkdown, layoutTree } from "./model.js";

test("Japanese messages preserve all English interpolation parameters", () => {
  for (const [key, message] of Object.entries(japanese)) {
    assert.ok(message.trim());
    assert.deepEqual([...key.matchAll(/\{\w+\}/g)].map(match => match[0]).sort(),
      [...message.matchAll(/\{\w+\}/g)].map(match => match[0]).sort(), key);
  }
  assert.equal(translate("ja", "{visible} of {total} topics", { visible: 9, total: 182 }), "182 トピック中 9 を表示");
  assert.equal(translate("en", "{visible} of {total} topics", { visible: 9, total: 182 }), "9 of 182 topics");
  assert.equal(translate("ja", "Current branch: {path}", { path: "Root / Branch" }), "現在のブランチ: Root / Branch");
  assert.throws(() => translate("ja", "missing"), /Missing Japanese UI/);
  assert.throws(() => translate("ja", "Center on {title}"), /Missing translation parameter/);
});

test("saved language wins and Japanese browser locales select Japanese", () => {
  assert.equal(initialLanguage("en", "ja-JP"), "en");
  assert.equal(initialLanguage("ja", "en-US"), "ja");
  assert.equal(initialLanguage(undefined, "ja-JP"), "ja");
  assert.equal(initialLanguage("invalid", "en-US"), "en");
});

test("double-click timing is scoped to the same stationary mouse topic", () => {
  const first = { id: "branch", time: 100, x: 20, y: 30, pointerType: "mouse" };
  const second = { ...first, time: 300, x: 22 };
  assert.equal(branchDoubleTap(undefined, first).toggle, false);
  const result = branchDoubleTap(first, second);
  assert.equal(result.toggle, true);
  assert.equal(result.previous, undefined);
  for (const changed of [
    { id: "other" }, { time: 601 }, { x: 50 }, { moved: true },
    { cancelled: true }, { pointerType: "touch" }, { pointerType: "pen" }
  ]) assert.equal(branchDoubleTap(first, { ...second, ...changed }).toggle, false);
  assert.equal(branchDoubleTap(first, undefined).previous, undefined);
});

test("presentation arrow shortcuts ignore modifiers, repeats and interactive contexts", () => {
  assert.equal(presentationShortcut({ key: "ArrowRight" }), 1);
  assert.equal(presentationShortcut({ key: "ArrowLeft" }), -1);
  assert.equal(presentationShortcut({ key: "ArrowUp" }), 0);
  for (const flag of ["defaultPrevented", "repeat", "isComposing", "altKey", "ctrlKey", "metaKey", "shiftKey"]) {
    assert.equal(presentationShortcut({ key: "ArrowRight", [flag]: true }), 0, flag);
  }
  assert.equal(presentationShortcut({ key: "ArrowRight", target: { closest: () => ({}) } }), 0);
  assert.equal(presentationShortcut({ key: "ArrowRight", target: { closest: () => null } }), 1);
});

test("Japanese and mixed-script topic cards wrap within the card width", () => {
  for (const title of ["セキュリティとレジリエンシーのマインドマップ", "Microsoft Defender for Cloud によるクラウドのセキュリティ態勢管理"]) {
    const card = nodeCard(title);
    assert.ok(card.lines.length > 1);
    assert.equal(card.lines.join(""), title);
    for (const line of card.lines) {
      const width = [...line].reduce((sum, char) => sum + (/[\u3000-\u9fff\uff00-\uffef]/u.test(char) ? 2 : 1), 0);
      assert.ok(width <= 26, line);
    }
    assert.ok(card.height >= card.lines.length * 17 + 22);
  }
});

test("bundled Japanese map preserves every ID, relationship and reference URL", async () => {
  const english = parseMarkdown(await readFile(new URL("./mindmap.md", import.meta.url), "utf8"));
  const localized = parseMarkdown(await readFile(new URL("./mindmap.ja.md", import.meta.url), "utf8"));
  assert.equal(localized.root, english.root);
  assert.deepEqual([...localized.nodes.keys()], [...english.nodes.keys()]);
  for (const [id, node] of english.nodes) {
    const translated = localized.nodes.get(id);
    assert.equal(translated.parent, node.parent);
    assert.deepEqual(translated.children, node.children);
    assert.equal(translated.talkingPoints.length, node.talkingPoints.length);
    if (node.summary) {
      assert.ok(translated.summary?.message.trim(), id);
      assert.notEqual(translated.summary.message, node.summary.message, id);
      assert.equal(translated.summary.points.length, node.summary.points.length, id);
      node.summary.points.forEach((point, index) => {
        assert.ok(translated.summary.points[index].trim(), id);
        assert.notEqual(translated.summary.points[index], point, id);
      });
    } else assert.equal(translated.summary, undefined, id);
    assert.deepEqual(translated.sources.map(source => source.url), node.sources.map(source => source.url));
    assert.ok(translated.title.trim());
    if (node.description) assert.ok(translated.description.trim());
    if (node.description) assert.notEqual(translated.description, node.description, id);
    for (let index = 0; index < node.talkingPoints.length; index++) {
      assert.ok(translated.talkingPoints[index].trim());
      assert.notEqual(translated.talkingPoints[index], node.talkingPoints[index], id);
    }
  }
  assert.equal(localized.links.length, english.links.length);
  english.links.forEach((link, index) => {
    const translated = localized.links[index];
    assert.equal(translated.source, link.source);
    assert.equal(translated.target, link.target);
    assert.ok(translated.label.trim());
    if (link.description) {
      assert.ok(translated.description.trim());
      assert.notEqual(translated.description, link.description, `${link.source} -> ${link.target}`);
    }
    assert.deepEqual(translated.sources.map(source => source.url), link.sources.map(source => source.url));
  });

});

test("all Japanese topic cards remain separate in fully expanded layouts", async () => {
  const map = parseMarkdown(await readFile(new URL("./mindmap.ja.md", import.meta.url), "utf8"));
  for (const layout of ["horizontal", "radial", "balanced", "orbit"]) {
    const cards = [...layoutTree(map, map.root, new Set(), layout)]
      .map(([id, point]) => ({ id, ...point, ...nodeCard(map.nodes.get(id).title) }));
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const a = cards[i], b = cards[j];
        const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const overlapY = Math.min(a.y + a.height / 2, b.y + b.height / 2) - Math.max(a.y - a.height / 2, b.y - b.height / 2);
        assert.ok(overlapX <= .01 || overlapY <= .01, `${layout}: ${a.id} overlaps ${b.id}`);
      }
    }
  }
});

test("every bundled topic provides a factual slide and explanatory notes instead of presenter prompts", async () => {
  for (const locale of ["en", "ja"]) {
    const file = locale === "en" ? "./mindmap.md" : "./mindmap.ja.md";
    const model = parseMarkdown(await readFile(new URL(file, import.meta.url), "utf8"));
    for (const node of model.nodes.values()) {
      assert.ok(node.summary?.message.trim(), `${locale}: ${node.id} message`);
      assert.ok(node.summary.points.length >= 3 && node.summary.points.length <= 4, `${locale}: ${node.id} facts`);
      assert.ok(node.description.split(/\n\s*\n/).length >= 2, `${locale}: ${node.id} explanatory paragraphs`);
      assert.deepEqual(node.talkingPoints, [], `${locale}: ${node.id} presenter prompts`);
    }
  }
});

test("cyber recovery joins continuity to existing response, identity, backup and exercise topics in both languages", async () => {
  const expected = [
    ["security-operations", "cyber-recovery"],
    ["identity-recovery", "cyber-recovery"],
    ["backups", "cyber-recovery"],
    ["cyber-recovery", "recovery-exercises"]
  ].sort();
  for (const file of ["./mindmap.md", "./mindmap.ja.md"]) {
    const map = parseMarkdown(await readFile(new URL(file, import.meta.url), "utf8"));
    const node = map.nodes.get("cyber-recovery");
    assert.equal(node.parent, "business-continuity");
    assert.deepEqual(node.children, [], "Reuse existing product topics instead of duplicating a product branch");
    const links = map.links.filter(link => link.source === node.id || link.target === node.id);
    assert.deepEqual(links.map(link => [link.source, link.target]).sort(), expected);
    for (const link of links) {
      assert.ok(link.description.trim(), `${link.source} -> ${link.target}`);
      assert.ok(link.sources.length, `${link.source} -> ${link.target} evidence`);
    }
    assert.ok(node.sources.some(source => source.url.endsWith("/defender-xdr/playbook-responding-ransomware-m365-defender")));
  }
});
