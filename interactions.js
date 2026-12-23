export function branchDoubleTap(previous, tap) {
  if (!tap || tap.moved || tap.cancelled || tap.pointerType !== "mouse") return { previous: undefined, toggle: false };
  const toggle = previous?.id === tap.id && tap.time - previous.time >= 0 &&
    tap.time - previous.time <= 500 && Math.hypot(tap.x - previous.x, tap.y - previous.y) <= 6;
  return { previous: toggle ? undefined : tap, toggle };
}

export function presentationShortcut(event) {
  if (event.defaultPrevented || event.repeat || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return 0;
  if (event.target?.closest?.("input, select, textarea, [contenteditable]:not([contenteditable='false']), [role='separator'], [role='slider'], dialog, [role='menu']")) return 0;
  return event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
}
