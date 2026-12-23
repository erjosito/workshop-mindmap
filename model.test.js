import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseMarkdown, searchTopics, adjacentBranch, nodeCard, cardAnchor, curvedConnector, balancedConnector, hierarchyConnector, zoomCamera, wheelCamera, layoutTree, relationshipView, visibleLinks, revealTopic, presentationFlows, validatePresentationFlows, advancePresentation, presentationTopicState, presentationCamera } from "./model.js";

const example = `# Root {#root}
- First {#first}
  - Child {#child}
- Second {#second}
  - Other {#other}
## Connections
- [Child](#child) -> [Other](#other) : Shared concern`;

test("topic search matches names case-insensitively, including duplicate names and Japanese", () => {
  const model = parseMarkdown(`# Root {#root}
- Microsoft Defender {#defender}
  - Data protection {#data}
- Data protection {#other-data}
- ＡＩ セキュリティ {#ai}`);
  assert.deepEqual(searchTopics(model, "  DEFENDER ").map(node => node.id), ["defender"]);
  assert.deepEqual(searchTopics(model, "protection").map(node => node.id), ["data", "other-data"]);
  assert.deepEqual(searchTopics(model, "ai セキュリティ").map(node => node.id), ["ai"]);
  assert.deepEqual(searchTopics(model, "セキュリティ").map(node => node.id), ["ai"]);
  assert.deepEqual(searchTopics(model, "other-data"), []);
  assert.deepEqual(searchTopics(model, "missing"), []);
  assert.deepEqual(searchTopics(model, "   "), []);
});

test("search results reveal collapsed ancestors outside a focused branch in every layout", () => {
  const model = parseMarkdown(example);
  const [target] = searchTopics(model, "other");
  for (const mode of ["horizontal", "radial", "balanced", "orbit"]) {
    const folded = new Set(["root", "first", "second"]);
    assert.equal(layoutTree(model, "first", folded, mode).has(target.id), false);
    const focus = revealTopic(model, target.id, folded, "first");
    assert.equal(layoutTree(model, focus, folded, mode).has(target.id), true);
    assert.equal(folded.has("first"), true);
  }
});

test("slide messages and factual bullets stay separate from explanations and presenter prompts", () => {
  const map = parseMarkdown(`# Root {#root}
> Message: Keep services operating.
> Fact: Prevent compromise.
> Fact: Recover safely.
> Explanatory paragraph.
>
> Second paragraph.
> Source: [Reference](https://example.com/reference)
- Child {#child}
  > Message: Literal <b>message</b>.
  > Fact: Literal <script>fact</script>.
  > Talk: A legacy presenter prompt.
- Unchanged {#unchanged}`);
  assert.deepEqual(map.nodes.get("root").summary, {
    message: "Keep services operating.", points: ["Prevent compromise.", "Recover safely."]
  });
  assert.equal(map.nodes.get("root").description, "Explanatory paragraph.\n\nSecond paragraph.");
  assert.deepEqual(map.nodes.get("root").talkingPoints, []);
  assert.equal(map.nodes.get("root").sources.length, 1);
  assert.equal(map.nodes.get("child").summary.message, "Literal <b>message</b>.");
  assert.equal(map.nodes.get("child").summary.points[0], "Literal <script>fact</script>.");
  assert.deepEqual(map.nodes.get("child").talkingPoints, ["A legacy presenter prompt."]);
  assert.equal(map.nodes.get("unchanged").summary, undefined);
  for (const details of [
    "> Message:", "> Fact: ", "> Message: Only a message.", "> Fact: Only a fact.",
    "> Message: First\n> Message: Second\n> Fact: A fact."
  ]) assert.throws(() => parseMarkdown(`# Root {#root}\n${details}`), /slide/);
});

test("presentation flows resolve against both bundled maps and match their advertised duration", async () => {
  for (const file of ["mindmap.md", "mindmap.ja.md"]) {
    const map = parseMarkdown(await readFile(new URL(`./${file}`, import.meta.url), "utf8"));
    validatePresentationFlows(map);
    for (const flow of presentationFlows) {
      assert.equal(flow.steps.reduce((sum, [, minutes]) => sum + minutes, 0), flow.minutes);
      for (const [id] of flow.steps) assert.ok(map.nodes.get(id).summary?.points.length, `${file}: ${id}`);
    }
  }
  assert.throws(() => validatePresentationFlows(parseMarkdown(example)), /unknown topic/);
});

test("presentation agendas provide three minutes per stop for their full duration", () => {
  for (const [id, count, duration] of [["security", 20, 60], ["ai-governance", 40, 120]]) {
    const flow = presentationFlows.find(item => item.id === id);
    assert.ok(flow);
    assert.equal(flow.minutes, duration);
    assert.equal(flow.steps.length, count);
    assert.ok(flow.steps.every(([, minutes]) => minutes === 3));
    assert.equal(new Set(flow.steps.map(([topic]) => topic)).size, count);
  }
});

test("presentation advances only when the expected topic is selected", () => {
  const flow = presentationFlows[0];
  assert.equal(advancePresentation(flow, -1, "other"), -1);
  assert.equal(advancePresentation(flow, -1, flow.steps[0][0]), 0);
  assert.equal(advancePresentation(flow, 0, flow.steps[0][0]), 0);
  assert.equal(advancePresentation(flow, 0, flow.steps[1][0]), 1);
  assert.equal(advancePresentation(flow, flow.steps.length - 1, flow.steps[0][0]), flow.steps.length - 1);
});

test("presentation coverage follows the itinerary and rewinds with previous", () => {
  const flow = presentationFlows[0];
  const first = flow.steps[0][0], second = flow.steps[1][0];
  assert.equal(presentationTopicState(flow, -1, first), "pending");
  assert.equal(presentationTopicState(flow, 0, first), "covered");
  assert.equal(presentationTopicState(flow, 0, second), "pending");
  assert.equal(presentationTopicState(flow, 1, second), "covered");
  assert.equal(presentationTopicState(flow, 0, second), "pending");
  for (const index of [-1, 0, flow.steps.length - 1]) {
    assert.equal(presentationTopicState(flow, index, "entra-id"), "outside");
  }
  for (const [id] of flow.steps) {
    assert.equal(presentationTopicState(flow, flow.steps.length - 1, id), "covered");
  }
});

test("presentation framing uses the full canvas instead of centering the next card", () => {
  const bounds = { x: -600, y: -300, width: 1400, height: 700 };
  const context = { x: -600, y: -200, width: 900, height: 200 };
  const viewport = { width: 1600, height: 900 };
  const camera = presentationCamera({ x: 800, y: 450, scale: 1 }, bounds, context, viewport);
  assert.equal(camera.scale, 1);
  assert.ok(camera.x + bounds.x * camera.scale >= 32);
  assert.ok(camera.y + bounds.y * camera.scale >= 32);
  assert.ok(camera.x + (bounds.x + bounds.width) * camera.scale <= viewport.width - 32);
  assert.ok(camera.y + (bounds.y + bounds.height) * camera.scale <= viewport.height - 32);
});

