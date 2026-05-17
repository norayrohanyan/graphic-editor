export type Id = string;

export const ELEMENT_KIND = {
  RECT: 'rect',
  CIRCLE: 'circle',
  TEXT: 'text',
  IMAGE: 'image',
} as const;

export type ElementKind = (typeof ELEMENT_KIND)[keyof typeof ELEMENT_KIND];
// Kinds that can be added with default values via `addElement(kind)`. Images
// need a `src` and natural dimensions, so they go through a separate flow.
export type DefaultableElementKind = Exclude<ElementKind, typeof ELEMENT_KIND.IMAGE>;

export type BaseElement = {
  id: Id;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number; // degrees
  opacity: number; // 0 to 1
  hidden: boolean;
  locked: boolean;
};

export type RectElement = BaseElement & {
  kind: 'rect';
  fill: string;
  cornerRadius: number;
};

export type CircleElement = BaseElement & {
  kind: 'circle';
  fill: string;
};

export type TextElement = BaseElement & {
  kind: 'text';
  text: string;
  fontSize: number;
  fontFamily: string;
  fill: string;
  fontWeight: number;
  textAlign: 'left' | 'center' | 'right';
};

export type ImageElement = BaseElement & {
  kind: 'image';
  src: string; // data URL or object URL
};

export type CanvasElement = RectElement | CircleElement | TextElement | ImageElement;
