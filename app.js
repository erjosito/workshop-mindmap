import { parseMarkdown, ancestors, searchTopics, adjacentBranch, nodeCard, cardAnchor, curvedConnector, balancedConnector, hierarchyConnector, zoomCamera, wheelCamera, layoutTree, relationshipView, visibleLinks, revealTopic, presentationFlows, validatePresentationFlows, advancePresentation, presentationTopicState, presentationCurrentTopic, presentationCamera } from "./model.js";
import { translate, initialLanguage, captureInterface } from "./i18n.js";
import { branchDoubleTap, presentationShortcut } from "./interactions.js";

const $ = id => document.getElementById(id);
let savedLanguage;
try { savedLanguage = localStorage.getItem("mindmap-language"); } catch (error) { console.warn("Cannot read language preference:", error); }
let language = initialLanguage(savedLanguage, navigator.language);
const t = (key, values) => translate(language, key, values);
const applyInterface = captureInterface(document);
applyInterface(language);
$("language").value = language;
let bundled = true, loadRequest = 0, previousTap;
const svg = $("map");
const scene = $("scene");
const colors = ["#3975df", "#8b5cce", "#df5585", "#159a89", "#c58520"];
let model, selected, focus, positions;
let presentation;
let presentationFrame;
let presentationAnimations = [];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let viewBounds;
const readableScale = 12 / 13;
let folded = new Set();
let camera = { x: 30, y: 30, scale: 1 };
let pan;
let topicDrag;
let dragFrame;
let suppressClick = false;
const touches = new Map();
let pinching = false;
let pinch;
const offsets = { horizontal: new Map(), radial: new Map(), balanced: new Map(), orbit: new Map() };
let dragged = false;
let tooltipTimer;
const tooltip = $("topic-tooltip");
const topicMenu = $("topic-menu");
const panelDivider = $("panel-divider");
const main = document.querySelector("main");
const wideScreen = matchMedia("(min-width: 801px)");
let menuTarget;
let panelWidth = 340;
let panelDrag;
const openRelationships = createRelationshipExplorer();