test("presentation framing stays still when the visible tree already fits", () => {
  const camera = { x: 150, y: 200, scale: 1 };
  const bounds = { x: 0, y: -100, width: 600, height: 400 };
  assert.deepEqual(presentationCamera(camera, bounds, bounds, { width: 1000, height: 800 }), camera);
});

test("dense presentation framing keeps the progression and ancestors visible", () => {
  const bounds = { x: 0, y: 0, width: 2400, height: 3000 };
  const context = { x: 600, y: 1100, width: 700, height: 400 };
  const viewport = { width: 1000, height: 700 };
  const camera = presentationCamera({ x: 30, y: 30, scale: 1.2 }, bounds, context, viewport);
  assert.ok(camera.scale >= 12 / 13);
  assert.ok(camera.x + context.x * camera.scale >= 32);
  assert.ok(camera.y + context.y * camera.scale >= 32);
  assert.ok(camera.x + (context.x + context.width) * camera.scale <= viewport.width - 32 + 1e-9);
  assert.ok(camera.y + (context.y + context.height) * camera.scale <= viewport.height - 32 + 1e-9);
  assert.deepEqual(presentationCamera(camera, bounds, context, viewport), camera);
});

test("presentation framing fits the progression on small viewports without invalid zoom", () => {
  const bounds = { x: -800, y: -600, width: 2000, height: 3000 };
  const context = { x: -300, y: 0, width: 1200, height: 600 };
  for (const viewport of [{ width: 360, height: 240 }, { width: 40, height: 40 }]) {
    const camera = presentationCamera({ x: 0, y: 0, scale: 1 }, bounds, context, viewport);
    assert.ok(camera.scale > 0 && camera.scale <= 1.25);
    assert.ok(Number.isFinite(camera.x) && Number.isFinite(camera.y));
    if (viewport.width >= 64 && viewport.height >= 64) {
      assert.ok(context.width * camera.scale <= viewport.width - 64 + 1e-9);
      assert.ok(context.height * camera.scale <= viewport.height - 64 + 1e-9);
    }
  }
});

test("pinch zoom scales around the fingers and follows their moving midpoint", () => {
  const camera = { x: -140, y: 30, scale: .4 };
  const anchor = { x: 200, y: 180 };
  const target = { x: 250, y: 220 };
  const zoomed = zoomCamera(camera, 2, anchor, target);
  assert.equal(zoomed.scale, .8);
  assert.equal((target.x - zoomed.x) / zoomed.scale, (anchor.x - camera.x) / camera.scale);
  assert.equal((target.y - zoomed.y) / zoomed.scale, (anchor.y - camera.y) / camera.scale);
  assert.deepEqual(zoomCamera(camera, 1, anchor, target), { x: -90, y: 70, scale: .4 });
  assert.deepEqual(camera, { x: -140, y: 30, scale: .4 });
});

test("zoom limits preserve the anchored point, including zooming back from a limit", () => {
  const original = { x: 20, y: -30, scale: 1 };
  const anchor = { x: 210, y: 145 };
  for (const [factor, limit] of [[100, 3], [.0000001, .0001]]) {
    const zoomed = zoomCamera(original, factor, anchor);
    assert.equal(zoomed.scale, limit);
    assert.ok(Math.abs((anchor.x - zoomed.x) / limit - (anchor.x - original.x)) < 1e-6);
    assert.ok(Math.abs((anchor.y - zoomed.y) / limit - (anchor.y - original.y)) < 1e-6);
    const returned = zoomCamera(zoomed, 1 / limit, anchor);
    assert.ok(Math.abs(returned.x - original.x) < 1e-6);
    assert.ok(Math.abs(returned.y - original.y) < 1e-6);
    assert.equal(returned.scale, 1);
  }
});

test("trackpad scrolling pans in both axes without zooming, independently of zoom level", () => {
  for (const scale of [.2, 1, 3]) {
    const camera = { x: 100, y: 200, scale };
    const viewport = { width: 800, height: 600 };
    const anchor = { x: 300, y: 250 };
    assert.deepEqual(wheelCamera(camera, { deltaX: 24.5, deltaY: -60.25 }, viewport, anchor),
      { x: 75.5, y: 260.25, scale });
    assert.deepEqual(wheelCamera(camera, { deltaX: 0, deltaY: 40, shiftKey: true }, viewport, anchor),
      { x: 60, y: 200, scale });
    assert.deepEqual(wheelCamera(camera, { deltaX: 30, deltaY: 0, shiftKey: true }, viewport, anchor),
      { x: 70, y: 200, scale });
    assert.deepEqual(camera, { x: 100, y: 200, scale });
  }
});

test("wheel line/page units pan consistently while Ctrl+wheel preserves anchored pinch zoom", () => {
  const camera = { x: 100, y: 200, scale: .8 };
  const viewport = { width: 800, height: 600 };
  const anchor = { x: 300, y: 250 };
  assert.deepEqual(wheelCamera(camera, { deltaX: 2, deltaY: -3, deltaMode: 1 }, viewport, anchor),
    { x: 68, y: 248, scale: .8 });
  assert.deepEqual(wheelCamera(camera, { deltaX: -1, deltaY: 1, deltaMode: 2 }, viewport, anchor),
    { x: 900, y: -400, scale: .8 });
  const zoomed = wheelCamera(camera, { deltaX: 0, deltaY: -120, ctrlKey: true }, viewport, anchor);
  assert.deepEqual(zoomed, zoomCamera(camera, Math.exp(.12), anchor));
});

test("parses hierarchy and cross-links with stable IDs and CRLF", () => {
  const model = parseMarkdown(example.replaceAll("\n", "\r\n"));
  assert.deepEqual(model.nodes.get("root").children, ["first", "second"]);
  assert.equal(model.nodes.get("child").parent, "first");
  assert.deepEqual(model.links, [{
    source: "child", target: "other", label: "Shared concern", description: "", sources: []
  }]);
});

test("connection learning notes and references remain separate from topics and short labels", () => {
  const model = parseMarkdown(`${example}
  > Why: First explanation with literal <b>text</b>.
  > Why: A second line.
  > Source: [First reference](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
  > Source: [Second reference](https://example.com/learn?a=1&b=2)
- [First](#first) -> [Second](#second)`);
  assert.equal(model.links[0].label, "Shared concern");
  assert.equal(model.links[0].description, "First explanation with literal <b>text</b>.\nA second line.");
  assert.equal(model.links[0].sources.length, 2);
  assert.equal(model.links[0].sources[1].url, "https://example.com/learn?a=1&b=2");
  assert.deepEqual(model.links[1], {
    source: "first", target: "second", label: "Related topic", description: "", sources: []
  });
  assert.equal(model.nodes.get("other").description, "");
  assert.deepEqual(model.nodes.get("other").sources, []);
});

test("malformed connection notes and unsafe follow-up references fail explicitly", () => {
  for (const source of [
    "# Root {#root}\n## Connections\n  > Why: Orphan.",
    "# Root {#root}\n## Connections\n  > Source: [Orphan](https://example.com)",
    `${example}\n  > Why: `,
    `${example}\n > Why: Wrong indentation.`,
    `${example}\n  > Unknown: Unsupported metadata.`,
    `${example}\n  > Source: [Unsafe](javascript:alert(1))`,
    `${example}\n  > Source: [Unsafe](http://example.com)`,
    `${example}\n  > Source: [Invalid](https://)`,
    `${example}\n  > Source: [Credentials](https://user:password@example.com)`,
    `${example}\n  > Source: malformed`
  ]) assert.throws(() => parseMarkdown(source));
});

