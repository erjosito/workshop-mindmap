export function branchDoubleTap(previous, tap) {
  if (!tap || tap.moved || tap.cancelled || tap.pointerType !== "mouse") return { previous: undefined, toggle: false };
  const toggle = previous?.id === tap.id && tap.time - previous.time >= 0 &&
    tap.time - previous.time <= 500 && Math.hypot(tap.x - previous.x, tap.y - previous.y) <= 6;
  return { previous: toggle ? undefined : tap, toggle };
}