function element(tag, attributes = {}, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}
function appendReferences(container, sources) {
  for (const source of sources) {
    const link = document.createElement("a");
    link.textContent = source.label;
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    container.append(link);
  }
}
function renderSummary(prefix, node) {
  const container = $(`${prefix}-summary`);
  container.replaceChildren();
  container.hidden = !node.summary;
  $(`${prefix}-notes-title`).hidden = !node.summary;
  if (!node.summary) return;
  const message = document.createElement("p");
  message.className = "slide-message";
  message.textContent = node.summary.message;
  const list = document.createElement("ul");
  for (const point of node.summary.points) {
    const item = document.createElement("li");
    item.textContent = point;
    list.append(item);
  }
  container.append(message, list);
}
function topicPreview(node) {
  return node.summary?.message || node.description;
}
function createRelationshipExplorer() {
  const dialog = $("relationship-dialog"), graph = $("relationship-map"), layer = $("relationship-scene");
  let map, view, bounds, centerId, restoreFocus;
  let graphCamera = { x: 0, y: 0, scale: 1 };
  const history = [], pointers = new Map();
  let gesture, moved, multiTouch, tap;
  const caption = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  function applyCamera() {
    layer.setAttribute("transform", `translate(${graphCamera.x},${graphCamera.y}) scale(${graphCamera.scale})`);
    const outside = graphCamera.x + bounds.x * graphCamera.scale < 0 ||
      graphCamera.y + bounds.y * graphCamera.scale < 0 ||
      graphCamera.x + (bounds.x + bounds.width) * graphCamera.scale > graph.clientWidth ||
      graphCamera.y + (bounds.y + bounds.height) * graphCamera.scale > graph.clientHeight;
    const steps = Math.max(...view.distances.values());
    const status = `${t("{count} topics in scope · up to {steps} steps from center", { count: view.nodes.size, steps })}\n${Math.round(graphCamera.scale * 100)}%${
      outside ? t(" · Pan to explore or Fit all") : graphCamera.scale < readableScale ? t(" · Overview") : ""}`;
    if ($("relationship-status").textContent !== status) $("relationship-status").textContent = status;
  }
  function frame(overview = false) {
    if (!dialog.open || !view) return;
    const center = view.positions.get(centerId);
    const cx = center.x + nodeCard(map.nodes.get(centerId).title).width / 2, cy = center.y;
    const rx = Math.max(cx - bounds.x, bounds.x + bounds.width - cx, 1);
    const ry = Math.max(cy - bounds.y, bounds.y + bounds.height - cy, 1);
    const fitted = Math.max(.0001, Math.min(1.25,
      Math.max(1, graph.clientWidth - 64) / (rx * 2), Math.max(1, graph.clientHeight - 64) / (ry * 2)));
    const scale = overview ? fitted : Math.max(readableScale, fitted);
    graphCamera = { x: graph.clientWidth / 2 - cx * scale, y: graph.clientHeight / 2 - cy * scale, scale };
    applyCamera();
  }
  function relation(edge) {
    if (edge.kind === "hierarchy") return t(edge.source === centerId ? "Child topic" : "Parent topic");
    const incoming = edge.links.some(link => link.target === centerId);
    const outgoing = edge.links.some(link => link.source === centerId);
    return t("Cross-link · {direction}", { direction: t(incoming && outgoing ? "Incoming and outgoing" : incoming ? "Incoming" : "Outgoing") });
  }
  function setCenter(id, remember = true, focusNode = true) {
    if (id === centerId) { frame(); return; }
    if (remember && centerId) history.push(centerId);
    centerId = id;
    view = relationshipView(map, id);
    $("relationship-title").textContent = map.nodes.get(id).title;
    $("relationship-back").disabled = !history.length;
    layer.replaceChildren();
    const contextEdges = element("g"), edges = element("g"), topics = element("g");
    layer.append(contextEdges, edges, topics);
    for (const edge of view.edges) {
      const source = view.positions.get(edge.source), target = view.positions.get(edge.target);
      const marker = edge.kind === "hierarchy" ? "relationship-branch-arrow" : "relationship-cross-arrow";
      const direct = edge.source === id || edge.target === id;
      const path = element("path", {
        d: curvedConnector(source, target, nodeCard(map.nodes.get(edge.source).title), nodeCard(map.nodes.get(edge.target).title)),
        class: `relationship-edge ${edge.kind}${direct ? "" : " context"}`,
        "marker-end": `url(#${marker})`
      });
      if (edge.links.some(link => link.source === edge.target)) path.setAttribute("marker-start", `url(#${marker})`);
      (direct ? edges : contextEdges).append(path);
    }
    for (const [topicId, point] of view.positions) {
      const node = map.nodes.get(topicId), card = nodeCard(node.title);
      const edge = view.directEdges.find(edge => edge.source === topicId || edge.target === topicId);
      const steps = view.distances.get(topicId);
      const label = topicId === id ? t("Centered topic") : steps === 1 ? relation(edge) : t("{steps} steps from center", { steps });
      const group = element("g", {
        class: `node${topicId === id ? " selected root" : ""}`,
        transform: `translate(${point.x},${point.y})`, role: "button", tabindex: "0",
        "data-relationship-topic": topicId, "aria-label": t("{label}: {title}. Center view here.", { label, title: node.title }),
        "aria-pressed": String(topicId === id), "aria-describedby": `relationship-description-${topicId}`
      });
      group.append(element("title", {}, `${label}: ${node.title}${topicPreview(node) ? `\n${topicPreview(node)}` : ""}`));
      group.append(element("desc", { id: `relationship-description-${topicId}` }, topicPreview(node)));
      group.append(element("rect", { x: 0, y: -card.height / 2, width: card.width, height: card.height, rx: 10 }));
      const branch = map.nodes.get(map.root).children.indexOf(ancestors(map, topicId)[1]);
      group.append(element("path", {
        d: `M1,${-card.height / 2 + 11} V${card.height / 2 - 11}`,
        stroke: colors[(branch + colors.length) % colors.length], "stroke-width": 4
      }));
      const text = element("text", { x: 15, y: -(card.lines.length - 1) * 8.5 + 4 });
      card.lines.forEach((line, index) => text.append(element("tspan", { x: 15, dy: index ? 17 : 0 }, line)));
      group.append(text);
      group.addEventListener("click", event => { if (!event.detail) setCenter(topicId); });
      group.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setCenter(topicId); }
      });
      topics.append(group);
    }
    const node = map.nodes.get(id);
    $("relationship-path").textContent = ancestors(map, id).map(topicId => map.nodes.get(topicId).title).join(" / ");
    $("relationship-description").textContent = node.description;
    renderSummary("relationship", node);
    $("relationship-points-title").hidden = !node.talkingPoints.length;
    $("relationship-points").hidden = !node.talkingPoints.length;
    $("relationship-points").replaceChildren(...node.talkingPoints.map(point => caption("li", point)));
    $("relationship-reading").replaceChildren();
    appendReferences($("relationship-reading"), node.sources);
    $("relationship-connections").replaceChildren();
    if (!view.directEdges.length) $("relationship-connections").append(caption("p", t("No direct connections."), "empty"));
    for (const edge of view.directEdges) {
      const neighbor = edge.source === id ? edge.target : edge.source;
      const card = caption("article", "", "connection-card");
      const button = caption("button", map.nodes.get(neighbor).title, "connection");
      button.setAttribute("aria-label", t("Center on {title}", { title: map.nodes.get(neighbor).title }));
      button.append(caption("small", relation(edge)));
      button.addEventListener("click", () => setCenter(neighbor));
      card.append(button);
      for (const link of edge.links) {
        card.append(caption("p", `${map.nodes.get(link.source).title} → ${map.nodes.get(link.target).title}`, "connection-label"));
        card.append(caption("p", link.label, "connection-label"));
        if (link.description) card.append(caption("p", link.description, "connection-explanation"));
        const reading = caption("div", "", "connection-sources");
        appendReferences(reading, link.sources);
        card.append(reading);
      }
      $("relationship-connections").append(card);
    }
    dialog.querySelector(".relationship-details").scrollTop = 0;
    bounds = layer.getBBox();
    frame();
    if (focusNode) topics.querySelector(`[data-relationship-topic="${id}"]`).focus({ preventScroll: true });
  }
  function zoomGraph(factor) {
    graphCamera = zoomCamera(graphCamera, factor, { x: graph.clientWidth / 2, y: graph.clientHeight / 2 });
    applyCamera();
  }
  function pointerGeometry() {
    const [a, b = a] = [...pointers.values()];
    const box = graph.getBoundingClientRect();
    return { center: { x: (a.x + b.x) / 2 - box.left, y: (a.y + b.y) / 2 - box.top },
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), camera: { ...graphCamera } };
  }
  function clearPointers() {
    const ids = [...pointers.keys()];
    pointers.clear();
    gesture = tap = undefined;
    multiTouch = false;
    for (const id of ids) if (graph.hasPointerCapture(id)) graph.releasePointerCapture(id);
  }
  graph.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    event.preventDefault();
    if (!pointers.size) {
      moved = multiTouch = false;
      tap = { id: event.target.closest("[data-relationship-topic]")?.dataset.relationshipTopic,
        x: event.clientX, y: event.clientY };
      event.target.closest("[data-relationship-topic]")?.focus({ preventScroll: true });
    }
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size > 1) moved = multiTouch = true;
    gesture = pointerGeometry();
    graph.setPointerCapture(event.pointerId);
  });
  graph.addEventListener("pointermove", event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (multiTouch && pointers.size < 2) return;
    const current = pointerGeometry();
    if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 4) moved = true;
    if (!moved) return;
    graphCamera = zoomCamera(gesture.camera, pointers.size > 1 ? current.distance / gesture.distance : 1,
      gesture.center, current.center);
    applyCamera();
  });
  function endPointer(event) {
    if (!pointers.delete(event.pointerId)) return;
    const topic = !moved && event.type === "pointerup" &&
      Math.hypot(event.clientX - tap.x, event.clientY - tap.y) <= 4 ? tap.id : undefined;
    if (graph.hasPointerCapture(event.pointerId)) graph.releasePointerCapture(event.pointerId);
    gesture = pointers.size >= 2 ? pointerGeometry() : undefined;
    if (!pointers.size) tap = undefined;
    if (topic) setCenter(topic);
  }
  graph.addEventListener("pointerup", endPointer);
  graph.addEventListener("pointercancel", endPointer);
  graph.addEventListener("lostpointercapture", event => {
    if (pointers.has(event.pointerId)) clearPointers();
  });
  graph.addEventListener("wheel", event => {
    event.preventDefault();
    if (pointers.size) return;
    const box = graph.getBoundingClientRect();
    graphCamera = wheelCamera(graphCamera, event, { width: graph.clientWidth, height: graph.clientHeight },
      { x: event.clientX - box.left, y: event.clientY - box.top });
    applyCamera();
  }, { passive: false });
  dialog.addEventListener("wheel", event => {
    if (!event.target.closest(".relationship-details")) event.preventDefault();
  }, { passive: false });
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const controls = [...dialog.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')]
      .filter(control => control.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus({ preventScroll: true });
    }
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    clearPointers();
    centerId = map = view = undefined;
    history.length = 0;
    layer.replaceChildren();
    restoreFocus?.();
    restoreFocus = undefined;
  });
  window.addEventListener("blur", clearPointers);
  new ResizeObserver(() => frame()).observe(graph);
  $("relationship-close").addEventListener("click", () => dialog.close());
  $("relationship-back").addEventListener("click", () => {
    if (history.length) setCenter(history.pop(), false);
  });
  $("relationship-fit").addEventListener("click", () => frame(true));
  $("relationship-readable").addEventListener("click", () => frame());
  $("relationship-plus").addEventListener("click", () => zoomGraph(1.25));
  $("relationship-minus").addEventListener("click", () => zoomGraph(.8));
  const open = (source, id, onClose) => {
    centerId = undefined;
    history.length = 0;
    map = source;
    restoreFocus = onClose;
    dialog.showModal();
    setCenter(id, false, false);
  };
  open.refresh = source => {
    if (!dialog.open) return;
    const id = centerId;
    map = source;
    centerId = undefined;
    setCenter(id, false, false);
  };
  return open;
}
function centerHere() {
  if (!model) return;
  const opener = document.activeElement, topic = selected;
  closeMenu();
  hideTooltip();
  openRelationships(model, topic, () => {
    const target = opener?.isConnected && !topicMenu.contains(opener) ? opener :
      scene.querySelector(`[data-topic="${topic}"]`) || $("center-here");
    target.focus({ preventScroll: true });
    hideTooltip();
  });
}
function showError(error) {
  $("error").textContent = error.message;
  $("error").hidden = false;
}
function hideTooltip() {
  clearTimeout(tooltipTimer);
  tooltip.hidden = true;
}
function scheduleTooltipHide() {
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(hideTooltip, 150);
}
function showTooltip(node, anchor) {
  clearTimeout(tooltipTimer);
  if (!topicPreview(node) || !topicMenu.hidden || topicDrag || pinching) { hideTooltip(); return; }
  $("tooltip-title").textContent = node.title;
  $("tooltip-description").textContent = topicPreview(node);
  tooltip.hidden = false;
  const bounds = anchor.getBoundingClientRect();
  const width = tooltip.offsetWidth, height = tooltip.offsetHeight;
  const left = Math.max(12, Math.min(innerWidth - width - 12, bounds.left));
  const below = bounds.bottom + 10;
  const top = below + height < innerHeight - 12 ? below : bounds.top - height - 10;
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${Math.max(12, Math.min(innerHeight - height - 12, top))}px`;
}
function transform() {
  scene.setAttribute("transform", `translate(${camera.x},${camera.y}) scale(${camera.scale})`);
  if (viewBounds) {
    const outside = camera.x + viewBounds.x * camera.scale < 0 ||
      camera.y + viewBounds.y * camera.scale < 0 ||
      camera.x + (viewBounds.x + viewBounds.width) * camera.scale > svg.clientWidth ||
      camera.y + (viewBounds.y + viewBounds.height) * camera.scale > svg.clientHeight;
    $("view-status").textContent = `${Math.round(camera.scale * 100)}%${outside ? t(" · Pan to explore or Fit all") :
      camera.scale < readableScale ? t(" · Overview") : ""}`;
  }
}
function fit(overview = false) {
  stopPresentationMotion();
  hideTooltip();
  closeMenu();
  if (!positions?.size) return;
  const bounds = scene.getBBox();
  const box = svg.getBoundingClientRect();
  const fittedScale = Math.max(.0001, Math.min(1.25,
    Math.max(1, box.width - 80) / Math.max(1, bounds.width),
    Math.max(1, box.height - 70) / Math.max(1, bounds.height)));
  camera.scale = overview ? fittedScale : Math.max(readableScale, fittedScale);
  const point = positions.get(selected);
  const center = camera.scale > fittedScale && point
    ? { x: point.x + nodeCard(model.nodes.get(selected).title).width / 2, y: point.y }
    : { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
  camera.x = box.width / 2 - center.x * camera.scale;
  camera.y = box.height / 2 - center.y * camera.scale;
  if (pinching && touches.size >= 2) pinch = { ...touchGeometry(), camera: { ...camera } };
  transform();
}
function zoom(factor, x = svg.clientWidth / 2, y = svg.clientHeight / 2) {
  stopPresentationMotion();
  hideTooltip();
  closeMenu();
  camera = zoomCamera(camera, factor, { x, y });
  transform();
}
function toggle(id) {
  if (!model.nodes.get(id)?.children.length) return;
  if (folded.has(id)) folded.delete(id);
  else {
    folded.add(id);
    if (selected !== id && ancestors(model, selected).includes(id)) selected = id;
  }
  render(true);
}
function select(id, advance = false) {
  selected = id;
  if (advance && presentation) {
    const next = advancePresentation(presentation.flow, presentation.index, id);
    if (next !== presentation.index) {
      presentation.index = next;
      showPresentationTarget();
      return;
    }
  }
  render(false, false);
}
function presentationTarget() {
  return presentation?.flow.steps[presentation.index + 1];
}
function stopPresentationMotion() {
  cancelAnimationFrame(presentationFrame);
  presentationFrame = undefined;
  for (const animation of presentationAnimations) animation.cancel();
  presentationAnimations = [];
}
function framePresentationView() {
  const ids = new Set([presentationCurrentTopic(presentation.flow, presentation.index) || selected, presentationTarget()?.[0],
    presentation.flow.steps[presentation.index - 1]?.[0]].filter(Boolean));
  for (const id of [...ids]) for (const ancestor of ancestors(model, id)) ids.add(ancestor);
  const cards = [...ids].filter(id => positions.has(id)).map(id => {
    const point = positions.get(id), card = nodeCard(model.nodes.get(id).title);
    return { x: point.x - 12, y: point.y - card.height / 2 - 12, right: point.x + card.width + 12, bottom: point.y + card.height / 2 + 12 };
  });
  const x = Math.min(...cards.map(card => card.x)), y = Math.min(...cards.map(card => card.y));
  const context = { x, y, width: Math.max(...cards.map(card => card.right)) - x, height: Math.max(...cards.map(card => card.bottom)) - y };
  return presentationCamera(camera, viewBounds, context, { width: svg.clientWidth, height: svg.clientHeight });
}
function showPresentationTarget(animate = true) {
  const smooth = animate && !reducedMotion.matches;
  const geometry = new Map();
  if (smooth) for (const node of scene.querySelectorAll("[data-motion]")) {
    const style = getComputedStyle(node);
    geometry.set(node.dataset.motion, { transform: style.transform, d: style.d });
  }
  stopPresentationMotion();
  focus = revealTopic(model, presentationCurrentTopic(presentation.flow, presentation.index) || selected, folded, focus);
  const target = presentationTarget();
  if (target) focus = revealTopic(model, target[0], folded, focus);
  render(false);
  const destination = framePresentationView();
  if (!smooth) {
    camera = destination;
    transform();
    return;
  }
  const duration = 500;
  for (const node of scene.querySelectorAll("[data-motion]")) {
    const before = geometry.get(node.dataset.motion), after = getComputedStyle(node);
    if (before && before.transform === after.transform && before.d === after.d) continue;
    const frames = !before ? [{ opacity: 0 }, { opacity: 1 }] : node.tagName === "path"
      ? [{ d: before.d }, { d: after.d }]
      : [{ transform: before.transform }, { transform: after.transform }];
    presentationAnimations.push(node.animate(frames, { duration, easing: "ease-in-out" }));
  }
  const origin = { ...camera };
  const started = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - started) / duration);
    const eased = progress * progress * (3 - 2 * progress);
    camera = {
      x: origin.x + (destination.x - origin.x) * eased,
      y: origin.y + (destination.y - origin.y) * eased,
      scale: origin.scale + (destination.scale - origin.scale) * eased
    };
    transform();
    if (progress < 1) presentationFrame = requestAnimationFrame(tick);
    else stopPresentationMotion();
  }
  presentationFrame = requestAnimationFrame(tick);
}
function renderPresentation() {
  const target = presentationTarget();
  const current = presentation?.flow.steps[presentation.index];
  $("presentation-flow").disabled = !bundled || Boolean(presentation);
  $("presentation-start").disabled = !bundled || Boolean(presentation) || !$("presentation-flow").value;
  $("presentation-active").hidden = !presentation;
  $("presentation-legend").hidden = !presentation;
  $("presentation-previous").disabled = !presentation || presentation.index <= 0;
  $("presentation-next").disabled = !target;
  $("presentation-find").disabled = !target;
  const nextStatus = !presentation ? "" : target
    ? t("Next: {title} · {minutes} min · step {step}/{total}", {
      title: model.nodes.get(target[0]).title, minutes: target[1],
      step: presentation.index + 2, total: presentation.flow.steps.length
    })
    : t("Presentation complete.");
  $("presentation-status").textContent = current
    ? `${t("Current: {title} · {minutes} min", { title: model.nodes.get(current[0]).title, minutes: current[1] })} · ${nextStatus}`
    : nextStatus;
}
function stepPresentation(direction) {
  if (!presentation) return;
  if (direction === 1) {
    const target = presentationTarget();
    if (target) select(target[0], true);
  } else if (presentation.index > 0) {
    presentation.index--;
    selected = presentation.flow.steps[presentation.index][0];
    showPresentationTarget();
  }
}
function moveTopic(id, dx, dy) {
  const adjustments = offsets[$("layout").value];
  const previous = adjustments.get(id) || { x: 0, y: 0 };
  adjustments.set(id, { x: previous.x + dx, y: previous.y + dy });
  const point = positions.get(id);
  point.x += dx;
  point.y += dy;
}
function wholeMap() {
  if (!model) return;
  focus = selected = model.root;
  render(true);
}
function focusBranch() {
  if (!model || selected === focus || !model.nodes.get(selected).children.length) return;
  focus = selected;
  folded.delete(focus);
  render(true);
}
function stepBranch(direction) {
  if (!model) return;
  const target = adjacentBranch(model, focus, direction);
  if (!target) return;
  selected = target;
  focusBranch();
}
function expandBranch() {
  if (!model) return;
  const visit = id => { folded.delete(id); model.nodes.get(id).children.forEach(visit); };
  visit(selected);
  render(true);
}
function closeMenu(restoreFocus = false) {
  if (topicMenu.hidden) return;
  const id = menuTarget;
  topicMenu.hidden = true;
  menuTarget = undefined;
  scene.querySelector(`[data-menu-topic="${id}"]`)?.setAttribute("aria-expanded", "false");
  if (restoreFocus) {
    scene.querySelector(`[data-topic="${id}"]`)?.focus({ preventScroll: true });
    hideTooltip();
  }
}
function openMenu(id, x, y) {
  select(id);
  menuTarget = id;
  $("topic-menu-title").textContent = model.nodes.get(id).title;
  topicMenu.querySelector('[data-action="focus"]').disabled =
    id === focus || !model.nodes.get(id).children.length;
  topicMenu.querySelector('[data-action="expand"]').disabled = !model.nodes.get(id).children.length;
  topicMenu.hidden = false;
  scene.querySelector(`[data-menu-topic="${id}"]`)?.setAttribute("aria-expanded", "true");
  topicMenu.style.left = `${Math.max(12, Math.min(innerWidth - topicMenu.offsetWidth - 12, x))}px`;
  topicMenu.style.top = `${Math.max(12, Math.min(innerHeight - topicMenu.offsetHeight - 12, y))}px`;
  topicMenu.querySelector('button:not(:disabled)').focus({ preventScroll: true });
}
function openMenuAtNode(id) {
  const bounds = scene.querySelector(`[data-topic="${id}"]`).getBoundingClientRect();
  openMenu(id, bounds.right, bounds.top);
}
function reveal(id) {
  focus = revealTopic(model, id, folded, focus);
  selected = id;
  render(true);
}
function closeSearch() {
  $("search-results").hidden = true;
}
function updateSearch() {
  const query = $("topic-search").value;
  const matches = model ? searchTopics(model, query) : [];
  $("search-matches").replaceChildren();
  $("search-status").textContent = matches.length
    ? t("{count} matching topics", { count: matches.length }) : t("No matching topics.");
  for (const node of matches) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = node.title;
    const path = document.createElement("small");
    path.textContent = ancestors(model, node.id).slice(0, -1).map(id => model.nodes.get(id).title).join(" / ");
    button.append(path);
    button.addEventListener("click", () => {
      $("topic-search").value = node.title;
      closeSearch();
      reveal(node.id);
      const point = positions.get(node.id);
      camera.x = svg.clientWidth / 2 - (point.x + nodeCard(node.title).width / 2) * camera.scale;
      camera.y = svg.clientHeight / 2 - point.y * camera.scale;
      transform();
      scene.querySelector(`[data-topic="${node.id}"]`).focus({ preventScroll: true });
      hideTooltip();
    });
    item.append(button);
    $("search-matches").append(item);
  }
  $("search-results").hidden = !model || !query.trim();
}
$("topic-search").addEventListener("input", updateSearch);
$("topic-search").addEventListener("focus", updateSearch);
$("topic-search").addEventListener("keydown", event => {
  if (event.isComposing || !["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) return;
  if ($("search-results").hidden) updateSearch();
  const buttons = $("search-matches").querySelectorAll("button");
  if (!buttons.length) return;
  event.preventDefault();
  if (event.key === "Enter") buttons[0].click();
  else buttons[event.key === "ArrowUp" ? buttons.length - 1 : 0].focus();
});
$("search-matches").addEventListener("keydown", event => {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const buttons = [...$("search-matches").querySelectorAll("button")];
  const index = buttons.indexOf(document.activeElement);
  const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 :
    (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
  buttons[next].focus();
});
$("topic-search-control").addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.isComposing) return;
  event.preventDefault();
  $("topic-search").focus();
  closeSearch();
});
$("topic-search-control").addEventListener("focusout", event => {
  if (!$("topic-search-control").contains(event.relatedTarget)) closeSearch();
});
document.addEventListener("pointerdown", event => {
  if (!$("topic-search-control").contains(event.target)) closeSearch();
});
function render(refit = false, relayout = true) {
  if (!model) return;
  stopPresentationMotion();
  if (relayout) previousTap = undefined;
  hideTooltip();
  closeMenu();
  const radial = $("layout").value === "radial" || $("layout").value === "orbit";
  const balanced = $("layout").value === "balanced";
  const selectedPath = ancestors(model, selected);
  const selectedPathIds = new Set(selectedPath);
  const activeBranch = focus === model.root && selectedPath[1]
    ? model.nodes.get(model.root).children.indexOf(selectedPath[1]) : -1;
  if (relayout) positions = layoutTree(model, focus, folded, $("layout").value, offsets[$("layout").value]);
  scene.replaceChildren();
  const branches = element("g");
  const crossLinks = element("g");
  const topics = element("g");
  scene.append(branches, crossLinks, topics);
  const cards = radial ? [...positions].map(([id, point]) => ({ id, point, ...nodeCard(model.nodes.get(id).title) })) : [];
  for (const [id, point] of positions) {
    const node = model.nodes.get(id);
    const color = colors[(point.branch + colors.length) % colors.length];
    const parent = positions.get(node.parent);
    const card = nodeCard(node.title);
    const { lines, width, height } = card;
    if (parent) {
      let path = `M${parent.x + width},${parent.y} C${parent.x + width + 30},${parent.y} ${point.x - 30},${point.y} ${point.x},${point.y}`;
      if (balanced && !offsets.balanced.size) {
        path = balancedConnector(parent, point, nodeCard(model.nodes.get(node.parent).title), card, point.side);
      } else if (radial) {
        path = hierarchyConnector(parent, point, nodeCard(model.nodes.get(node.parent).title), card,
          cards.filter(other => other.id !== id && other.id !== node.parent));
      } else if (offsets[$("layout").value].size) {
        path = curvedConnector(parent, point, nodeCard(model.nodes.get(node.parent).title), card);
      }
      const onSelectedPath = selectedPathIds.has(id) && selectedPathIds.has(node.parent);
      const muted = !presentation && radial && activeBranch >= 0 && point.branch !== activeBranch;
      branches.append(element("path", {
        d: path, class: `branch${onSelectedPath ? " branch-active" : ""}${muted ? " branch-muted" : ""}`, stroke: color,
        "data-motion": `branch:${id}`
      }));
    }
    const muted = !presentation && radial && id !== model.root && activeBranch >= 0 && point.branch !== activeBranch;
    const coverage = presentation ? presentationTopicState(presentation.flow, presentation.index, id) : undefined;
    const coverageLabel = coverage ? t(coverage === "outside" ? "Out of scope" : coverage === "covered" ? "Covered" : "Yet to cover") : "";
    const current = presentation && id === presentationCurrentTopic(presentation.flow, presentation.index);
    const topicLabel = current ? t("Current presentation topic: {title}", { title: node.title }) :
      id === presentationTarget()?.[0] ? t("Next presentation topic: {title}", { title: node.title }) : node.title;
    const group = element("g", {
      class: `node${id === selected ? " selected" : ""}${id === model.root ? " root" : ""}${selectedPathIds.has(id) && id !== selected ? " branch-ancestor" : ""}${muted ? " branch-muted" : ""}${coverage ? ` presentation-${coverage}` : ""}${current ? " presentation-current" : ""}${id === presentationTarget()?.[0] ? " presentation-next" : ""}`,
      transform: `translate(${point.x},${point.y})`, tabindex: "0", role: "button",
      "aria-label": coverage ? `${topicLabel}. ${coverageLabel}` : topicLabel,
      "aria-pressed": String(id === selected), "data-topic": id,
      "data-motion": `topic:${id}`,
      "aria-keyshortcuts": "Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight"
    });
    if (node.children.length) group.setAttribute("aria-expanded", String(!folded.has(id)));
    if (topicPreview(node)) {
      const descriptionId = `description-${id}`;
      group.setAttribute("aria-describedby", descriptionId);
      group.append(element("desc", { id: descriptionId }, topicPreview(node)));
      group.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch") showTooltip(node, group);
      });
      group.addEventListener("pointerleave", scheduleTooltipHide);
      group.addEventListener("focus", () => showTooltip(node, group));
      group.addEventListener("blur", scheduleTooltipHide);
    } else group.append(element("title", {}, node.title));
    group.append(element("rect", { x: 0, y: -height / 2, width, height, rx: 10 }));
    group.append(element("path", { d: `M1,${-height / 2 + 11} V${height / 2 - 11}`, stroke: color, "stroke-width": 4 }));
    const text = element("text", { x: 15, y: -(lines.length - 1) * 8.5 + 4 });
    lines.forEach((line, index) => text.append(element("tspan", { x: 15, dy: index ? 17 : 0 }, line)));
    group.append(text);
    if (current) group.append(element("circle", { class: "presentation-current-marker", cx: width - 12, cy: height / 2 - 12, r: 5, "aria-hidden": "true" }));
    group.addEventListener("click", () => { if (!dragged) select(id, true); });
    group.addEventListener("contextmenu", event => {
      event.preventDefault();
      openMenu(id, event.clientX, event.clientY);
    });
    group.addEventListener("keydown", event => {
      if (event.altKey && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        const step = (event.shiftKey ? 60 : 20) / camera.scale;
        selected = id;
        moveTopic(id, event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0,
          event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0);
        render(false, false);
        scene.querySelector(`[data-topic="${id}"]`)?.focus({ preventScroll: true });
        hideTooltip();
      } else if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
        event.preventDefault();
        openMenuAtNode(id);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select(id, true);
        scene.querySelector(`[data-topic="${id}"]`)?.focus({ preventScroll: true });
      }
    });
    topics.append(group);
    const menuButton = element("g", {
      class: `node-menu${muted ? " branch-muted" : ""}`, transform: `translate(${point.x + width - 16},${point.y - height / 2 + 16})`,
      tabindex: "0", role: "button", "aria-label": t("Actions for {title}", { title: node.title }),
      "aria-haspopup": "menu", "aria-controls": "topic-menu", "aria-expanded": "false",
      "data-menu-topic": id, "data-motion": `menu:${id}`
    });
    menuButton.append(element("rect", { x: -12, y: -12, width: 24, height: 24, rx: 5 }));
    for (const y of [-4, 0, 4]) menuButton.append(element("circle", { cy: y, r: 1.5 }));
    menuButton.addEventListener("click", () => openMenuAtNode(id));
    menuButton.addEventListener("contextmenu", event => {
      event.preventDefault();
      openMenu(id, event.clientX, event.clientY);
    });
    menuButton.addEventListener("keydown", event => {
      if (["Enter", " ", "ContextMenu"].includes(event.key) || (event.shiftKey && event.key === "F10")) {
        event.preventDefault();
        openMenuAtNode(id);
      }
    });
    topics.append(menuButton);
    if (node.children.length) {
      const center = positions.get(focus);
      const foldPoint = radial
        ? cardAnchor(point, { x: point.x * 2 - center.x, y: point.y * 2 - center.y }, card)
        : { x: point.x + (balanced && point.side < 0 ? 0 : width), y: point.y };
      const control = element("g", {
        class: `fold${muted ? " branch-muted" : ""}`, transform: `translate(${foldPoint.x},${foldPoint.y})`,
        role: "button", tabindex: "0", "aria-label": t(folded.has(id) ? "Expand {title}" : "Collapse {title}", { title: node.title }),
        "aria-expanded": String(!folded.has(id)), "data-motion": `fold:${id}`
      });
      control.append(element("circle", { r: 10, stroke: color }));
      control.append(element("text", { y: 5 }, folded.has(id) ? "+" : "-"));
      control.addEventListener("click", () => { if (!dragged) toggle(id); });
      control.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle(id);
          scene.querySelector(`[data-topic="${id}"]`)?.focus();
        }
      });
      topics.append(control);
    }
  }
  for (const link of visibleLinks(model, positions, selected, $("all-links").checked)) {
    const a = positions.get(link.source), b = positions.get(link.target);
    const bend = Math.max(a.x, b.x) + 290;
    let connection = `M${a.x + 230},${a.y + 14} C${bend},${a.y + 14} ${bend},${b.y - 14} ${b.x + 230},${b.y - 14}`;
    if (radial || balanced || offsets[$("layout").value].size) {
      connection = curvedConnector(a, b, nodeCard(model.nodes.get(link.source).title), nodeCard(model.nodes.get(link.target).title), 80, .15);
    }
    const path = element("path", {
      d: connection, class: "cross-link", "marker-end": "url(#arrow)",
      "data-motion": `cross:${link.source}:${link.target}`
    });
    crossLinks.append(path);
  }
  const selectedNode = model.nodes.get(selected);
  renderPresentation();
  $("selected-title").textContent = selectedNode.title;
  $("selected-description").textContent = selectedNode.description;
  renderSummary("selected", selectedNode);
  $("selected-talking-points").replaceChildren();
  $("talking-points").hidden = !selectedNode.talkingPoints.length && !selectedNode.sources.length;
  $("talking-points-title").hidden = !selectedNode.talkingPoints.length;
  $("selected-talking-points").hidden = !selectedNode.talkingPoints.length;
  for (const point of selectedNode.talkingPoints) {
    const item = document.createElement("li");
    item.textContent = point;
    $("selected-talking-points").append(item);
  }
  $("selected-sources").replaceChildren();
  $("topic-reading").hidden = !selectedNode.sources.length;
  appendReferences($("selected-sources"), selectedNode.sources);
  $("selected-path").textContent = ancestors(model, selected).map(id => model.nodes.get(id).title).join(" / ");
  const focusedPath = focus === model.root ? "" :
    `${t("Focused: {path}", { path: ancestors(model, focus).map(id => model.nodes.get(id).title).join(" / ") })} · `;
  $("breadcrumb").textContent = `${focusedPath}${t("Current branch: {path}", {
    path: selectedPath.map(id => model.nodes.get(id).title).join(" / ")
  })}`;
  $("focus").disabled = selected === focus || !model.nodes.get(selected).children.length;
  for (const [id, direction, label] of [
    ["previous-branch", -1, "Previous branch"],
    ["next-branch", 1, "Next branch"]
  ]) {
    const target = adjacentBranch(model, focus, direction);
    const button = $(id);
    button.hidden = focus === model.root;
    button.disabled = !target;
    button.title = target ? t("{label}: {title}", { label: t(label), title: model.nodes.get(target).title }) : t("{label}: no other sibling branches", { label: t(label) });
    button.setAttribute("aria-label", button.title);
  }
  $("count").textContent = t("{visible} of {total} topics", { visible: positions.size, total: model.nodes.size });
  $("reset-layout").disabled = !offsets[$("layout").value].size;
  const links = model.links.filter(link => link.source === selected || link.target === selected);
  $("link-count").textContent = `(${links.length})`;
  $("connections").replaceChildren();
  if (!links.length) {
    const note = document.createElement("p");
    note.className = "empty";
    note.textContent = t("No cross-links for this topic. Expand its branch to explore capabilities and tools.");
    $("connections").append(note);
  }
  for (const link of links) {
    const target = link.source === selected ? link.target : link.source;
    const card = document.createElement("article");
    card.className = "connection-card";
    const button = document.createElement("button");
    button.className = "connection";
    button.append(document.createTextNode(model.nodes.get(target).title));
    const detail = document.createElement("small");
    const branch = id => model.nodes.get(ancestors(model, id)[1] || model.root).title;
    detail.textContent = `${branch(link.source)} → ${branch(link.target)} · ${t(link.source === selected ? "Outgoing" : "Incoming")} · ${t(positions.has(target) ? "Go to topic" : "Reveal hidden topic")}`;
    button.append(detail);
    button.addEventListener("click", () => reveal(target));
    const label = document.createElement("p");
    label.className = "connection-label";
    label.textContent = link.label;
    card.append(button, label);
    if (link.description) {
      const explanation = document.createElement("p");
      explanation.className = "connection-explanation";
      explanation.textContent = link.description;
      card.append(explanation);
    }
    if (link.sources.length) {
      const reading = document.createElement("div");
      reading.className = "connection-sources";
      reading.setAttribute("aria-label", t("Microsoft follow-up reading"));
      appendReferences(reading, link.sources);
      card.append(reading);
    }
    $("connections").append(card);
  }
  viewBounds = scene.getBBox();
  transform();
  if (refit) fit();
}
function resetMapView() {
  previousTap = undefined;
  for (const adjustments of Object.values(offsets)) adjustments.clear();
  selected = focus = model.root;
  folded = new Set([...model.nodes.values()].filter(node => node.parent && node.children.length).map(node => node.id));
}
function load(source, isBundled) {
  const parsed = parseMarkdown(source);
  if (isBundled) validatePresentationFlows(parsed);
  if ($("relationship-dialog").open) $("relationship-dialog").close();
  model = parsed;
  $("topic-search").value = "";
  closeSearch();
  bundled = isBundled;
  presentation = undefined;
  resetMapView();
  $("error").hidden = true;
  render(true);
}
async function reload() {
  const request = ++loadRequest;
  const locale = language;
  try {
    const parsed = await fetchMap(locale);
    if (request !== loadRequest) return;
    load(parsed, true);
  } catch (error) { if (request === loadRequest) showError(error); }
}
async function fetchMap(locale) {
  const file = locale === "ja" ? "mindmap.ja.md" : "mindmap.md";
  const response = await fetch(file, { cache: "no-store" });
  if (!response.ok) throw new Error(translate(locale, "Cannot load {file} ({status}).", { file, status: response.status }));
  return response.text();
}
$("language").addEventListener("change", async event => {
  const next = event.target.value;
  const request = ++loadRequest;
  try {
    const parsed = bundled ? parseMarkdown(await fetchMap(next)) : model;
    if (bundled) validatePresentationFlows(parsed);
    if (request !== loadRequest) return;
    language = next;
    applyInterface(language);
    closeSearch();
    $("language").value = language;
    if (parsed) {
      if (model && parsed.nodes.has(selected) && parsed.nodes.has(focus)) {
        model = parsed;
        previousTap = undefined;
        render(false);
        openRelationships.refresh(model);
      } else if (bundled) await reload();
    }
    $("error").hidden = true;
    try { localStorage.setItem("mindmap-language", language); } catch (error) { console.warn("Cannot save language preference:", error); }
  } catch (error) {
    if (request !== loadRequest) return;
    $("language").value = language;
    showError(new Error(t("Cannot change language: {message}", { message: error.message })));
  }
});
$("reload").addEventListener("click", reload);
$("file").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  const request = ++loadRequest;
  try {
    const source = await file.text();
    if (request === loadRequest) load(source, false);
  } catch (error) { if (request === loadRequest) showError(error); }
  event.target.value = "";
});
$("home").addEventListener("click", wholeMap);
$("presentation-flow").addEventListener("change", renderPresentation);
$("presentation-start").addEventListener("click", () => {
  const flow = presentationFlows.find(item => item.id === $("presentation-flow").value);
  if (!model || !bundled || !flow) return;
  resetMapView();
  $("all-links").checked = false;
  camera = { x: 30, y: 30, scale: 1 };
  selected = flow.steps[0][0];
  presentation = { flow, index: -1 };
  showPresentationTarget(false);
});
$("presentation-next").addEventListener("click", () => stepPresentation(1));
$("presentation-previous").addEventListener("click", () => stepPresentation(-1));
$("presentation-find").addEventListener("click", () => { if (presentationTarget()) showPresentationTarget(); });
$("presentation-exit").addEventListener("click", () => { presentation = undefined; render(false, false); });
$("focus").addEventListener("click", focusBranch);
$("center-here").addEventListener("click", centerHere);
$("previous-branch").addEventListener("click", () => stepBranch(-1));
$("next-branch").addEventListener("click", () => stepBranch(1));
$("expand").addEventListener("click", expandBranch);
$("collapse").addEventListener("click", () => {
  if (!model) return;
  selected = focus;
  folded = new Set([...model.nodes.values()].filter(node => node.id !== focus && node.children.length).map(node => node.id));
  render(true);
});
$("fit").addEventListener("click", () => fit(true));
$("readable").addEventListener("click", () => fit());
$("reset-layout").addEventListener("click", () => {
  offsets[$("layout").value].clear();
  render(true);
});
$("plus").addEventListener("click", () => zoom(1.25));
$("minus").addEventListener("click", () => zoom(.8));
$("all-links").addEventListener("change", () => render(false, false));
$("layout").addEventListener("change", () => render(true));
svg.addEventListener("wheel", event => {
  event.preventDefault();
  stopPresentationMotion();
  previousTap = undefined;
  if (topicDrag || pan || pinching) return;
  hideTooltip();
  closeMenu();
  const box = svg.getBoundingClientRect();
  camera = wheelCamera(camera, event, { width: svg.clientWidth, height: svg.clientHeight },
    { x: event.clientX - box.left, y: event.clientY - box.top });
  transform();
}, { passive: false });
function touchGeometry() {
  const [a, b] = [...touches.values()];
  const box = svg.getBoundingClientRect();
  return {
    center: { x: (a.x + b.x) / 2 - box.left, y: (a.y + b.y) / 2 - box.top },
    distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
  };
}
svg.addEventListener("pointerdown", event => {
  stopPresentationMotion();
  if (!touches.size) suppressClick = false;
  if (event.pointerType !== "touch") return;
  touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (touches.size < 2 && !pinching) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (!pinching) {
    // A second finger changes the gesture, not the position of the first touched topic.
    endInteraction(undefined, true);
    pinching = true;
    hideTooltip();
    closeMenu();
  }
  suppressClick = true;
  if (!pinch && touches.size >= 2) pinch = { ...touchGeometry(), camera: { ...camera } };
  for (const id of touches.keys()) svg.setPointerCapture(id);
}, true);
svg.addEventListener("pointermove", event => {
  if (!touches.has(event.pointerId)) return;
  touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (!pinching) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (!pinch || touches.size < 2) return;
  const current = touchGeometry();
  camera = zoomCamera(pinch.camera, current.distance / pinch.distance, pinch.center, current.center);
  transform();
}, true);
function endTouch(event) {
  if (!touches.delete(event.pointerId) || !pinching) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  pinch = touches.size >= 2 ? { ...touchGeometry(), camera: { ...camera } } : undefined;
  // Wait for all fingers to lift before permitting another topic drag or tap.
  pinching = touches.size > 0;
}
svg.addEventListener("pointerup", endTouch, true);
svg.addEventListener("pointercancel", endTouch, true);
function clearTouches() {
  const ids = [...touches.keys()];
  touches.clear();
  pinch = undefined;
  pinching = false;
  for (const id of ids) if (svg.hasPointerCapture(id)) svg.releasePointerCapture(id);
}
svg.addEventListener("pointerdown", event => {
  hideTooltip();
  if (event.target.closest(".fold, .node-menu")) previousTap = undefined;
  if (event.button !== 0 || topicDrag || pan || pinching || event.target.closest(".fold, .node-menu")) return;
  suppressClick = false;
  dragged = false;
  const topic = event.target.closest(".node");
  if (topic) {
    event.preventDefault();
    const id = topic.dataset.topic;
    topicDrag = { id, pointer: event.pointerId, pointerType: event.pointerType, x: event.clientX, y: event.clientY,
      point: { ...positions.get(id) }, offset: offsets[$("layout").value].get(id) };
    topic.focus({ preventScroll: true });
  } else pan = { pointer: event.pointerId, x: event.clientX, y: event.clientY, cx: camera.x, cy: camera.y };
  svg.setPointerCapture(event.pointerId);
});
svg.addEventListener("pointermove", event => {
  if (topicDrag?.pointer === event.pointerId) {
    const dx = event.clientX - topicDrag.x, dy = event.clientY - topicDrag.y;
    if (!dragged && Math.hypot(dx, dy) <= 4) return;
    dragged = true;
    selected = topicDrag.id;
    const point = positions.get(topicDrag.id);
    moveTopic(topicDrag.id, topicDrag.point.x + dx / camera.scale - point.x,
      topicDrag.point.y + dy / camera.scale - point.y);
    svg.classList.add("moving-topic");
    if (!dragFrame) dragFrame = requestAnimationFrame(() => { dragFrame = undefined; render(false, false); });
    return;
  }
  if (pan?.pointer !== event.pointerId) return;
  const dx = event.clientX - pan.x, dy = event.clientY - pan.y;
  if (Math.hypot(dx, dy) > 3) dragged = true;
  camera.x = pan.cx + dx;
  camera.y = pan.cy + dy;
  transform();
});
function endInteraction(event, cancel = false) {
  const active = topicDrag || pan;
  if (!active || (event && active.pointer !== event.pointerId)) return;
  const drag = topicDrag;
  const moved = dragged;
  const tap = branchDoubleTap(previousTap, drag && event ? {
    id: drag.id, x: event.clientX, y: event.clientY, time: event.timeStamp,
    pointerType: drag.pointerType, moved, cancelled: cancel
  } : undefined);
  previousTap = tap.previous;
  topicDrag = pan = undefined;
  dragged = false;
  if (dragFrame) { cancelAnimationFrame(dragFrame); dragFrame = undefined; }
  svg.classList.remove("moving-topic");
  if (drag) {
    if (cancel) {
      positions.set(drag.id, drag.point);
      if (drag.offset) offsets[$("layout").value].set(drag.id, drag.offset);
      else offsets[$("layout").value].delete(drag.id);
    } else suppressClick = moved;
    if (tap.toggle) { selected = drag.id; toggle(drag.id); }
    else if (!cancel) select(drag.id, !moved);
    else render(false, false);
    if (!cancel) scene.querySelector(`[data-topic="${drag.id}"]`)?.focus({ preventScroll: true });
    hideTooltip();
  }
  if (svg.hasPointerCapture(active.pointer)) svg.releasePointerCapture(active.pointer);
}
svg.addEventListener("pointerup", event => endInteraction(event));
svg.addEventListener("pointercancel", event => endInteraction(event, true));
svg.addEventListener("lostpointercapture", event => endInteraction(event, true));
svg.addEventListener("click", event => {
  if (!suppressClick && !pinching) return;
  suppressClick = false;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
tooltip.addEventListener("pointerenter", () => clearTimeout(tooltipTimer));
tooltip.addEventListener("pointerleave", scheduleTooltipHide);
document.addEventListener("keydown", event => {
  if (presentation && !$("relationship-dialog").open && topicMenu.hidden && !topicDrag && !pan && !pinching && !panelDrag) {
    const direction = presentationShortcut(event);
    if (direction) {
      event.preventDefault();
      stepPresentation(direction);
    }
  }
  if (event.key === "Escape") {
    if (topicDrag || pan) { event.preventDefault(); endInteraction(undefined, true); }
    if (!topicMenu.hidden) { event.preventDefault(); closeMenu(true); }
    hideTooltip();
  }
});
document.addEventListener("pointerdown", event => {
  if (!topicMenu.contains(event.target)) closeMenu();
});
topicMenu.addEventListener("keydown", event => {
  const buttons = [...topicMenu.querySelectorAll('button:not(:disabled)')];
  const index = buttons.indexOf(document.activeElement);
  if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 :
      (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus({ preventScroll: true });
  } else if (event.key === "Tab") closeMenu(true);
});
topicMenu.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;
  const actions = { home: wholeMap, focus: focusBranch, expand: expandBranch, center: centerHere };
  const action = actions[button.dataset.action];
  closeMenu();
  action();
  if (!$("relationship-dialog").open) scene.querySelector(`[data-topic="${selected}"]`)?.focus({ preventScroll: true });
  hideTooltip();
});
function syncPanelWidth(width = panelWidth) {
  const max = Math.max(260, Math.min(720, main.clientWidth - 328));
  if (wideScreen.matches) {
    panelWidth = Math.round(Math.max(260, Math.min(max, width)));
    main.style.setProperty("--panel-width", `${panelWidth}px`);
  } else stopPanelResize();
  panelDivider.tabIndex = wideScreen.matches ? 0 : -1;
  panelDivider.setAttribute("aria-valuemax", String(max));
  panelDivider.setAttribute("aria-valuenow", String(panelWidth));
}
function stopPanelResize() {
  const drag = panelDrag;
  panelDrag = undefined;
  document.body.classList.remove("resizing-panel");
  if (drag && panelDivider.hasPointerCapture(drag.id)) panelDivider.releasePointerCapture(drag.id);
}
panelDivider.addEventListener("pointerdown", event => {
  if (!wideScreen.matches || event.button !== 0 || panelDrag) return;
  event.preventDefault();
  closeMenu();
  hideTooltip();
  panelDrag = { id: event.pointerId, x: event.clientX, width: panelWidth };
  panelDivider.setPointerCapture(event.pointerId);
  document.body.classList.add("resizing-panel");
});
panelDivider.addEventListener("pointermove", event => {
  if (panelDrag?.id === event.pointerId) syncPanelWidth(panelDrag.width + panelDrag.x - event.clientX);
});
panelDivider.addEventListener("pointerup", stopPanelResize);
panelDivider.addEventListener("pointercancel", stopPanelResize);
panelDivider.addEventListener("lostpointercapture", stopPanelResize);
panelDivider.addEventListener("keydown", event => {
  if (!wideScreen.matches || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  syncPanelWidth(event.key === "Home" ? 260 : event.key === "End" ? 720 :
    panelWidth + (event.key === "ArrowLeft" ? 20 : -20));
});
window.addEventListener("scroll", event => {
  if (!(event.target instanceof Node && tooltip.contains(event.target))) hideTooltip();
  if (!(event.target instanceof Node && topicMenu.contains(event.target))) closeMenu();
}, true);
window.addEventListener("blur", () => { closeMenu(); stopPanelResize(); endInteraction(undefined, true); clearTouches(); });
wideScreen.addEventListener("change", () => syncPanelWidth());
new ResizeObserver(() => syncPanelWidth()).observe(main);
new ResizeObserver(() => {
  hideTooltip();
  if (presentation && positions?.size) {
    stopPresentationMotion();
    camera = framePresentationView();
    transform();
  } else fit();
}).observe(svg);
reducedMotion.addEventListener("change", () => { if (presentation) showPresentationTarget(false); });
reload();