test("invalid sources fail explicitly rather than producing a partial map", () => {
  for (const source of [
    "# Missing ID", "# Root {#root}\n- Duplicate {#root}",
    "# Root {#root}\n  - Orphan {#orphan}",
    "# Root {#root}\n - Odd indentation {#odd}",
    example.replace("(#other)", "(#missing)"),
    example.replace("(#other)", "(#child)")
  ]) assert.throws(() => parseMarkdown(source));
});

test("topic explanations and HTTPS references attach to the right topic", () => {
  const model = parseMarkdown(`# Workshop {#root}
> Root explanation.
- First {#first}
  > First explanation.
  > Ask: A discovery question?
  > Source: [Microsoft Learn](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
  - Child {#child}
    > Literal <b>text</b> stays text.
- Second {#second}`);
  assert.equal(model.nodes.get("root").description, "Root explanation.");
  assert.equal(model.nodes.get("first").description, "First explanation.\nAsk: A discovery question?");
  assert.deepEqual(model.nodes.get("first").sources, [{
    label: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra"
  }]);
  assert.equal(model.nodes.get("child").description, "Literal <b>text</b> stays text.");
  assert.equal(model.nodes.get("second").description, "");
  assert.deepEqual(model.nodes.get("second").sources, []);
});

test("talking points attach to their topic without entering explanations or references", () => {
  const model = parseMarkdown(`# Workshop {#root}
> Root explanation.
> Talk: Agree a business outcome.
> Source: [Reference](https://example.com/reference)
> Talk: Confirm an owner.
- First {#first}
  > Talk: Ask about the current control.
  > First explanation.
  - Child {#child}
    > Child explanation.
    > Talk: Literal <b>text</b> stays text.
- Second {#second}`);
  assert.equal(model.nodes.get("root").description, "Root explanation.");
  assert.deepEqual(model.nodes.get("root").talkingPoints, ["Agree a business outcome.", "Confirm an owner."]);
  assert.deepEqual(model.nodes.get("root").sources, [{ label: "Reference", url: "https://example.com/reference" }]);
  assert.equal(model.nodes.get("first").description, "First explanation.");
  assert.deepEqual(model.nodes.get("first").talkingPoints, ["Ask about the current control."]);
  assert.equal(model.nodes.get("child").description, "Child explanation.");
  assert.deepEqual(model.nodes.get("child").talkingPoints, ["Literal <b>text</b> stays text."]);
  assert.deepEqual(model.nodes.get("second").talkingPoints, []);
});

test("empty or misplaced talking points fail explicitly", () => {
  for (const source of [
    "# Root {#root}\n> Talk:",
    "# Root {#root}\n> Talk:   ",
    "# Root {#root}\n- Child {#child}\n  > Talk: ",
    "# Root {#root}\n- Child {#child}\n> Talk: Incorrect indentation."
  ]) assert.throws(() => parseMarkdown(source));
});

test("misplaced details and malformed or unsafe reference URLs fail explicitly", () => {
  for (const source of [
    "> Orphan detail.",
    "# Root {#root}\n- Topic {#topic}\n> Incorrect indentation.",
    "# Root {#root}\n> Source: [Unsafe](javascript:alert(1))",
    "# Root {#root}\n> Source: [Invalid](https://)",
    "# Root {#root}\n> Source: [Credentials](https://user:password@example.com)",
    "# Root {#root}\n> Source: malformed"
  ]) assert.throws(() => parseMarkdown(source));
});

test("collapse and focus exclude hidden topics from layout and cross-links", () => {
  const model = parseMarkdown(example);
  const collapsed = layoutTree(model, model.root, new Set(["first"]));
  assert.equal(collapsed.has("child"), false);
  assert.equal(collapsed.has("other"), true);
  assert.equal(visibleLinks(model, collapsed, "other", true).length, 0);
  const focused = layoutTree(model, "first", new Set());
  assert.deepEqual([...focused.keys()].sort(), ["child", "first"]);
  assert.equal(focused.get("first").x, 0);
});

test("contextual links include incoming and outgoing links; show-all bypasses selection", () => {
  const model = parseMarkdown(example);
  const positions = layoutTree(model, model.root, new Set());
  assert.equal(visibleLinks(model, positions, "child", false).length, 1);
  assert.equal(visibleLinks(model, positions, "other", false).length, 1);
  assert.equal(visibleLinks(model, positions, "root", false).length, 0);
  assert.equal(visibleLinks(model, positions, "root", true).length, 1);
});

test("previous and next follow sibling branch order, skip leaves, and wrap at either end", () => {
  const model = parseMarkdown(`# Root {#root}
- First {#first}
  - Nested A {#nested-a}
    - A leaf {#a-leaf}
  - Skip nested leaf {#nested-leaf}
  - Nested B {#nested-b}
    - B leaf {#b-leaf}
- Skip top-level leaf {#top-leaf}
- Second {#second}
  - Second leaf {#second-leaf}
- Third {#third}
  - Third leaf {#third-leaf}`);
  assert.equal(adjacentBranch(model, "first", 1), "second");
  assert.equal(adjacentBranch(model, "second", 1), "third");
  assert.equal(adjacentBranch(model, "third", 1), "first");
  assert.equal(adjacentBranch(model, "first", -1), "third");
  assert.equal(adjacentBranch(model, "third", -1), "second");
  assert.equal(adjacentBranch(model, "second", -1), "first");
  for (const direction of [-1, 1]) {
    assert.equal(adjacentBranch(model, "nested-a", direction), "nested-b");
    assert.equal(adjacentBranch(model, "nested-b", direction), "nested-a");
  }
});

test("branch stepping has no destination for the whole map, leaves, or a sole sibling branch", () => {
  const model = parseMarkdown("# Root {#root}\n- Only branch {#only}\n  - Child {#child}\n- Leaf {#leaf}");
  for (const id of ["root", "only", "child", "leaf"]) {
    for (const direction of [-1, 1]) assert.equal(adjacentBranch(model, id, direction), null);
  }
  assert.throws(() => adjacentBranch(model, "missing", 1), /Unknown topic/);
  assert.throws(() => adjacentBranch(model, "only", 0), /direction/);
});

