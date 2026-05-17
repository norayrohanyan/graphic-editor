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
): Bounds {
  let { x, y, width, height } = start;
  if (dir.includes('w')) { x = start.x + dx; width = start.width - dx; }
  if (dir.includes('e')) { width = start.width + dx; }
  if (dir.includes('n')) { y = start.y + dy; height = start.height - dy; }
  if (dir.includes('s')) { height = start.height + dy; }

  // Proportional resize on corner handles when Shift is held.
  const isCorner = dir.length === 2;
  if (isCorner && shift) {
    const aspect = start.width / start.height;
    if (Math.abs(width - start.width) > Math.abs(height - start.height)) {
      const newHeight = width / aspect;
      if (dir.includes('n')) y = start.y + (start.height - newHeight);
      height = newHeight;
    } else {
      const newWidth = height * aspect;
      if (dir.includes('w')) x = start.x + (start.width - newWidth);
      width = newWidth;
    }
  }

  if (width < MIN_SIZE) {
    if (dir.includes('w')) x = start.x + start.width - MIN_SIZE;
    width = MIN_SIZE;
  }
  if (height < MIN_SIZE) {
    if (dir.includes('n')) y = start.y + start.height - MIN_SIZE;
    height = MIN_SIZE;
  }

  return { x, y, width, height };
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
