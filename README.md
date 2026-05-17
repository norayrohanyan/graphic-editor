# Graphic Editor

A web-based graphic design editor. Drag, resize, rotate, edit properties, manage layers, and export to PNG/PDF — all in the browser.

> Built as a portfolio piece to demonstrate state management, rendering performance, and editor-UX patterns in React.

---

## Features

**Canvas**

- Pan with Space + drag, middle-click drag, or two-finger scroll
- Zoom with ⌘+scroll (cursor-pivoted), ⌘+ / ⌘− buttons, or click % to fit
- Min/max zoom 10% / 500%

**Elements**

- Rectangles, circles, text, image uploads, decorative SVG graphics
- Drag to move, 8 corner/edge handles for resize, 1 handle for rotation
- Hold Shift while resizing for proportional scaling
- Lock or hide individual elements

**Properties panel**

- Position, size, rotation, opacity, fill color, corner radius
- Text content, font size, weight, alignment
- Native color picker with 9 preset swatches

**Layers**

- Visual list with mini-previews of each element
- Drag rows to reorder z-index
- Hide / lock / delete per layer

**History**

- Undo / redo with ⌘Z and ⌘⇧Z
- Continuous gestures (drag, resize, rotate, slider drag, typing session) collapse into a single history entry
- 50-step depth

**Export**

- Download as PNG (2× pixel density) or PDF
- Four starter templates: Poster, Social Post, Business Card, Web Banner

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite** with **SWC** plugin
- **Zustand** for state
- **styled-components** for styling, with a typed `ThemeProvider`
- **html-to-image** + **jsPDF** for export

No canvas library — every element is a real DOM node with CSS transforms.

---

## Architecture highlights

A few decisions worth calling out:

### Per-field store subscriptions

Each input in the properties panel is its own subscribing component reading a single primitive via a Zustand selector. Resizing an element doesn't re-render the rotation field, opacity slider, or fill picker — only the X/Y inputs that actually changed. Same pattern in the layers panel: each row subscribes to its own element data.

### Imperative pan/zoom

The canvas transform is applied directly to the DOM via `useEditor.subscribe`, bypassing React's render cycle entirely. Pan and scroll-wheel zoom run at 60fps with zero React renders for the whole canvas tree.

### Gesture-coalescing undo

Continuous gestures snapshot history once at the start, not on every frame. A 200-frame drag becomes one undo step. Achieved with a lazy snapshot pattern: `beginTransaction()` flips a module-level dirty flag, and `maybeSnapshot()` only captures state on the first mutation inside the transaction.

### CSS transforms for everything

Element position uses `transform: translate(x, y) rotate(deg)` rather than `top` / `left` — composite-only updates that stay on the GPU. Resize uses width/height (needs layout, can't avoid). The cursor-pivoted zoom math (`pan = pivot - (pivot - pan) * k`) keeps the pixel under the cursor stable during ⌘+scroll zoom.

### Element model

Elements are a plain array in the store. Order = z-index (no separate field). Reorder = `splice`. Each element is a discriminated union (`rect | circle | text | image`) with a `BaseElement` providing shared `x / y / width / height / rotation / opacity / hidden / locked` fields.

---

## Running locally

Requires **Node 22+**.

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

To build for production:

```bash
npm run build
npm run preview
```

---

## Project structure

```
src/
├── components/                React components organized by feature
│   ├── Header/                Top bar (file name, undo/redo, download)
│   ├── LeftSidebar/           Tools rail + per-tool panels
│   │   └── panels/            Templates · Elements · Text · Shapes · Uploads
│   ├── CanvasArea/            Viewport, TransformLayer, ArtboardLayer, StatusBar
│   ├── RightPanel/            Properties + Layers tabs
│   │   ├── PropertiesPanel/   Common · Rect · Text properties, with field controls
│   │   └── LayersPanel/       Reorderable list of LayerRow + Thumb
│   └── Element/               Element renderer + content per kind + Handles
├── store/
│   ├── editorStore.ts         Zustand store: elements, selection, history, view
│   └── transactions.ts        tx.begin / tx.end + spreadable handler bundles
├── hooks/
│   └── useDomEvent.ts         Stable-ref DOM event subscription
├── lib/
│   └── export.ts              PNG and PDF export
├── elements/
│   └── decorative.ts          Decorative SVG graphics
├── templates/
│   └── templates.ts           Starter design templates
├── theme.ts                   Design tokens
├── GlobalStyle.ts             Resets + base typography
└── types.ts                   CanvasElement union, ELEMENT_KIND constants
```

---

## Keyboard shortcuts

| Action | Shortcut |
|---|---|
| Pan | Space + drag · middle-click drag |
| Zoom in / out | ⌘ + scroll · ⌘+ · ⌘− |
| Fit / reset view | ⌘0 · click the % label |
| Delete selected | Delete · Backspace |
| Clear selection | Escape |
| Undo / redo | ⌘Z · ⌘⇧Z |
| Proportional resize | Hold Shift while dragging a corner |

---

## Roadmap

- Multi-select + group operations
- Snap-to-grid + alignment guides
- Stroke / border properties for shapes
- Image filters (blur, brightness, contrast)
- More font families
- Cloud save + share links
