import { useState } from 'react';
import { ShapesPanel } from './panels/ShapesPanel/ShapesPanel';
import { TextPanel } from './panels/TextPanel/TextPanel';
import * as S from './styles';

const TOOL = {
  TEMPLATES: 'templates',
  ELEMENTS: 'elements',
  TEXT: 'text',
  SHAPES: 'shapes',
  UPLOADS: 'uploads',
} as const;

type Tool = (typeof TOOL)[keyof typeof TOOL];

type ToolDef = {
  id: Tool;
  label: string;
  icon: React.ReactNode;
  panel: React.ReactNode;
};

const TemplatesPanel = () => <S.Placeholder>Browse starter templates.</S.Placeholder>;
const ElementsPanel = () => <S.Placeholder>Drag elements onto the canvas.</S.Placeholder>;
const UploadsPanel = () => <S.Placeholder>Upload your own images.</S.Placeholder>;

const tools: ToolDef[] = [
  {
    id: TOOL.TEMPLATES,
    label: 'Templates',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
    panel: <TemplatesPanel />,
  },
  {
    id: TOOL.ELEMENTS,
    label: 'Elements',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
    panel: <ElementsPanel />,
  },
  {
    id: TOOL.TEXT,
    label: 'Text',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" y1="20" x2="15" y2="20" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </svg>
    ),
    panel: <TextPanel />,
  },
  {
    id: TOOL.SHAPES,
    label: 'Shapes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="9" height="9" rx="1" />
        <circle cx="17" cy="17" r="4" />
      </svg>
    ),
    panel: <ShapesPanel />,
  },
  {
    id: TOOL.UPLOADS,
    label: 'Uploads',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
    panel: <UploadsPanel />,
  },
];

export function LeftSidebar() {
  const [active, setActive] = useState<Tool>(TOOL.SHAPES);
  const activeTool = tools.find((t) => t.id === active);

  return (
    <S.Sidebar>
      <S.Rail>
        {tools.map((t) => (
          <S.ToolBtn
            key={t.id}
            $active={active === t.id}
            onClick={() => setActive(t.id)}
            title={t.label}
          >
            <S.ToolIcon>{t.icon}</S.ToolIcon>
            <S.ToolLabel>{t.label}</S.ToolLabel>
          </S.ToolBtn>
        ))}
      </S.Rail>

      <S.Panel>
        <S.PanelHeader>
          <S.PanelTitle>{activeTool?.label}</S.PanelTitle>
        </S.PanelHeader>
        <S.PanelBody>{activeTool?.panel}</S.PanelBody>
      </S.Panel>
    </S.Sidebar>
  );
}
