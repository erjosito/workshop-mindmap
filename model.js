export const presentationFlows = [
  {
    id: "security", title: "Security concepts · 60 minutes", minutes: 60,
    steps: [
      ["security-resiliency", 3], ["identity-access", 3], ["strong-authentication", 3],
      ["conditional-access", 3], ["least-privilege", 3], ["data-protection", 3],
      ["classification", 3], ["sensitivity-labels", 3], ["data-leakage", 3],
      ["threat-protection", 3], ["endpoints", 3], ["cloud-app-security", 3],
      ["cloud-posture", 3], ["mdc", 3], ["security-operations", 3],
      ["correlate-attacks", 3], ["siem-hunting", 3], ["governance-compliance", 3],
      ["business-continuity", 3], ["cyber-recovery", 3]
    ]
  },
  {
    id: "ai-governance", title: "AI governance · 120 minutes", minutes: 120,
    steps: [
      ["ai-governance", 3], ["governance-lifecycle", 3], ["policy-enforcement", 3],
      ["regulations", 3], ["gdpr", 3], ["eu-ai-act", 3], ["compliance-manager", 3],
      ["data-governance", 3], ["unified-catalog", 3], ["shadow-ai", 3],
      ["discover-ai-use", 3], ["ai-traffic-inspection", 3], ["govern-ai-access", 3],
      ["shadow-agent-discovery", 3], ["agent-inventory-governance", 3], ["agent-365", 3],
      ["copilot-readiness", 3], ["ai-data-exposure", 3], ["access", 3],
      ["classification", 3], ["sensitivity-labels", 3], ["data-leakage", 3],
      ["ai-content-lifecycle", 3], ["ai-apps", 3], ["llm-selection", 3],
      ["foundry", 3], ["copilot-studio", 3], ["agent-evaluations", 3],
      ["foundry-evaluations", 3], ["guardrails", 3], ["prompt-injection", 3],
      ["harmful-content", 3], ["tool-approvals", 3], ["agent-identity", 3],
      ["agent-id", 3], ["ai-gateway", 3], ["api-management", 3],
      ["selective-throttling", 3], ["ai-observability", 3], ["ai-threat-detection", 3]
    ]
  }
];

export function validatePresentationFlows(model) {
  for (const flow of presentationFlows) {
    const ids = new Set();
    let total = 0;
    for (const [id, minutes] of flow.steps) {
      if (!model.nodes.has(id)) throw new Error(`Presentation flow "${flow.id}" references unknown topic "${id}".`);
      if (ids.has(id) || !Number.isInteger(minutes) || minutes <= 0) throw new Error(`Invalid presentation step "${id}" in "${flow.id}".`);
      ids.add(id);
      total += minutes;
    }
    if (!ids.size || total !== flow.minutes) throw new Error(`Presentation flow "${flow.id}" has an invalid duration.`);
  }
}

export function advancePresentation(flow, index, topic) {
  return flow.steps[index + 1]?.[0] === topic ? index + 1 : index;
}

export function presentationTopicState(flow, index, topic) {
  const step = flow.steps.findIndex(([id]) => id === topic);
  return step < 0 ? "outside" : step <= index ? "covered" : "pending";
}

export function presentationCurrentTopic(flow, index) {
  return flow.steps[index]?.[0];
}

export function presentationCamera(camera, bounds, context, viewport) {
  const padding = 32, readable = 12 / 13;
  const width = Math.max(1, viewport.width - padding * 2);
  const height = Math.max(1, viewport.height - padding * 2);
  const fitScale = box => Math.max(.0001, Math.min(1.25, width / Math.max(1, box.width), height / Math.max(1, box.height)));
  const frame = fitScale(bounds) >= readable ? bounds : context;
  const scale = Math.min(fitScale(frame), Math.max(readable, camera.scale));
  // Keep the existing view whenever it already contains the context.
  const contain = (offset, start, size, available) => Math.max(padding - start * scale,
    Math.min(available - padding - (start + size) * scale, offset));
  return {
    x: contain(camera.x, frame.x, frame.width, viewport.width),
    y: contain(camera.y, frame.y, frame.height, viewport.height),
    scale
  };
}

