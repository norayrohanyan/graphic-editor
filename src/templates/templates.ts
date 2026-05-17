import type {
  CanvasElement,
  CircleElement,
  RectElement,
  TextElement,
} from '../types';

export type Template = {
  id: string;
  name: string;
  width: number;
  height: number;
  build: () => CanvasElement[];
};

// ── Element factory helpers ────────────────────────────────────────────────

const base = { rotation: 0, opacity: 1, hidden: false, locked: false };
const FONT = '-apple-system, BlinkMacSystemFont, sans-serif';

function rect(p: {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  cornerRadius?: number;
}): RectElement {
  return {
    id: crypto.randomUUID(),
    kind: 'rect',
    ...base,
    ...p,
    cornerRadius: p.cornerRadius ?? 0,
  };
}

function circle(p: {
  x: number;
  y: number;
  size: number;
  fill: string;
}): CircleElement {
  return {
    id: crypto.randomUUID(),
    kind: 'circle',
    ...base,
    x: p.x,
    y: p.y,
    width: p.size,
    height: p.size,
    fill: p.fill,
  };
}

function text(p: {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  fontSize: number;
  fill?: string;
  fontWeight?: number;
  textAlign?: TextElement['textAlign'];
}): TextElement {
  return {
    id: crypto.randomUUID(),
    kind: 'text',
    ...base,
    x: p.x,
    y: p.y,
    width: p.width,
    height: p.height,
    text: p.text,
    fontSize: p.fontSize,
    fontFamily: FONT,
    fill: p.fill ?? '#1c1c1e',
    fontWeight: p.fontWeight ?? 600,
    textAlign: p.textAlign ?? 'left',
  };
}

// ── Templates ──────────────────────────────────────────────────────────────

export const TEMPLATES: Template[] = [
  {
    id: 'poster',
    name: 'Poster',
    width: 600,
    height: 800,
    build: () => [
      rect({ x: 0, y: 0, width: 600, height: 800, fill: '#1c1c1e' }),
      rect({ x: 60, y: 110, width: 70, height: 6, fill: '#f59e0b' }),
      text({
        x: 60, y: 140, width: 480, height: 180,
        text: 'SUMMER\nSALE',
        fontSize: 78,
        fill: '#ffffff',
        fontWeight: 700,
      }),
      text({
        x: 60, y: 340, width: 480, height: 32,
        text: 'Up to 50% off everything',
        fontSize: 20,
        fill: '#a3a3a3',
        fontWeight: 500,
      }),
      circle({ x: 360, y: 560, size: 200, fill: '#7c3aed' }),
      text({
        x: 60, y: 720, width: 480, height: 24,
        text: 'JUNE 1 — JULY 15',
        fontSize: 14,
        fill: '#a3a3a3',
        fontWeight: 600,
      }),
    ],
  },

  {
    id: 'social-post',
    name: 'Social Post',
    width: 600,
    height: 600,
    build: () => [
      rect({ x: 0, y: 0, width: 600, height: 600, fill: '#ede9fe' }),
      circle({ x: -60, y: -60, size: 280, fill: '#7c3aed' }),
      circle({ x: 460, y: 420, size: 220, fill: '#c4b5fd' }),
      text({
        x: 60, y: 220, width: 480, height: 160,
        text: '“Design is\nthinking made\nvisual.”',
        fontSize: 40,
        fill: '#1c1c1e',
        fontWeight: 700,
        textAlign: 'left',
      }),
      text({
        x: 60, y: 440, width: 480, height: 24,
        text: '— Saul Bass',
        fontSize: 16,
        fill: '#6b7280',
        fontWeight: 500,
      }),
    ],
  },

  {
    id: 'business-card',
    name: 'Business Card',
    width: 800,
    height: 500,
    build: () => [
      rect({ x: 0, y: 0, width: 800, height: 500, fill: '#ffffff' }),
      rect({ x: 0, y: 0, width: 220, height: 500, fill: '#7c3aed' }),
      circle({ x: 60, y: 60, size: 100, fill: '#ffffff' }),
      text({
        x: 260, y: 130, width: 480, height: 56,
        text: 'Jane Doe',
        fontSize: 44,
        fill: '#1c1c1e',
        fontWeight: 700,
      }),
      text({
        x: 260, y: 200, width: 480, height: 28,
        text: 'Product Designer',
        fontSize: 18,
        fill: '#6b7280',
        fontWeight: 500,
      }),
      text({
        x: 260, y: 320, width: 480, height: 24,
        text: 'jane@example.com',
        fontSize: 14,
        fill: '#1c1c1e',
        fontWeight: 500,
      }),
      text({
        x: 260, y: 350, width: 480, height: 24,
        text: '+1 (555) 123 4567',
        fontSize: 14,
        fill: '#1c1c1e',
        fontWeight: 500,
      }),
    ],
  },

  {
    id: 'banner',
    name: 'Web Banner',
    width: 1200,
    height: 400,
    build: () => [
      rect({ x: 0, y: 0, width: 1200, height: 400, fill: '#0f172a' }),
      circle({ x: 80, y: 110, size: 180, fill: '#7c3aed' }),
      text({
        x: 320, y: 130, width: 760, height: 60,
        text: 'Ship faster.\nDesign smarter.',
        fontSize: 44,
        fill: '#ffffff',
        fontWeight: 700,
      }),
      text({
        x: 320, y: 280, width: 760, height: 28,
        text: 'A modern toolkit for product teams.',
        fontSize: 18,
        fill: '#cbd5e1',
        fontWeight: 500,
      }),
    ],
  },
];