test("branch relationships never draw duplicate cross-links in either direction or layout", () => {
  const model = parseMarkdown(`# Root {#root}
- First {#first}
  - Child {#child}
    - Grandchild {#grandchild}
  - Sibling {#sibling}
- Second {#second}
  - Other {#other}
## Connections
- [Root](#root) -> [First](#first)
- [First](#first) -> [Child](#child)
- [Child](#child) -> [First](#first)
- [Root](#root) -> [Grandchild](#grandchild)
- [Grandchild](#grandchild) -> [Root](#root)
- [Child](#child) -> [Other](#other)
- [Child](#child) -> [Sibling](#sibling)`);
  const pairs = links => links.map(link => `${link.source}->${link.target}`);
  for (const mode of ["horizontal", "radial"]) {
    const positions = layoutTree(model, model.root, new Set(), mode);
    assert.deepEqual(pairs(visibleLinks(model, positions, "root", true)), ["child->other", "child->sibling"]);
    assert.deepEqual(visibleLinks(model, positions, "root", false), []);
    assert.deepEqual(visibleLinks(model, positions, "first", false), []);
    assert.deepEqual(pairs(visibleLinks(model, positions, "child", false)), ["child->other", "child->sibling"]);
    const focused = layoutTree(model, "first", new Set(), mode);
    assert.deepEqual(pairs(visibleLinks(model, focused, "child", true)), ["child->sibling"]);
    const folded = layoutTree(model, model.root, new Set(["first"]), mode);
    assert.deepEqual(visibleLinks(model, folded, "root", true), []);
  }
});

test("revealing hidden connected topics opens ancestors and exits incompatible focus", () => {
  const model = parseMarkdown(example);
  const folded = new Set(["root", "first", "second"]);
  const focus = revealTopic(model, "other", folded, "first");
  assert.equal(focus, "root");
  assert.equal(folded.has("root"), false);
  assert.equal(folded.has("second"), false);
  assert.equal(folded.has("first"), true);
  assert.equal(revealTopic(model, "other", folded, "second"), "second");
});

function assertNoCardOverlaps(model, positions) {
  const cards = [...positions].map(([id, point]) => ({
    id, ...point, ...nodeCard(model.nodes.get(id).title)
  }));
  for (const [index, a] of cards.entries()) {
    assert.ok(Number.isFinite(a.x) && Number.isFinite(a.y), `Invalid position: ${a.id}`);
    for (const b of cards.slice(index + 1)) {
      const separate = a.x + a.width <= b.x || b.x + b.width <= a.x ||
        a.y + a.height / 2 <= b.y - b.height / 2 ||
        b.y + b.height / 2 <= a.y - a.height / 2;
      assert.ok(separate, `Overlapping cards: ${a.id}, ${b.id}`);
    }
  }
}

test("balanced tree keeps ordered branches on stable sides with clear hierarchy connectors", async () => {
  for (const filename of ["mindmap.md", "mindmap.ja.md"]) {
    const model = parseMarkdown(await readFile(new URL(`./${filename}`, import.meta.url), "utf8"));
    const branches = model.nodes.get(model.root).children;
    const folded = new Set([...model.nodes.values()].filter(node => node.parent && node.children.length).map(node => node.id));
    const overview = layoutTree(model, model.root, folded, "balanced");
    const sides = branches.map(id => overview.get(id).side);
    assert.ok(sides.includes(-1) && sides.includes(1));
    folded.delete("identity-access");
    folded.delete("business-continuity");
    const expanded = layoutTree(model, model.root, folded, "balanced");
    assert.deepEqual(branches.map(id => expanded.get(id).side), sides);
    for (const positions of [overview, expanded, layoutTree(model, model.root, new Set(), "balanced")]) {
      assert.deepEqual(positions.get(model.root), { x: 0, y: 0, branch: -1, depth: 0, side: 0 });
      assertNoCardOverlaps(model, positions);
      for (const [id, point] of positions) {
        const node = model.nodes.get(id), parent = positions.get(node.parent);
        if (!parent) continue;
        const sourceCard = nodeCard(model.nodes.get(node.parent).title), card = nodeCard(node.title);
        assert.equal(point.x, point.side * point.depth * 350);
        if (parent.depth) assert.equal(point.side, parent.side);
        const path = balancedConnector(parent, point, sourceCard, card, point.side);
        const [x0, y0, x1, y1, x2, y2, x3, y3] = path.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
        for (const [otherId, other] of positions) {
          if (otherId === id || otherId === node.parent) continue;
          const otherCard = nodeCard(model.nodes.get(otherId).title);
          for (let i = 1; i < 80; i++) {
            const t = i / 80, u = 1 - t;
            const x = u ** 3 * x0 + 3 * u ** 2 * t * x1 + 3 * u * t ** 2 * x2 + t ** 3 * x3;
            const y = u ** 3 * y0 + 3 * u ** 2 * t * y1 + 3 * u * t ** 2 * y2 + t ** 3 * y3;
            assert.ok(x <= other.x || x >= other.x + otherCard.width ||
              y <= other.y - otherCard.height / 2 || y >= other.y + otherCard.height / 2,
            `${filename}: ${node.parent} -> ${id} intersects ${otherId}`);
          }
        }
      }
    }
    const focus = layoutTree(model, "identity-access", new Set(), "balanced");
    assertNoCardOverlaps(model, focus);
    const original = layoutTree(model, model.root, folded, "balanced");
    const moved = layoutTree(model, model.root, folded, "balanced", new Map([["identity-access", { x: 30, y: -20 }]]));
    assert.equal(moved.get("identity-access").x, original.get("identity-access").x + 30);
    assert.equal(moved.get("identity-access").y, original.get("identity-access").y - 20);
  }
});

test("balanced tree handles folded roots, single branches and tall cards", () => {
  const model = parseMarkdown("# Root {#root}\n- One {#one}\n  - Short {#short}\n  - " +
    `${"Long label ".repeat(80)}{#tall}\n- Two {#two}`);
  const folded = layoutTree(model, model.root, new Set(["root"]), "balanced");
  assert.deepEqual([...folded.keys()], ["root"]);
  const positions = layoutTree(model, model.root, new Set(), "balanced");
  assertNoCardOverlaps(model, positions);
  const one = layoutTree(model, "one", new Set(["one"]), "balanced");
  assert.deepEqual([...one.keys()], ["one"]);
});

function assertRelationshipCurves(model, view) {
  for (const edge of view.edges) {
    const source = view.positions.get(edge.source), target = view.positions.get(edge.target);
    const sourceCard = nodeCard(model.nodes.get(edge.source).title), targetCard = nodeCard(model.nodes.get(edge.target).title);
    const path = curvedConnector(source, target, sourceCard, targetCard);
    assert.ok(path.includes(" Q"), "Relationship connectors must be curves");
    const values = path.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
    assert.ok(values.every(Number.isFinite));
    const [sx, sy, cx, cy, ex, ey] = values;
    assert.deepEqual({ x: sx, y: sy }, cardAnchor(source, target, sourceCard));
    assert.deepEqual({ x: ex, y: ey }, cardAnchor(target, source, targetCard));
    assert.ok(Math.abs((cx - sx) * (ey - sy) - (cy - sy) * (ex - sx)) > 1, "The curve must visibly bow, not form a straight segment");
  }
}