export function parseMarkdown(source) {
  const nodes = new Map();
  const links = [];
  const stack = [];
  let root;
  let lastNode;
  let noteIndent = 0;
  let connections = false;
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  function parseReference(text, line) {
    const reference = text.match(/^Source: \[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/);
    if (!reference) throw new Error(`Line ${line}: expected "Source: [Label](https://...)".`);
    let url;
    try { url = new URL(reference[2]); } catch {
      throw new Error(`Line ${line}: invalid source URL.`);
    }
    if (!url.hostname || url.username || url.password) throw new Error(`Line ${line}: source URLs must not contain credentials.`);
    return { label: reference[1], url: url.href };
  }
  function addNode(text, parent, line) {
    const match = text.match(/^(.+?)\s+\{#([a-zA-Z][\w-]*)\}$/);
    if (!match) throw new Error(`Line ${line}: every topic needs a title and {#unique-id}.`);
    const [, title, id] = match;
    if (nodes.has(id)) throw new Error(`Line ${line}: duplicate topic ID "${id}".`);
    const node = { id, title: title.trim(), description: "", talkingPoints: [], sources: [], parent, children: [] };
    nodes.set(id, node);
    if (parent) nodes.get(parent).children.push(id);
    return node;
  }
  for (const [index, raw] of lines.entries()) {
    const line = index + 1;
    if (!raw.trim() || /^\s*<!--.*-->\s*$/.test(raw)) continue;
    if (raw === "## Connections") { connections = true; continue; }
    if (connections) {
      const detail = raw.match(/^  > ?(.*)$/);
      if (detail) {
        const link = links.at(-1);
        if (!link) throw new Error(`Line ${line}: connection details need a preceding connection.`);
        if (detail[1].startsWith("Why:")) {
          const description = detail[1].slice(4).trim();
          if (!description) throw new Error(`Line ${line}: connection explanations must not be empty.`);
          link.description += `${link.description ? "\n" : ""}${description}`;
        } else if (detail[1].startsWith("Source:")) {
          link.sources.push(parseReference(detail[1], line));
        } else {
          throw new Error(`Line ${line}: expected "Why: explanation" or "Source: [Label](https://...)".`);
        }
        continue;
      }
      const match = raw.match(/^- \[([^\]]+)\]\(#([\w-]+)\) -> \[([^\]]+)\]\(#([\w-]+)\)(?: : (.+))?$/);
      if (!match) throw new Error(`Line ${line}: expected "- [Source](#id) -> [Target](#id) : optional label".`);
      links.push({ source: match[2], target: match[4], label: match[5] || "Related topic", description: "", sources: [] });
      continue;
    }
    const note = raw.match(/^( *)> ?(.*)$/);
    if (note) {
      if (!lastNode || note[1].length !== noteIndent) {
        throw new Error(`Line ${line}: indent topic details two spaces beyond their list marker (no indent for the root).`);
      }
      if (note[2].startsWith("Message:") || note[2].startsWith("Fact:")) {
        const message = note[2].startsWith("Message:");
        const text = note[2].slice(message ? 8 : 5).trim();
        if (!text) throw new Error(`Line ${line}: slide messages and facts must not be empty.`);
        lastNode.summary ||= { message: "", points: [] };
        if (message) {
          if (lastNode.summary.message) throw new Error(`Line ${line}: only one slide message is supported per topic.`);
          lastNode.summary.message = text;
        } else lastNode.summary.points.push(text);
      } else if (note[2].startsWith("Talk:")) {
        const point = note[2].slice(5).trim();
        if (!point) throw new Error(`Line ${line}: talking points must not be empty.`);
        lastNode.talkingPoints.push(point);
      } else if (note[2].startsWith("Source:")) {
        lastNode.sources.push(parseReference(note[2], line));
      } else {
        lastNode.description += `${lastNode.description ? "\n" : ""}${note[2]}`;
      }
      continue;
    }
    if (raw.startsWith("# ")) {
      if (root) throw new Error(`Line ${line}: only one root heading is supported.`);
      root = addNode(raw.slice(2), null, line);
      lastNode = root;
      noteIndent = 0;
      continue;
    }
    const match = raw.match(/^( *)- (.+)$/);
    if (!match || !root) throw new Error(`Line ${line}: expected a root heading or an indented topic list.`);
    const indent = match[1].length;
    if (indent % 2) throw new Error(`Line ${line}: use two spaces per indentation level.`);
    const depth = indent / 2;
    if (depth > stack.length) throw new Error(`Line ${line}: indentation skips a parent level.`);
    const parent = depth === 0 ? root.id : stack[depth - 1];
    const node = addNode(match[2], parent, line);
    lastNode = node;
    noteIndent = indent + 2;
    stack.length = depth;
    stack.push(node.id);
  }
  if (!root) throw new Error("The map needs a '# Title {#root-id}' heading.");
  for (const node of nodes.values()) {
    if (node.summary && (!node.summary.message || !node.summary.points.length)) {
      throw new Error(`Topic "${node.id}": a slide needs a Message and at least one Fact.`);
    }
  }
  for (const link of links) {
    if (!nodes.has(link.source) || !nodes.has(link.target)) {
      throw new Error(`Cross-link references an unknown topic: ${link.source} -> ${link.target}.`);
    }
    if (link.source === link.target) throw new Error(`Cross-link "${link.source}" must connect two different topics.`);
  }
  return { root: root.id, nodes, links };
}

export function ancestors(model, id) {
  const result = [];
  for (let node = model.nodes.get(id); node; node = model.nodes.get(node.parent)) result.unshift(node.id);
  return result;
}

export function searchTopics(model, query) {
  const normalize = text => text.normalize("NFKC").toLowerCase().trim();
  const term = normalize(query);
  return term ? [...model.nodes.values()].filter(node => normalize(node.title).includes(term)) : [];
}

export function adjacentBranch(model, id, direction) {
  if (direction !== -1 && direction !== 1) throw new Error("Branch direction must be -1 or 1.");
  const node = model.nodes.get(id);
  if (!node) throw new Error(`Unknown topic "${id}".`);
  if (!node.parent || !node.children.length) return null;
  const siblings = model.nodes.get(node.parent).children.filter(sibling => model.nodes.get(sibling).children.length);
  if (siblings.length < 2) return null;
  return siblings[(siblings.indexOf(id) + direction + siblings.length) % siblings.length];
}

export function nodeCard(title) {
  if (/[\u3000-\u9fff\uff00-\uffef]/u.test(title)) {
    const lines = [""];
    let width = 0;
    for (const character of title) {
      const size = /[\u3000-\u9fff\uff00-\uffef]/u.test(character) ? 2 : 1;
      if (width + size > 26) { lines.push(""); width = 0; }
      lines[lines.length - 1] += character;
      width += size;
    }
    return { lines, width: 230, height: Math.max(58, lines.length * 17 + 22) };
  }
  const lines = [""];
  for (const word of title.split(/\s+/)) {
    if (lines.at(-1).length && `${lines.at(-1)} ${word}`.length > 26) lines.push(word);
    else lines[lines.length - 1] += `${lines.at(-1) ? " " : ""}${word}`;
  }
  return { lines, width: 230, height: Math.max(58, lines.length * 17 + 22) };
}

export function cardAnchor(point, toward, card) {
  const dx = toward.x - point.x, dy = toward.y - point.y;
  const distance = Math.max(Math.abs(dx) / (card.width / 2), Math.abs(dy) / (card.height / 2));
  if (!distance) return { x: point.x + card.width, y: point.y };
  return { x: point.x + card.width / 2 + dx / distance, y: point.y + dy / distance };
}

const radialBend = 55;
function connectorPoints(source, target, sourceCard, targetCard, maximumBend = radialBend, ratio = .14) {
  const start = cardAnchor(source, target, sourceCard), end = cardAnchor(target, source, targetCard);
  const dx = end.x - start.x, dy = end.y - start.y;
  const bend = Math.min(maximumBend, Math.hypot(dx, dy) * ratio) / (Math.hypot(dx, dy) || 1);
  return [start, { x: (start.x + end.x) / 2 - dy * bend, y: (start.y + end.y) / 2 + dx * bend }, end];
}

export function curvedConnector(source, target, sourceCard, targetCard, maximumBend = radialBend, ratio = .14) {
  const [start, control, end] = connectorPoints(source, target, sourceCard, targetCard, maximumBend, ratio);
  return `M${start.x},${start.y} Q${control.x},${control.y} ${end.x},${end.y}`;
}

export function balancedConnector(source, target, sourceCard, targetCard, side) {
  const start = source.x + (side > 0 ? sourceCard.width : 0);
  const end = target.x + (side < 0 ? targetCard.width : 0);
  const middle = (start + end) / 2;
  return `M${start},${source.y} C${middle},${source.y} ${middle},${target.y} ${end},${target.y}`;
}

function segmentIntersectsCard(start, end, body, padding = 0) {
  const left = body.point.x - padding, right = body.point.x + body.width + padding;
  const top = body.point.y - body.height / 2 - padding, bottom = body.point.y + body.height / 2 + padding;
  if (Math.max(start.x, end.x) < left || Math.min(start.x, end.x) > right ||
      Math.max(start.y, end.y) < top || Math.min(start.y, end.y) > bottom) return false;
  let low = 0, high = 1;
  for (const [origin, delta, min, max] of [
    [start.x, end.x - start.x, left, right],
    [start.y, end.y - start.y, top, bottom]
  ]) {
    if (!delta) { if (origin < min || origin > max) return false; continue; }
    const a = (min - origin) / delta, b = (max - origin) / delta;
    low = Math.max(low, Math.min(a, b));
    high = Math.min(high, Math.max(a, b));
  }
  return low <= high;
}

function curveIntersectsCard(curve, body, padding = 0) {
  const [start, control, end] = curve;
  const left = body.point.x - padding, right = body.point.x + body.width + padding;
  const top = body.point.y - body.height / 2 - padding, bottom = body.point.y + body.height / 2 + padding;
  if (Math.max(start.x, control.x, end.x) < left || Math.min(start.x, control.x, end.x) > right ||
      Math.max(start.y, control.y, end.y) < top || Math.min(start.y, control.y, end.y) > bottom) return false;
  let previous = start;
  for (let i = 1; i <= 20; i++) {
    const t = i / 20, u = 1 - t;
    const current = { x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
      y: u * u * start.y + 2 * u * t * control.y + t * t * end.y };
    if (segmentIntersectsCard(previous, current, body, padding)) return true;
    previous = current;
  }
  return false;
}

export function hierarchyConnector(source, target, sourceCard, targetCard, obstacles) {
  const curve = connectorPoints(source, target, sourceCard, targetCard);
  const initialBlockers = obstacles.filter(body => curveIntersectsCard(curve, body, 6));
  if (!initialBlockers.length) return curvedConnector(source, target, sourceCard, targetCard);
  const [start, , end] = curve;
  const endpoints = [{ point: source, ...sourceCard }, { point: target, ...targetCard }];
  const vertices = [start, end];
  const added = new Set();
  // Add corners only as blocking cards are encountered, keeping dense maps responsive.
  function addCorners(body) {
    if (added.has(body)) return false;
    added.add(body);
    for (const x of [body.point.x - 9, body.point.x + body.width + 9]) {
      for (const y of [body.point.y - body.height / 2 - 9, body.point.y + body.height / 2 + 9]) vertices.push({ x, y });
    }
    return true;
  }
  initialBlockers.forEach(addCorners);
  while (true) {
    const distances = vertices.map(() => Infinity), previous = vertices.map(() => -1), visited = new Set();
    const discovered = new Set();
    distances[0] = 0;
    while (true) {
      let current = -1;
      for (let i = 0; i < vertices.length; i++) {
        if (!visited.has(i) && (current < 0 || distances[i] < distances[current])) current = i;
      }
      if (current < 0 || !Number.isFinite(distances[current]) || current === 1) break;
      visited.add(current);
      for (let next = 1; next < vertices.length; next++) {
        if (next === current || visited.has(next)) continue;
        const a = vertices[current], b = vertices[next];
        const length = Math.hypot(b.x - a.x, b.y - a.y);
        if (distances[current] + length >= distances[next]) continue;
        if (endpoints.some(body => segmentIntersectsCard(a, b, body, -.1))) continue;
        const blocker = obstacles.find(body => segmentIntersectsCard(a, b, body, 6));
        if (blocker) { discovered.add(blocker); continue; }
        distances[next] = distances[current] + length;
        previous[next] = current;
      }
    }
    if (Number.isFinite(distances[1])) {
      const path = [];
      for (let index = 1; index !== -1; index = previous[index]) path.unshift(vertices[index]);
      return path.map((point, index) => `${index ? "L" : "M"}${point.x},${point.y}`).join(" ");
    }
    let expanded = false;
    for (const body of discovered) expanded = addCorners(body) || expanded;
    if (!expanded) {
      console.warn("Cannot route a hierarchy connector around overlapping topic cards.");
      return curvedConnector(source, target, sourceCard, targetCard);
    }
  }
}

export function zoomCamera(camera, factor, anchor, target = anchor) {
  const scale = Math.max(.0001, Math.min(3, camera.scale * factor));
  const ratio = scale / camera.scale;
  return {
    x: target.x - (anchor.x - camera.x) * ratio,
    y: target.y - (anchor.y - camera.y) * ratio,
    scale
  };
}

export function wheelCamera(camera, event, viewport, anchor) {
  const unit = event.deltaMode === 1 ? 16 : 1;
  let dx = event.deltaX * (event.deltaMode === 2 ? viewport.width : unit);
  let dy = event.deltaY * (event.deltaMode === 2 ? viewport.height : unit);
  // Browsers report trackpad pinch gestures as Ctrl+wheel.
  if (event.ctrlKey) return zoomCamera(camera, Math.exp(-dy * .001), anchor);
  if (event.shiftKey && !dx) { dx = dy; dy = 0; }
  return { x: camera.x - dx, y: camera.y - dy, scale: camera.scale };
}

function relaxRadial(model, positions) {
  const bodies = [...positions].map(([id, point]) => {
    let hash = 2166136261;
    for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    hash = Math.imul(hash ^ (hash >>> 16), 0x7feb352d);
    hash = Math.imul(hash ^ (hash >>> 15), 0x846ca68b);
    hash ^= hash >>> 16;
    const variation = (hash >>> 0) / 4294967295;
    const angle = Math.atan2(point.y, point.x);
    point.x *= .86 + variation * .28;
    point.y *= .75 + variation * .28;
    return { id, point, angle, variation, ...nodeCard(model.nodes.get(id).title) };
  }).sort((a, b) => a.point.depth - b.point.depth);
  const byId = new Map(bodies.map(body => [body.id, body]));
  for (let iteration = 0; iteration < 180; iteration++) {
    for (const body of bodies) {
      if (!body.point.depth) continue;
      const { point, angle, variation } = body;
      const parentBody = byId.get(model.nodes.get(body.id).parent);
      const parent = parentBody.point;
      const dx = point.x - parent.x, dy = point.y - parent.y;
      const distance = Math.hypot(dx, dy) || 1;
      const spacing = 1 / Math.max(
        Math.abs(dx) / distance / ((body.width + parentBody.width) / 2 + 32),
        Math.abs(dy) / distance / ((body.height + parentBody.height) / 2 + 32));
      const pull = Math.max(-35, Math.min(35, (distance - (spacing + variation * 70)) * .055));
      point.x -= dx / distance * pull;
      point.y -= dy / distance * pull;
      if (parent.depth) {
        parent.x += dx / distance * pull * .4;
        parent.y += dy / distance * pull * .4;
      }
      // Keep related branches in their original sector, without constraining them to rings.
      const sideways = -point.x * Math.sin(angle) + point.y * Math.cos(angle);
      point.x += Math.sin(angle) * sideways * .025;
      point.y -= Math.cos(angle) * sideways * .025;
    }
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        const dx = b.point.x - a.point.x, dy = b.point.y - a.point.y;
        const overlapX = (a.width + b.width) / 2 + 28 - Math.abs(dx);
        const overlapY = (a.height + b.height) / 2 + 28 - Math.abs(dy);
        if (overlapX <= 0 || overlapY <= 0) continue;
        const share = a.point.depth ? .5 : 1;
        if (overlapX < overlapY) {
          const shift = (dx < 0 ? -1 : 1) * overlapX;
          if (a.point.depth) a.point.x -= shift * (1 - share);
          b.point.x += shift * share;
        } else {
          const shift = (dy < 0 ? -1 : 1) * overlapY;
          if (a.point.depth) a.point.y -= shift * (1 - share);
          b.point.y += shift * share;
        }
      }
    }
  }
  // Resolve any remaining crowding exactly; a finite relaxation need not fully converge.
  const placed = [];
  for (const body of bodies) {
    const free = point => placed.every(other =>
      Math.abs(point.x - other.point.x) >= (body.width + other.width) / 2 + 24 ||
      Math.abs(point.y - other.point.y) >= (body.height + other.height) / 2 + 24);
    if (!free(body.point)) {
      const candidates = placed.flatMap(other => [
        { x: other.point.x - (body.width + other.width) / 2 - 25, y: body.point.y },
        { x: other.point.x + (body.width + other.width) / 2 + 25, y: body.point.y },
        { x: body.point.x, y: other.point.y - (body.height + other.height) / 2 - 25 },
        { x: body.point.x, y: other.point.y + (body.height + other.height) / 2 + 25 }
      ]);
      const nearest = candidates.filter(free).sort((a, b) =>
        Math.hypot(a.x - body.point.x, a.y - body.point.y) -
        Math.hypot(b.x - body.point.x, b.y - body.point.y))[0];
      body.point.x = nearest.x;
      body.point.y = nearest.y;
    }
    placed.push(body);
  }

  clearRadialConnectors(model, bodies, byId);
}

function clearRadialConnectors(model, bodies, byId) {
  const bounds = {
    left: Math.min(...bodies.map(body => body.point.x)),
    right: Math.max(...bodies.map(body => body.point.x + body.width)),
    top: Math.min(...bodies.map(body => body.point.y - body.height / 2)),
    bottom: Math.max(...bodies.map(body => body.point.y + body.height / 2))
  };
  const maxArea = (bounds.right - bounds.left) * (bounds.bottom - bounds.top) * 1.02;
  const edges = bodies.filter(body => body.point.depth).map(body => ({
    child: body, parent: byId.get(model.nodes.get(body.id).parent)
  }));
  const points = edge => connectorPoints(edge.parent.point, edge.child.point, edge.parent, edge.child);
  const intersects = (edge, body, curve) => edge.child !== body && edge.parent !== body && curveIntersectsCard(curve, body, 6);
  const curves = new Map(edges.map(edge => [edge, points(edge)]));
  function affectedCollisions(body, stop = Infinity) {
    let count = 0;
    for (const edge of edges) {
      if (edge.child === body || edge.parent === body) {
        const curve = points(edge);
        for (const other of bodies) if (intersects(edge, other, curve) && ++count >= stop) return count;
      } else if (intersects(edge, body, curves.get(edge)) && ++count >= stop) return count;
    }
    return count;
  }
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (let pass = 0; pass < 3; pass++) {
    let changed = false;
    for (const body of bodies) {
      if (!body.point.depth) continue;
      const initial = affectedCollisions(body);
      if (!initial) continue;
      const original = { x: body.point.x, y: body.point.y };
      const others = bodies.filter(other => other !== body);
      const otherBounds = {
        left: Math.min(...others.map(other => other.point.x)),
        right: Math.max(...others.map(other => other.point.x + other.width)),
        top: Math.min(...others.map(other => other.point.y - other.height / 2)),
        bottom: Math.max(...others.map(other => other.point.y + other.height / 2))
      };
      let best = initial, destination;
      for (let distance = 36; distance <= 288 && best; distance += 36) {
        for (const [dx, dy] of directions) {
          body.point.x = original.x + dx * distance;
          body.point.y = original.y + dy * distance;
          const width = Math.max(otherBounds.right, body.point.x + body.width) - Math.min(otherBounds.left, body.point.x);
          const height = Math.max(otherBounds.bottom, body.point.y + body.height / 2) - Math.min(otherBounds.top, body.point.y - body.height / 2);
          if (width * height > maxArea) continue;
          if (bodies.some(other => other !== body &&
            Math.abs(body.point.x - other.point.x) < (body.width + other.width) / 2 + 24 &&
            Math.abs(body.point.y - other.point.y) < (body.height + other.height) / 2 + 24)) continue;
          const collisions = affectedCollisions(body, best);
          if (collisions < best) { best = collisions; destination = { x: body.point.x, y: body.point.y }; }
        }
      }
      Object.assign(body.point, destination || original);
      if (destination) {
        changed = true;
        for (const edge of edges) if (edge.child === body || edge.parent === body) curves.set(edge, points(edge));
      }
    }
    if (!changed) break;
  }
}

export function layoutTree(model, rootId, folded, layout = "horizontal", offsets = new Map()) {
  if (!["horizontal", "radial", "balanced", "orbit"].includes(layout)) throw new Error(`Unknown layout "${layout}".`);
  const positions = new Map();
  if (layout === "orbit") {
    // Visible leaf intervals give each subtree a contiguous angular sector.
    const levels = [];
    let leaves = 0;
    function assignAngles(id, depth, branch) {
      const node = model.nodes.get(id);
      const children = folded.has(id) ? [] : node.children;
      const first = leaves;
      if (children.length) children.forEach((child, index) => assignAngles(child, depth + 1, depth ? branch : index));
      else leaves++;
      const entry = { id, depth, branch, first, last: leaves, ...nodeCard(node.title) };
      (levels[depth] ||= []).push(entry);
    }
    assignAngles(rootId, 0, -1);
    const placed = [];
    const radii = new Map([[rootId, 0]]);
    for (const [depth, level] of levels.entries()) {
      if (!depth) {
        const point = { x: 0, y: 0, depth, branch: -1 };
        positions.set(rootId, point);
        placed.push({ point, ...level[0] });
        continue;
      }
      const direction = item => {
        const angle = (item.first + item.last) / (2 * leaves) * Math.PI * 2 - Math.PI / 2;
        return { dx: 2 * Math.cos(angle), dy: Math.sin(angle) };
      };
      let firstRingRadius = 130;
      if (depth === 1 && levels.length === 2) {
        while (true) {
          const trial = [...placed];
          let overlap = false;
          for (const item of level) {
            const { dx, dy } = direction(item);
            const point = { x: dx * firstRingRadius, y: dy * firstRingRadius };
            if (trial.some(other =>
              Math.abs(point.x - other.point.x) < (item.width + other.width) / 2 + 32 &&
              Math.abs(point.y - other.point.y) < (item.height + other.height) / 2 + 32)) {
              overlap = true;
              break;
            }
            trial.push({ ...item, point });
          }
          if (!overlap) break;
          firstRingRadius *= 1.06;
        }
      }
      for (const item of level) {
        const { dx, dy } = direction(item);
        let radius = depth === 1 && levels.length === 2 ? firstRingRadius :
          Math.max(130, radii.get(model.nodes.get(item.id).parent) + 110);
        let point;
        do {
          point = { x: dx * radius, y: dy * radius, depth, branch: item.branch };
          if (!placed.some(other =>
            Math.abs(point.x - other.point.x) < (item.width + other.width) / 2 + 32 &&
            Math.abs(point.y - other.point.y) < (item.height + other.height) / 2 + 32)) break;
          radius *= 1.06;
        } while (true);
        radii.set(item.id, radius);
        positions.set(item.id, point);
        placed.push({ ...item, point });
      }
    }
    for (const [id, point] of positions) {
      const offset = offsets.get(id);
      if (offset) { point.x += offset.x; point.y += offset.y; }
    }
    return positions;
  }
  if (layout === "balanced") {
    const root = model.nodes.get(rootId);
    const children = folded.has(rootId) ? [] : root.children;
    const heights = new Map();
    function measure(id) {
      const node = model.nodes.get(id);
      const visible = folded.has(id) ? [] : node.children;
      const height = Math.max(nodeCard(node.title).height + 36, visible.reduce((sum, child) => sum + measure(child), 0));
      heights.set(id, height);
      return height;
    }
    children.forEach(measure);
    function weight(id) {
      const node = model.nodes.get(id);
      return node.children.length ? node.children.reduce((sum, child) => sum + weight(child), 0) : 1;
    }
    const weights = children.map(weight);
    const total = weights.reduce((sum, value) => sum + value, 0);
    let split = children.length ? 1 : 0;
    let sum = 0, best = Infinity;
    for (let i = 1; i < children.length; i++) {
      sum += weights[i - 1];
      const imbalance = Math.abs(total - 2 * sum);
      if (imbalance < best) { best = imbalance; split = i; }
    }
    positions.set(rootId, { x: 0, y: 0, branch: -1, depth: 0, side: 0 });
    function place(id, depth, branch, side, top) {
      const node = model.nodes.get(id);
      const visible = folded.has(id) ? [] : node.children;
      const childrenHeight = visible.reduce((sum, child) => sum + heights.get(child), 0);
      let next = top + (heights.get(id) - childrenHeight) / 2;
      for (const child of visible) {
        place(child, depth + 1, branch, side, next);
        next += heights.get(child);
      }
      const y = top + heights.get(id) / 2;
      positions.set(id, { x: side * depth * 350, y, branch, depth, side });
    }
    for (const [side, start, end] of [[-1, 0, split], [1, split, children.length]]) {
      let top = -children.slice(start, end).reduce((sum, id) => sum + heights.get(id), 0) / 2;
      for (let index = start; index < end; index++) {
        const id = children[index];
        place(id, 1, index, side, top);
        top += heights.get(id);
      }
    }
    for (const [id, point] of positions) {
      const offset = offsets.get(id);
      if (offset) { point.x += offset.x; point.y += offset.y; }
    }
    return positions;
  }
  const rowGap = 94;
  let leaf = 0;
  function visit(id, depth, branch) {
    const node = model.nodes.get(id);
    const children = folded.has(id) ? [] : node.children;
    const ys = children.map((child, index) => visit(child, depth + 1, depth === 0 ? index : branch));
    const y = ys.length ? (ys[0] + ys.at(-1)) / 2 : leaf++ * rowGap;
    positions.set(id, { x: depth * 290, y, branch, depth });
    return y;
  }
  visit(rootId, 0, -1);
  if (layout === "radial") {
    for (const point of positions.values()) {
      if (!point.depth) { point.x = point.y = 0; continue; }
      // One or two leaf paths otherwise collapse onto a single diameter.
      const angle = leaf <= 2
        ? point.y / rowGap * Math.PI * 2 / 3 - Math.PI / 6 + (point.depth - 1) * Math.PI / 3
        : (point.y / rowGap + .5) / leaf * 2 * Math.PI - Math.PI / 2;
      const radius = point.depth * 230;
      point.x = radius * Math.cos(angle);
      point.y = radius * Math.sin(angle);
    }
    relaxRadial(model, positions);
  }
  for (const [id, point] of positions) {
    const offset = offsets.get(id);
    if (offset) {
      point.x += offset.x;
      point.y += offset.y;
    }
  }
  return positions;
}

function isHierarchyLink(model, link) {
  return ancestors(model, link.source).includes(link.target) || ancestors(model, link.target).includes(link.source);
}

export function relationshipView(model, centerId) {
  const center = model.nodes.get(centerId);
  if (!center) throw new Error(`Unknown topic "${centerId}".`);
  const edges = [];
  for (const node of model.nodes.values()) {
    if (node.parent) edges.push({ source: node.parent, target: node.id, kind: "hierarchy", links: [] });
  }
  const crossEdges = new Map();
  for (const link of model.links) {
    if ((link.source !== centerId && link.target !== centerId) || isHierarchyLink(model, link)) continue;
    const key = JSON.stringify([link.source, link.target].sort());
    if (!crossEdges.has(key)) {
      const edge = { source: link.source, target: link.target, kind: "cross-link", links: [] };
      crossEdges.set(key, edge);
      edges.push(edge);
    }
    crossEdges.get(key).links.push(link);
  }
  const adjacent = new Map([...model.nodes.keys()].map(id => [id, new Set()]));
  for (const edge of edges) {
    adjacent.get(edge.source).add(edge);
    adjacent.get(edge.target).add(edge);
  }
  const included = new Set([centerId, ...center.children]);
  const related = [centerId, ...[...crossEdges.values()].map(edge =>
    edge.source === centerId ? edge.target : edge.source)];
  for (const id of related) {
    for (const ancestor of ancestors(model, id)) included.add(ancestor);
  }
  const ids = [centerId], distances = new Map([[centerId, 0]]);
  const layoutNodes = new Map([[centerId, { ...center, parent: null, children: [] }]]);
  // The breadth-first tree is only a layout scaffold; displayed edges keep their original meaning and direction.
  for (let index = 0; index < ids.length; index++) {
    const id = ids[index];
    for (const edge of adjacent.get(id)) {
      const neighbor = edge.source === id ? edge.target : edge.source;
      if (!included.has(neighbor) || distances.has(neighbor)) continue;
      distances.set(neighbor, distances.get(id) + 1);
      ids.push(neighbor);
      layoutNodes.set(neighbor, { ...model.nodes.get(neighbor), parent: id, children: [] });
      layoutNodes.get(id).children.push(neighbor);
    }
  }
  const nodes = new Map(ids.map(id => [id, model.nodes.get(id)]));
  const reachableEdges = edges.filter(edge => nodes.has(edge.source) && nodes.has(edge.target));
  return {
    center: centerId, nodes, edges: reachableEdges, distances,
    directEdges: reachableEdges.filter(edge => edge.source === centerId || edge.target === centerId),
    positions: layoutTree({ nodes: layoutNodes }, centerId, new Set(), "radial")
  };
}

export function visibleLinks(model, positions, selected, showAll) {
  return model.links.filter(link =>
    positions.has(link.source) && positions.has(link.target) &&
    !isHierarchyLink(model, link) &&
    (showAll || link.source === selected || link.target === selected));
}

export function revealTopic(model, id, folded, focus) {
  const path = ancestors(model, id);
  if (!path.length) throw new Error(`Unknown topic "${id}".`);
  for (const ancestor of path.slice(0, -1)) folded.delete(ancestor);
  return path.includes(focus) ? focus : model.root;
}
