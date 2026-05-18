import type { RefObject } from 'react';

export type ResizeDir = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';
export type Bounds = { x: number; y: number; width: number; height: number };

export const MIN_SIZE = 10;

export function applyResize(
  start: Bounds,
  dir: ResizeDir,
  dx: number,
  dy: number,
  shift: boolean,
  rotationDeg = 0,
): Bounds {
  const theta = (rotationDeg * Math.PI) / 180;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const ldx = dx * cos + dy * sin;
  const ldy = -dx * sin + dy * cos;

  let lx = 0;
  let ly = 0;
  let width = start.width;
  let height = start.height;
  if (dir.includes('w')) { lx = ldx; width = start.width - ldx; }
  if (dir.includes('e')) { width = start.width + ldx; }
  if (dir.includes('n')) { ly = ldy; height = start.height - ldy; }
  if (dir.includes('s')) { height = start.height + ldy; }

  // Proportional resize on corner handles when Shift is held.
  const isCorner = dir.length === 2;
  if (isCorner && shift) {
    const aspect = start.width / start.height;
    if (Math.abs(width - start.width) > Math.abs(height - start.height)) {
      const newHeight = width / aspect;
      if (dir.includes('n')) ly = start.height - newHeight;
      height = newHeight;
    } else {
      const newWidth = height * aspect;
      if (dir.includes('w')) lx = start.width - newWidth;
      width = newWidth;
    }
  }

  if (width < MIN_SIZE) {
    if (dir.includes('w')) lx = start.width - MIN_SIZE;
    width = MIN_SIZE;
  }
  if (height < MIN_SIZE) {
    if (dir.includes('n')) ly = start.height - MIN_SIZE;
    height = MIN_SIZE;
  }

  const localCenterDx = lx + width / 2 - start.width / 2;
  const localCenterDy = ly + height / 2 - start.height / 2;
  const screenCenterDx = localCenterDx * cos - localCenterDy * sin;
  const screenCenterDy = localCenterDx * sin + localCenterDy * cos;
  const newCx = start.x + start.width / 2 + screenCenterDx;
  const newCy = start.y + start.height / 2 + screenCenterDy;
  return { x: newCx - width / 2, y: newCy - height / 2, width, height };
}

export function endDrag<T>(ref: RefObject<T | null>, e: React.PointerEvent) {
  if (!ref.current) return;
  ref.current = null;
  try {
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  } catch {
    /* already released */
  }
}

export const rad2deg = (rad: number) => (rad * 180) / Math.PI;
