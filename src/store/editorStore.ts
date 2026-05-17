import { create } from 'zustand';
import {
  ELEMENT_KIND,
  type CanvasElement,
  type CircleElement,
  type DefaultableElementKind,
  type Id,
  type ImageElement,
  type RectElement,
  type TextElement,
} from '../types';

export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 5;
const ZOOM_STEP = 1.2;
const MAX_HISTORY = 50;

type Point = { x: number; y: number };
type ElementPatch = Partial<
  Omit<RectElement, 'id' | 'kind'> &
    Omit<CircleElement, 'id' | 'kind'> &
    Omit<TextElement, 'id' | 'kind'>
>;

type Snapshot = {
  elements: CanvasElement[];
  selectedId: Id | null;
};

type EditorState = {
  zoom: number;
  pan: Point;
  artboard: { width: number; height: number };
  elements: CanvasElement[];
  selectedId: Id | null;

  // History
  past: Snapshot[];
  future: Snapshot[];
  inTransaction: boolean;

  setZoom: (zoom: number) => void;
  setPan: (pan: Point) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  zoomAt: (multiplier: number, pivot: Point) => void;
  addElement: (kind: DefaultableElementKind) => void;
  addImage: (src: string) => void;
  selectElement: (id: Id | null) => void;
  updateElement: (id: Id, patch: ElementPatch) => void;
  deleteElement: (id: Id) => void;
  reorderElement: (id: Id, toIndex: number) => void;
  loadDocument: (artboard: { width: number; height: number }, elements: CanvasElement[]) => void;

  // History actions
  beginTransaction: () => void;
  endTransaction: () => void;
  undo: () => void;
  redo: () => void;
};

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

let transactionDirty = false;

function snapshot(get: () => EditorState) {
  const { elements, selectedId, past } = get();
  const trimmed = past.length >= MAX_HISTORY ? past.slice(1) : past;
  return {
    past: [...trimmed, { elements, selectedId }],
    future: [] as Snapshot[],
  };
}

function maybeSnapshot(get: () => EditorState) {
  const { inTransaction } = get();
  if (!inTransaction) return snapshot(get);
  if (transactionDirty) return {};
  transactionDirty = true;
  return snapshot(get);
}

export const useEditor = create<EditorState>((set, get) => ({
  zoom: 1,
  pan: { x: 0, y: 0 },
  artboard: { width: 800, height: 600 },
  elements: [],
  selectedId: null,

  past: [],
  future: [],
  inTransaction: false,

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

  addElement: (kind) => {
    const { artboard, elements } = get();
    const el = buildElement(kind, artboard);
    set({
      ...maybeSnapshot(get),
      elements: [...elements, el],
      selectedId: el.id,
    });
  },

  addImage: (src) => {
    // Load the image first so we can read natural dimensions and fit the
    // element into the artboard while preserving aspect ratio.
    const img = new Image();
    img.onload = () => {
      const { artboard, elements } = get();
      const maxW = artboard.width * 0.7;
      const maxH = artboard.height * 0.7;
      const scale = Math.min(maxW / img.width, maxH / img.height, 1);
      const width = img.width * scale;
      const height = img.height * scale;
      const el: ImageElement = {
        id: crypto.randomUUID(),
        kind: ELEMENT_KIND.IMAGE,
        x: (artboard.width - width) / 2,
        y: (artboard.height - height) / 2,
        width,
        height,
        rotation: 0,
        opacity: 1,
        hidden: false,
        locked: false,
        src,
      };
      set({
        ...maybeSnapshot(get),
        elements: [...elements, el],
        selectedId: el.id,
      });
    };
    img.src = src;
  },

  selectElement: (id) => set({ selectedId: id }),

  updateElement: (id, patch) => {
    set({
      ...maybeSnapshot(get),
      elements: get().elements.map((el) =>
        el.id === id ? { ...el, ...patch } : el,
      ),
    });
  },

  deleteElement: (id) => {
    const { elements, selectedId } = get();
    set({
      ...maybeSnapshot(get),
      elements: elements.filter((el) => el.id !== id),
      selectedId: selectedId === id ? null : selectedId,
    });
  },

  reorderElement: (id, toIndex) => {
    const { elements } = get();
    const from = elements.findIndex((el) => el.id === id);
    if (from === -1) return;
    const target = Math.max(0, Math.min(elements.length - 1, toIndex));
    if (from === target) return;
    const next = elements.slice();
    const [moved] = next.splice(from, 1);
    next.splice(target, 0, moved);
    set({
      ...maybeSnapshot(get),
      elements: next,
    });
  },

  // Replace the whole document: artboard dimensions, elements, view.
  // Used to apply a template. Snapshots history once so a single ⌘Z restores
  // whatever was on the canvas before.
  loadDocument: (artboard, elements) => {
    set({
      ...maybeSnapshot(get),
      artboard,
      elements,
      selectedId: null,
      zoom: 1,
      pan: centeredPanForArtboard(artboard),
    });
  },

  // ── History ────────────────────────────────────────────────────────────
  beginTransaction: () => {
    if (get().inTransaction) return;
    transactionDirty = false;
    set({ inTransaction: true });
  },

  endTransaction: () => {
    transactionDirty = false;
    set({ inTransaction: false });
  },

  undo: () => {
    const { past, future, elements, selectedId } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    set({
      past: past.slice(0, -1),
      future: [...future, { elements, selectedId }],
      elements: previous.elements,
      selectedId: previous.selectedId,
    });
  },

  redo: () => {
    const { past, future, elements, selectedId } = get();
    if (future.length === 0) return;
    const next = future[future.length - 1];
    set({
      past: [...past, { elements, selectedId }],
      future: future.slice(0, -1),
      elements: next.elements,
      selectedId: next.selectedId,
    });
  },
}));

function buildElement(
  kind: DefaultableElementKind,
  artboard: { width: number; height: number },
): CanvasElement {
  const id = crypto.randomUUID();
  const center = (size: { w: number; h: number }) => ({
    x: (artboard.width - size.w) / 2,
    y: (artboard.height - size.h) / 2,
  });

  switch (kind) {
    case ELEMENT_KIND.RECT: {
      const size = { w: 240, h: 160 };
      return {
        id,
        kind: ELEMENT_KIND.RECT,
        ...center(size),
        width: size.w,
        height: size.h,
        rotation: 0,
        opacity: 1,
        hidden: false,
        locked: false,
        fill: '#7c3aed',
        cornerRadius: 0,
      };
    }
    case ELEMENT_KIND.CIRCLE: {
      const size = { w: 180, h: 180 };
      return {
        id,
        kind: ELEMENT_KIND.CIRCLE,
        ...center(size),
        width: size.w,
        height: size.h,
        rotation: 0,
        opacity: 1,
        hidden: false,
        locked: false,
        fill: '#f59e0b',
      };
    }
    case ELEMENT_KIND.TEXT: {
      const size = { w: 320, h: 56 };
      return {
        id,
        kind: ELEMENT_KIND.TEXT,
        ...center(size),
        width: size.w,
        height: size.h,
        rotation: 0,
        opacity: 1,
        hidden: false,
        locked: false,
        text: 'Your text',
        fontSize: 32,
        fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
        fill: '#1c1c1e',
        fontWeight: 600,
        textAlign: 'center',
      };
    }
  }
}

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
