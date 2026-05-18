export const TOOL = {
  TEMPLATES: 'templates',
  ELEMENTS: 'elements',
  TEXT: 'text',
  SHAPES: 'shapes',
  UPLOADS: 'uploads',
} as const;

export type Tool = (typeof TOOL)[keyof typeof TOOL];

export type ToolDef = {
  id: Tool;
  label: string;
  icon: React.ReactNode;
  panel: React.ReactNode;
};
