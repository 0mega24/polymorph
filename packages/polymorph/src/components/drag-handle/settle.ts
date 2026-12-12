// Sheet heights per ms (1 height per second): a faster downward release is a flick, whatever the distance.
const FLICK = 0.001;
// How far below the first point (in sheet heights) a slow release closes the sheet instead of snapping back.
const CLOSE_MARGIN = 0.3;

/**
 * Where a sheet goes on release. `points` are the visible parts at rest (smallest first), `visible` is the part
 * shown now (0..1), `velocity` is in sheet heights per ms, positive = down.
 */
export function settle(points: readonly number[], visible: number, velocity: number): number | "close" {
  if (velocity > FLICK) {
    return points.findLast((point) => point < visible) ?? "close";
  }
  const [first = 1] = points;
  if (visible < first - CLOSE_MARGIN) {
    return "close";
  }
  return points.toSorted((a, b) => Math.abs(a - visible) - Math.abs(b - visible))[0] ?? first;
}
