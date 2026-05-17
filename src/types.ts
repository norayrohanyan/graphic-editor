export type Id = string;

export const ELEMENT_KIND = {
  RECT: 'rect',
  CIRCLE: 'circle',
  TEXT: 'text',
} as const;

export type ElementKind = (typeof ELEMENT_KIND)[keyof typeof ELEMENT_KIND];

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

export type CanvasElement = RectElement | CircleElement | TextElement;