test("centered relationships include direct cross-links and ancestor context without changing hierarchy or main layout", () => {
  const model = parseMarkdown(`${example}
- [Other](#other) -> [First](#first) : Incoming relationship
  > Why: An incoming explanation.
  > Source: [Follow-up](https://example.com/incoming)
- [First](#first) -> [Other](#other) : Outgoing relationship
- [First](#first) -> [Other](#other) : Another explanation for the same pair
- [First](#first) -> [Child](#child) : Duplicate hierarchy
- [Child](#child) -> [Root](#root) : Duplicate indirect ancestry`);
  const original = structuredClone(model);
  const folded = new Set(["first", "second"]);
  const positions = layoutTree(model, "first", folded);
  const before = structuredClone(positions);
  const view = relationshipView(model, "first");
  assert.deepEqual([...positions.keys()], ["first"]);
  assert.deepEqual([...view.nodes.keys()], ["first", "root", "child", "other", "second"]);
  assert.equal(view.edges.length, 5);
  assert.equal(view.directEdges.length, 3);
  assert.deepEqual(view.directEdges.filter(edge => edge.kind === "hierarchy").map(edge => [edge.source, edge.target]),
    [["root", "first"], ["first", "child"]]);
  assert.ok(!view.edges.some(edge => edge.source === "child" && edge.target === "other"));
  const cross = view.directEdges.find(edge => edge.kind === "cross-link");
  assert.equal(cross.source, "other");
  assert.equal(cross.target, "first");
  assert.deepEqual(cross.links, model.links.slice(1, 4));
  assert.equal(cross.links[0].description, "An incoming explanation.");
  assert.equal(cross.links[0].sources[0].url, "https://example.com/incoming");
  assert.equal(view.positions.get("first").x, 0);
  assert.equal(view.positions.get("first").y, 0);
  assert.deepEqual([...relationshipView(model, "other").nodes.keys()], ["other", "second", "child", "first", "root"]);
  assert.deepEqual(model, original);
  assert.deepEqual(positions, before);
  assert.deepEqual(folded, new Set(["first", "second"]));
  assertNoCardOverlaps(model, view.positions);
});

test("centered relationships handle roots, leaves, isolation, and unknown topics", () => {
  const model = parseMarkdown(example);
  const root = relationshipView(model, "root");
  assert.deepEqual([...root.nodes.keys()], ["root", "first", "second"]);
  assert.equal(root.directEdges.length, 2);
  const leaf = relationshipView(model, "child");
  assert.deepEqual([...leaf.nodes.keys()], ["child", "first", "other", "root", "second"]);
  assert.equal(leaf.directEdges[0].source, "first");
  assert.equal(leaf.directEdges[1].source, "child");
  assert.deepEqual(leaf.distances, new Map([["child", 0], ["first", 1], ["other", 1], ["root", 2], ["second", 2]]));
  const isolated = relationshipView(parseMarkdown("# Alone {#alone}"), "alone");
  assert.equal(isolated.nodes.size, 1);
  assert.equal(isolated.edges.length, 0);
  assert.deepEqual(isolated.distances, new Map([["alone", 0]]));
  assert.equal(isolated.positions.get("alone").x, 0);
  assert.equal(isolated.positions.get("alone").y, 0);
  assert.throws(() => relationshipView(model, "missing"), /Unknown topic/);
});

test("ancestors and immediate children do not seed descendant or cross-link expansion", () => {
  const model = parseMarkdown(`# Root {#root}
- A {#a}
  - B {#b}
    - Center {#c}
      - D {#d}
- E {#e}
  - F {#f}
    - G {#g}
## Connections
- [D](#d) -> [G](#g) : A child's cross-link
- [A](#a) -> [G](#g) : An ancestor's cross-link`);
  const view = relationshipView(model, "c");
  assert.deepEqual([...view.nodes.keys()], ["c", "b", "d", "a", "root"]);
  assert.equal(view.edges.length, 4);
  assert.deepEqual(Object.fromEntries(view.distances), { c: 0, b: 1, d: 1, a: 2, root: 3 });
  assert.ok(!view.nodes.has("g"));
  const reverse = relationshipView(model, "g");
  assert.equal(reverse.distances.get("d"), 1);
  assert.equal(reverse.distances.get("c"), 2);
  assert.deepEqual(new Set(reverse.nodes.keys()), new Set(model.nodes.keys()));
  assert.equal(reverse.edges.find(edge => edge.kind === "cross-link").source, "d");
  for (const [id, point] of view.positions) assert.equal(point.depth, view.distances.get(id));
});

const scopedRelationships = `# Root {#root}
- Center parent {#center-parent}
  - Center {#center}
    - Direct child {#child}
      - Grandchild {#grandchild}
- Peer ancestor {#peer-ancestor}
  - Peer {#peer}
    - Peer child {#peer-child}
  - Peer sibling {#peer-sibling}
- Far ancestor {#far-ancestor}
  - Far parent {#far-parent}
    - Far peer {#far}
      - Far child {#far-child}
- Loop topic {#loop}
  - Loop child {#loop-child}
- Unrelated branch {#unrelated}
  - Unrelated child {#unrelated-child}
## Connections
- [Center](#center) -> [Peer](#peer) : Outgoing
- [Far](#far) -> [Peer](#peer) : Incoming chain
- [Far](#far) -> [Loop](#loop) : Continue chain
- [Loop](#loop) -> [Center](#center) : Close cycle`;

test("direct cross-links include ancestors but exclude transitive neighbors, related children, and siblings", () => {
  const model = parseMarkdown(scopedRelationships);
  const view = relationshipView(model, "center");
  assert.deepEqual(new Set(view.nodes.keys()), new Set([
    "center", "child", "center-parent", "root", "peer", "peer-ancestor", "loop"
  ]));
  assert.equal(view.edges.length, 8);
  assert.equal(view.directEdges.length, 4);
  assert.ok(!view.nodes.has("far"));
  assert.ok(!view.nodes.has("far-parent"));
  assert.ok(!view.nodes.has("far-ancestor"));
  assert.ok(view.edges.filter(edge => edge.kind === "cross-link").every(edge =>
    edge.source === "center" || edge.target === "center"));
  assertNoCardOverlaps(model, view.positions);
  const recentered = relationshipView(model, "peer");
  assert.ok(recentered.nodes.has("peer-child"));
  assert.ok(recentered.nodes.has("far"));
  assert.ok(recentered.nodes.has("far-parent"));
  assert.ok(recentered.nodes.has("far-ancestor"));
  assert.equal(recentered.edges.find(edge => edge.links.some(link => link.label === "Incoming chain")).source, "far");
  for (const id of ["child", "grandchild", "peer-sibling", "far-child", "loop", "loop-child", "unrelated"]) {
    assert.ok(!recentered.nodes.has(id), `Unexpected subtree expansion: ${id}`);
  }
});

test("neighbors do not expose cross-links to deeper descendants or other displayed neighbors", () => {
  const model = parseMarkdown(`${scopedRelationships}
- [Peer](#peer) -> [Grandchild](#grandchild) : Related through a neighbor
- [Peer](#peer) -> [Loop](#loop) : Between displayed neighbors`);
  const view = relationshipView(model, "center");
  assert.ok(!view.nodes.has("grandchild"));
  assert.ok(view.nodes.has("peer"));
  assert.ok(view.nodes.has("loop"));
  assert.ok(!view.edges.some(edge => edge.source === "peer" && edge.target === "loop"));
  assert.ok(!view.nodes.has("peer-child"));
  const recentered = relationshipView(model, "peer");
  assert.ok(recentered.nodes.has("grandchild"));
  assert.ok(recentered.nodes.has("child"));
  assert.ok(recentered.edges.some(edge => edge.source === "peer" && edge.target === "loop"));
});

