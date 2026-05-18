import type { RefObject } from 'react';
import { anchoredResize, rotateVector, type AnchorFraction, type Box } from '../../../lib/geometry';

export type ResizeDir = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';
export type Bounds = Box;

export const MIN_SIZE = 10;

const ANCHOR_FOR: Record<ResizeDir, AnchorFraction> = {
  n:  { fx: 0.5, fy: 1 },
  s:  { fx: 0.5, fy: 0 },
  e:  { fx: 0,   fy: 0.5 },
  w:  { fx: 1,   fy: 0.5 },
  ne: { fx: 0,   fy: 1 },
  nw: { fx: 1,   fy: 1 },
  se: { fx: 0,   fy: 0 },
  sw: { fx: 1,   fy: 0 },
};

export function applyResize(
  start: Bounds,
  dir: ResizeDir,
  dx: number,
  dy: number,
  shift: boolean,
  rotationDeg = 0,
): Bounds {
  // Pointer delta arrives in screen frame; rotate into the box's local frame.
  const local = rotateVector(dx, dy, -rotationDeg);
  let width = start.width;
  let height = start.height;
  if (dir.includes('w')) width = start.width - local.x;
  if (dir.includes('e')) width = start.width + local.x;
  if (dir.includes('n')) height = start.height - local.y;
  if (dir.includes('s')) height = start.height + local.y;

  // Proportional resize on corner handles when Shift is held.
  if (dir.length === 2 && shift) {
    const aspect = start.width / start.height;
    if (Math.abs(width - start.width) > Math.abs(height - start.height)) {
      height = width / aspect;
    } else {
      width = height * aspect;
    }
  }

  if (width < MIN_SIZE) width = MIN_SIZE;
  if (height < MIN_SIZE) height = MIN_SIZE;

  return anchoredResize(start, width, height, ANCHOR_FOR[dir], rotationDeg);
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
