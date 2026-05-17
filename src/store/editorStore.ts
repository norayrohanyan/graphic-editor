import { create } from 'zustand';

export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 5;
const ZOOM_STEP = 1.2;

type Point = { x: number; y: number };

type EditorState = {
  zoom: number;
  pan: Point;
  artboard: { width: number; height: number };

  setZoom: (zoom: number) => void;
  setPan: (pan: Point) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  zoomAt: (multiplier: number, pivot: Point) => void;
};

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

export const useEditor = create<EditorState>((set, get) => ({
  zoom: 1,
  pan: { x: 0, y: 0 },
  artboard: { width: 800, height: 600 },

  setZoom: (zoom) => set({ zoom: clamp(zoom, MIN_ZOOM, MAX_ZOOM) }),
  setPan: (pan) => set({ pan }),

  zoomIn: () => {
    const { zoom, zoomAt } = get();
    const target = clamp(zoom * ZOOM_STEP, MIN_ZOOM, MAX_ZOOM);
    zoomAt(target / zoom, viewportCenterPivot());
  },
  zoomOut: () => {
    const { zoom, zoomAt } = get();
    const target = clamp(zoom / ZOOM_STEP, MIN_ZOOM, MAX_ZOOM);
    zoomAt(target / zoom, viewportCenterPivot());
  },
  resetView: () => set({ zoom: 1, pan: centeredPanForArtboard(get().artboard) }),

  zoomAt: (multiplier, pivot) => {
    const { zoom, pan } = get();
    const newZoom = clamp(zoom * multiplier, MIN_ZOOM, MAX_ZOOM);
    if (newZoom === zoom) return;
    const k = newZoom / zoom;
    set({
      zoom: newZoom,
      pan: {
        x: pivot.x - (pivot.x - pan.x) * k,
        y: pivot.y - (pivot.y - pan.y) * k,
      },
    });
  },
}));

// Helpers
function viewportRect(): DOMRect | null {
  const el = document.querySelector('[data-viewport="canvas"]');
  return el ? el.getBoundingClientRect() : null;
}

function viewportCenterPivot(): Point {
  const r = viewportRect();
  return r ? { x: r.width / 2, y: r.height / 2 } : { x: 0, y: 0 };
}

function centeredPanForArtboard(art: { width: number; height: number }): Point {
  const r = viewportRect();
  if (!r) return { x: 0, y: 0 };
  return { x: (r.width - art.width) / 2, y: (r.height - art.height) / 2 };
}