test("ancestor context has no depth limit without opening an ancestor's other children", () => {
  const source = "# Root {#root}\n" +
    Array.from({ length: 8 }, (_, i) => `${"  ".repeat(i)}- Ancestor ${i} {#level-${i}}`).join("\n") +
    "\n- Other branch {#other}\n  - Other leaf {#other-leaf}";
  const model = parseMarkdown(source);
  const view = relationshipView(model, "level-7");
  assert.equal(view.nodes.size, 9);
  assert.equal(view.distances.get("root"), 8);
  assert.ok(!view.nodes.has("other"));
  assert.ok(!view.nodes.has("other-leaf"));
});

test("relationship traversal excludes disconnected components", () => {
  const model = parseMarkdown(example);
  const island = parseMarkdown("# Island {#island}\n- Isolated child {#island-child}");
  const combined = { ...model, nodes: new Map([...model.nodes, ...island.nodes]) };
  assert.deepEqual(new Set(relationshipView(combined, "child").nodes.keys()), new Set(model.nodes.keys()));
  const view = relationshipView(combined, "island-child");
  assert.deepEqual([...view.nodes.keys()], ["island-child", "island"]);
  assert.deepEqual(view.edges, [{ source: "island", target: "island-child", kind: "hierarchy", links: [] }]);
});

test("sparse relationship paths spread in two dimensions instead of collapsing onto a line", async () => {
  const chain = parseMarkdown("# Root {#root}\n- Parent {#parent}\n  - Leaf {#leaf}");
  const pair = parseMarkdown("# Root {#root}\n- First {#first}\n- Second {#second}");
  const authored = parseMarkdown(await readFile(new URL("./mindmap.md", import.meta.url), "utf8"));
  for (const [model, id] of [
    [chain, "parent"], [chain, "leaf"],
    [pair, "root"], [authored, "defender-identity"]
  ]) {
    const view = relationshipView(model, id);
    const points = [...view.positions.values()];
    const width = Math.max(...points.map(point => point.x)) - Math.min(...points.map(point => point.x));
    const height = Math.max(...points.map(point => point.y)) - Math.min(...points.map(point => point.y));
    assert.ok(Math.min(width, height) >= Math.max(width, height) * .3, `${id}: paths should use both axes`);
    const area = Math.max(...points.flatMap(a => points.map(b => Math.abs(a.x * b.y - a.y * b.x))));
    assert.ok(area > nodeCard(model.nodes.get(id).title).width * 58, `${id}: a diagonal line is still linear`);
    assert.equal(view.positions.get(id).x, 0);
    assert.equal(view.positions.get(id).y, 0);
    assert.deepEqual(relationshipView(model, id).positions, view.positions);
    assertNoCardOverlaps(model, view.positions);
    assertRelationshipCurves(model, view);
  }
});

test("dense relationship hubs lay out deterministically around a fixed center without card overlaps", async () => {
  const peers = Array.from({ length: 50 }, (_, i) => `peer-${i}`);
  const dense = parseMarkdown("# Dense relationships {#root}\n- Center topic {#hub}\n  - Owned child {#owned}\n- Remote branch {#remote}\n" +
    peers.map(id => `  - A long relationship label that wraps across multiple lines ${id} {#${id}}`).join("\n") +
    "\n## Connections\n" + peers.map(id => `- [Hub](#hub) -> [Peer](#${id})`).join("\n"));
  const denseView = relationshipView(dense, "hub");
  assert.equal(denseView.nodes.size, 54);
  assert.equal(denseView.directEdges.length, 52);
  assert.equal(denseView.nodes.has("remote"), true);
  assert.equal(denseView.distances.get("remote"), 2);
  const authored = parseMarkdown(await readFile(new URL("./mindmap.md", import.meta.url), "utf8"));
  for (const [model, id] of [[dense, "hub"], ...[authored.root, "business-continuity", "mdca", "mdc", "entra-internet-access", "agent-id", "api-management", "sentinel"].map(id => [authored, id])]) {
    const view = relationshipView(model, id);
    assert.deepEqual(relationshipView(model, id).positions, view.positions);
    assert.equal(view.positions.get(id).x, 0);
    assert.equal(view.positions.get(id).y, 0);
    assertNoCardOverlaps(model, view.positions);
    assertRelationshipCurves(model, view);
    const expected = new Set([id, ...model.nodes.get(id).children]);
    if (model.nodes.get(id).parent) expected.add(model.nodes.get(id).parent);
    for (const link of model.links) {
      if (link.source === id) expected.add(link.target);
      if (link.target === id) expected.add(link.source);
    }
    assert.equal(view.directEdges.length, expected.size - 1);
    for (const neighbor of expected) assert.equal(view.distances.get(neighbor), neighbor === id ? 0 : 1);
    const hierarchyEdges = [...model.nodes.values()].filter(node =>
      node.parent && view.nodes.has(node.id) && view.nodes.has(node.parent));
    assert.equal(view.edges.filter(edge => edge.kind === "hierarchy").length, hierarchyEdges.length);
    const displayedLinks = view.edges.flatMap(edge => edge.links);
    const scopedLinks = model.links.filter(link => link.source === id || link.target === id);
    assert.equal(displayedLinks.length, scopedLinks.length);
    for (const link of scopedLinks) assert.ok(displayedLinks.includes(link));
  }
});

test("radial layouts avoid card overlap for dense, unbalanced and single-branch trees", async () => {
  const dense = "# Dense map {#root}\n" + Array.from({ length: 60 }, (_, i) =>
    `- A long product label that wraps across multiple lines for readability ${i} {#topic-${i}}`).join("\n");
  const unbalanced = "# Unbalanced map {#root}\n- Large branch {#large}\n" +
    Array.from({ length: 40 }, (_, i) => `  - Child ${i} {#child-${i}}`).join("\n") +
    "\n- Small branch {#small}\n  - One child {#one}";
  for (const source of [
    "# Only root {#root}",
    "# Chain {#root}\n- First {#first}\n  - Second {#second}\n    - Third {#third}",
    dense, unbalanced,
    await readFile(new URL("./mindmap.md", import.meta.url), "utf8")
  ]) {
    const model = parseMarkdown(source);
    const positions = layoutTree(model, model.root, new Set(), "radial");
    assert.equal(positions.size, model.nodes.size);
    assert.equal(positions.get(model.root).x, 0);
    assert.equal(positions.get(model.root).y, 0);
    assertNoCardOverlaps(model, positions);
  }
});

