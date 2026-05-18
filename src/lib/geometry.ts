export type Box = { x: number; y: number; width: number; height: number };

// Anchor expressed in local-frame fractions: (0,0) = local top-left,
// (1,1) = local bottom-right, (0.5, 0) = top-edge midpoint.
export type AnchorFraction = { fx: number; fy: number };

export const deg2rad = (deg: number) => (deg * Math.PI) / 180;
export const rad2deg = (rad: number) => (rad * 180) / Math.PI;

// Rotate a 2D vector by `angleDeg`. Pass a negative angle to inverse-rotate
// (e.g. converting a screen-space delta into a rotated box's local frame).
export function rotateVector(dx: number, dy: number, angleDeg: number) {
  const theta = deg2rad(angleDeg);
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return { x: dx * cos - dy * sin, y: dx * sin + dy * cos };
}

// Resize a box that rotates around its center, keeping the chosen anchor
// point pinned on screen. Solves:
//   oldCenter + R(θ)·oldAnchorLocal = newCenter + R(θ)·newAnchorLocal
// for newCenter, then derives the new top-left.
export function anchoredResize(
  start: Box,
  newWidth: number,
  newHeight: number,
  anchor: AnchorFraction,
  rotationDeg: number,
): Box {
  const dlx = (anchor.fx - 0.5) * (start.width - newWidth);
  const dly = (anchor.fy - 0.5) * (start.height - newHeight);
  const screen = rotateVector(dlx, dly, rotationDeg);
  const newCx = start.x + start.width / 2 + screen.x;
  const newCy = start.y + start.height / 2 + screen.y;
  return {
    x: newCx - newWidth / 2,
    y: newCy - newHeight / 2,
    width: newWidth,
    height: newHeight,
  };
}