function assertClearHierarchyEdges(model, positions) {
  const cards = [...positions].map(([id, point]) => ({ id, point, ...nodeCard(model.nodes.get(id).title) }));
  for (const [id, point] of positions) {
    const node = model.nodes.get(id), parent = positions.get(node.parent);
    if (!parent) continue;
    const sourceCard = nodeCard(model.nodes.get(node.parent).title), targetCard = nodeCard(node.title);
    const obstacles = cards.filter(card => card.id !== id && card.id !== node.parent);
    const path = hierarchyConnector(parent, point, sourceCard, targetCard, obstacles);
    const numbers = path.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/gi).map(Number);
    const coordinates = [];
    for (let i = 0; i < numbers.length; i += 2) coordinates.push({ x: numbers[i], y: numbers[i + 1] });
    assert.deepEqual(coordinates[0], cardAnchor(parent, point, sourceCard));
    assert.deepEqual(coordinates.at(-1), cardAnchor(point, parent, targetCard));
    for (const card of obstacles) {
      for (let i = 0; i <= 500; i++) {
        const t = i / 500;
        let x, y;
        if (path.includes(" Q")) {
          const [a, b, c] = coordinates, u = 1 - t;
          x = u * u * a.x + 2 * u * t * b.x + t * t * c.x;
          y = u * u * a.y + 2 * u * t * b.y + t * t * c.y;
        } else {
          const step = Math.min(coordinates.length - 2, Math.floor(t * (coordinates.length - 1)));
          const fraction = t * (coordinates.length - 1) - step;
          const a = coordinates[step], b = coordinates[step + 1];
          x = a.x + (b.x - a.x) * fraction;
          y = a.y + (b.y - a.y) * fraction;
        }
        assert.ok(x <= card.point.x || x >= card.point.x + card.width ||
          y <= card.point.y - card.height / 2 || y >= card.point.y + card.height / 2,
        `${node.parent} -> ${id} is obscured by ${card.id}`);
      }
    }
  }
}

test("radial hierarchy connectors remain visible around sibling cards", async () => {
  for (const filename of ["mindmap.md", "mindmap.ja.md"]) {
    const model = parseMarkdown(await readFile(new URL(`./${filename}`, import.meta.url), "utf8"));
    const folded = new Set([...model.nodes.values()].filter(node =>
      node.parent && node.children.length && node.id !== "identity-access").map(node => node.id));
    const positions = layoutTree(model, model.root, folded, "radial");
    assert.equal(model.nodes.get("strong-authentication").parent, "identity-access");
    assert.equal(model.nodes.get("conditional-access").parent, "identity-access");
    assertNoCardOverlaps(model, positions);
    assertClearHierarchyEdges(model, positions);
  }
});

test("spaced orbit uses the full overview and separates expanded branches", async () => {
  for (const filename of ["mindmap.md", "mindmap.ja.md"]) {
    const model = parseMarkdown(await readFile(new URL(`./${filename}`, import.meta.url), "utf8"));
    const branches = model.nodes.get(model.root).children;
    const folded = new Set([...model.nodes.values()].filter(node => node.parent && node.children.length).map(node => node.id));
    const overview = layoutTree(model, model.root, folded, "orbit");
    const points = branches.map(id => overview.get(id));
    assert.equal(points.filter(point => point.x < 0).length, 4);
    assert.equal(points.filter(point => point.x > 0).length, 4);
    assert.equal(points.filter(point => point.y < 0).length, 4);
    assert.equal(points.filter(point => point.y > 0).length, 4);
    const radii = points.map(point => Math.hypot(point.x / 2, point.y));
    assert.ok(Math.max(...radii) - Math.min(...radii) < 1e-8);
    const states = [new Set(folded)];
    folded.delete("identity-access");
    states.push(new Set(folded));
    folded.delete("business-continuity");
    states.push(new Set(folded), new Set());
    for (const state of states) {
      const positions = layoutTree(model, model.root, state, "orbit");
      assert.deepEqual(layoutTree(model, model.root, state, "orbit"), positions);
      assert.equal(positions.size, layoutTree(model, model.root, state, "balanced").size);
      assertNoCardOverlaps(model, positions);
      for (const [id, point] of positions) {
        const parent = positions.get(model.nodes.get(id).parent);
        if (parent) assert.ok(Math.hypot(point.x / 2, point.y) > Math.hypot(parent.x / 2, parent.y));
      }
      if (state.size) assertClearHierarchyEdges(model, positions);
      const boundsArea = layout => {
        const cards = [...layout].map(([id, point]) => ({ point, ...nodeCard(model.nodes.get(id).title) }));
        return (Math.max(...cards.map(c => c.point.x + c.width)) - Math.min(...cards.map(c => c.point.x))) *
          (Math.max(...cards.map(c => c.point.y + c.height / 2)) - Math.min(...cards.map(c => c.point.y - c.height / 2)));
      };
      assert.ok(boundsArea(positions) < boundsArea(layoutTree(model, model.root, state, "balanced")),
        `${filename}: orbit should use a smaller bounding area than balanced for this state`);
    }
    const focus = layoutTree(model, "identity-access", new Set(), "orbit");
    assertNoCardOverlaps(model, focus);
    const moved = layoutTree(model, model.root, folded, "orbit", new Map([["identity-access", { x: 42, y: -7 }]]));
    const original = layoutTree(model, model.root, folded, "orbit");
    assert.equal(moved.get("identity-access").x, original.get("identity-access").x + 42);
    assert.equal(moved.get("identity-access").y, original.get("identity-access").y - 7);
    assert.deepEqual([...layoutTree(model, model.root, new Set([model.root]), "orbit").keys()], [model.root]);
  }
});

test("spaced orbit separates single branches, dense siblings and tall cards", () => {
  for (const source of [
    "# Root {#root}\n- First {#first}\n  - Second {#second}\n    - Third {#third}",
    "# Root {#root}\n" + Array.from({ length: 60 }, (_, i) =>
      `- ${"Long label ".repeat(i === 0 ? 80 : 3)}${i} {#topic-${i}}`).join("\n")
  ]) {
    const model = parseMarkdown(source);
    const positions = layoutTree(model, model.root, new Set(), "orbit");
    assert.equal(positions.size, model.nodes.size);
    assertNoCardOverlaps(model, positions);
  }
});

test("radial hierarchy routing avoids several manually positioned cards", () => {
  const model = parseMarkdown("# Root {#root}\n- First {#first}\n- Second {#second}\n- Third {#third}\n- Fourth {#fourth}");
  const card = nodeCard("Root");
  const positions = new Map([
    ["root", { x: 0, y: 0 }], ["first", { x: 900, y: 0 }],
    ["second", { x: 300, y: 0 }], ["third", { x: 600, y: 40 }], ["fourth", { x: 600, y: -70 }]
  ]);
  const obstacles = [...positions].filter(([id]) => id !== "root" && id !== "first")
    .map(([id, point]) => ({ id, point, ...nodeCard(model.nodes.get(id).title) }));
  const path = hierarchyConnector(positions.get("root"), positions.get("first"), card, card, obstacles);
  assert.ok(path.includes(" L"), "The obstructed connector must be rerouted");
  assertClearHierarchyEdges(model, positions);
});

test("radial layout surrounds the center and preserves branch colors and navigation state", () => {
  const model = parseMarkdown("# Radial map {#root}\n" +
    Array.from({ length: 8 }, (_, i) => `- Branch ${i} {#branch-${i}}\n  - Leaf ${i} {#leaf-${i}}`).join("\n"));
  const folded = new Set(model.nodes.get(model.root).children);
  const horizontal = layoutTree(model, model.root, folded);
  const radial = layoutTree(model, model.root, folded, "radial");
  assert.deepEqual([...radial.keys()], [...horizontal.keys()]);
  assert.ok([...radial.values()].some(p => p.x < 0));
  assert.ok([...radial.values()].some(p => p.x > 0));
  assert.ok([...radial.values()].some(p => p.y < 0));
  assert.ok([...radial.values()].some(p => p.y > 0));
  for (const [id, point] of radial) assert.equal(point.branch, horizontal.get(id).branch);
  assert.equal(folded.size, model.nodes.get(model.root).children.length);
  const focused = layoutTree(model, "branch-0", folded, "radial");
  assert.deepEqual([...focused.keys()], ["branch-0"]);
  folded.delete("branch-0");
  const opened = layoutTree(model, "branch-0", folded, "radial");
  assert.deepEqual([...opened.keys()].sort(), ["branch-0", "leaf-0"]);
  assertNoCardOverlaps(model, opened);
});

test("organic radial placement is stable without snapping siblings to a common ring", () => {
  const model = parseMarkdown("# Radial map {#root}\n" +
    Array.from({ length: 8 }, (_, i) => `- Branch ${i} {#branch-${i}}`).join("\n"));
  const positions = layoutTree(model, model.root, new Set(), "radial");
  assert.deepEqual(layoutTree(model, model.root, new Set(), "radial"), positions);
  const radii = model.nodes.get(model.root).children.map(id => {
    const point = positions.get(id);
    return Math.hypot(point.x, point.y);
  });
  assert.ok(Math.max(...radii) - Math.min(...radii) > 40, "Siblings should have visibly different distances");
  assertNoCardOverlaps(model, positions);
});

test("the full radial workshop map packs cards without oversized empty rings", async () => {
  const model = parseMarkdown(await readFile(new URL("./mindmap.md", import.meta.url), "utf8"));
  const positions = layoutTree(model, model.root, new Set(), "radial");
  const cards = [...positions].map(([id, point]) => ({ ...point, ...nodeCard(model.nodes.get(id).title) }));
  const width = Math.max(...cards.map(card => card.x + card.width)) - Math.min(...cards.map(card => card.x));
  const height = Math.max(...cards.map(card => card.y + card.height / 2)) -
    Math.min(...cards.map(card => card.y - card.height / 2));
  const cardArea = cards.reduce((sum, card) => sum + card.width * card.height, 0);
  assert.ok(width * height < cardArea * 4.5, "Cards should occupy at least 22% of full-map bounds");
  assertNoCardOverlaps(model, positions);
});

test("manual positions survive visibility changes, leave structure intact and reset exactly", () => {
  const model = parseMarkdown(example);
  for (const mode of ["horizontal", "radial"]) {
    const adjustments = new Map([["first", { x: -180, y: 80 }], ["child", { x: 90, y: -120 }]]);
    const original = layoutTree(model, model.root, new Set(), mode);
    const moved = layoutTree(model, model.root, new Set(), mode, adjustments);
    assert.equal(moved.get("first").x, original.get("first").x - 180);
    assert.equal(moved.get("child").y, original.get("child").y - 120);
    assert.deepEqual(moved.get("other"), original.get("other"));
    assert.equal(model.nodes.get("child").parent, "first");
    assert.equal(visibleLinks(model, moved, "child", true).length, 1);
    const folded = new Set(["first"]);
    assert.equal(layoutTree(model, model.root, folded, mode, adjustments).has("child"), false);
    folded.delete("first");
    assert.deepEqual(layoutTree(model, model.root, folded, mode, adjustments), moved);
    const focused = layoutTree(model, "first", folded, mode, adjustments);
    assert.equal(focused.get("first").x, -180);
    assert.equal(focused.get("first").y, 80);
    assert.deepEqual(adjustments.get("child"), { x: 90, y: -120 });
    adjustments.clear();
    assert.deepEqual(layoutTree(model, model.root, folded, mode, adjustments), original);
  }
});

test("radial cross-link reveal opens hidden endpoints and leaves incompatible focus", () => {
  const model = parseMarkdown(example);
  const folded = new Set(["second"]);
  const focused = layoutTree(model, "first", folded, "radial");
  assert.equal(visibleLinks(model, focused, "child", true).length, 0);
  const focus = revealTopic(model, "other", folded, "first");
  const revealed = layoutTree(model, focus, folded, "radial");
  assert.equal(focus, model.root);
  assert.equal(visibleLinks(model, revealed, "other", false).length, 1);
  assertNoCardOverlaps(model, revealed);
});

test("radial connector anchors meet the card edge on the side facing the target", () => {
  const card = nodeCard("A multiline label for a product with a descriptive name");
  const point = { x: 10, y: 20 };
  for (const [dx, dy] of [[400, 0], [-400, 0], [0, 400], [0, -400], [-300, 400]]) {
    const anchor = cardAnchor(point, { x: point.x + dx, y: point.y + dy }, card);
    const offsetX = anchor.x - point.x - card.width / 2;
    const offsetY = anchor.y - point.y;
    assert.ok(Math.abs(offsetX) <= card.width / 2 + 1e-8);
    assert.ok(Math.abs(offsetY) <= card.height / 2 + 1e-8);
    assert.ok(Math.abs(Math.max(Math.abs(offsetX) / (card.width / 2),
      Math.abs(offsetY) / (card.height / 2)) - 1) < 1e-8, "Anchor must be on the border");
    assert.ok(offsetX * dx + offsetY * dy > 0, "Anchor must face the target");
  }
});

test("the workshop map provides explanations and lays out all linked topics", async () => {
  const model = parseMarkdown(await readFile(new URL("./mindmap.md", import.meta.url), "utf8"));
  for (const node of model.nodes.values()) {
    assert.ok(node.description.trim(), `Missing explanation: ${node.id}`);
    assert.ok(node.sources.some(source => new URL(source.url).hostname.endsWith(".microsoft.com")),
      `Missing Microsoft follow-up reading: ${node.id}`);
    if (node.summary) {
      assert.ok(node.summary.message.trim(), `Missing slide message: ${node.id}`);
      assert.ok(node.summary.points.length >= 2, `Missing factual points: ${node.id}`);
    } else assert.ok(node.talkingPoints.length >= 2, `Missing main talking points: ${node.id}`);
    for (const point of node.talkingPoints) {
      assert.ok(point.trim(), `Empty talking point: ${node.id}`);
      assert.ok(!node.description.includes(point), `Talking point leaked into explanation: ${node.id}`);
    }
    for (const link of model.links) {
      assert.ok(link.description.trim(), `Missing relationship explanation: ${link.source} -> ${link.target}`);
      assert.ok(link.sources.some(source => new URL(source.url).hostname.endsWith(".microsoft.com")),
        `Missing relationship reading: ${link.source} -> ${link.target}`);
    }
  }
  const layout = layoutTree(model, model.root, new Set());
  assert.equal(layout.size, model.nodes.size);
  assert.equal(visibleLinks(model, layout, model.root, true).length, model.links.length);
  const relationships = model.links.map(link => `${link.source}->${link.target}`);
  assert.equal(new Set(relationships).size, relationships.length, "Duplicate directed cross-links");
  const leaves = [...model.nodes.values()].filter(node => !node.children.length);
  assert.equal(new Set(leaves.map(node => layout.get(node.id).y)).size, leaves.length);
});
