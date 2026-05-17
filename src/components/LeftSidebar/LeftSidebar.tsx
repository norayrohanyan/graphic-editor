import { useState } from 'react';
import * as S from './styles';

type Tool = 'templates' | 'elements' | 'text' | 'uploads' | 'shapes';

const tools: { id: Tool; label: string; icon: React.ReactNode }[] = [
  {
    id: 'templates',
    label: 'Templates',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: 'elements',
    label: 'Elements',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
  },
  {
    id: 'text',
    label: 'Text',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" y1="20" x2="15" y2="20" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </svg>
    ),
  },
  {
    id: 'shapes',
    label: 'Shapes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="9" height="9" rx="1" />
        <circle cx="17" cy="17" r="4" />
      </svg>
    ),
  },
  {
    id: 'uploads',
    label: 'Uploads',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
];

const placeholderText: Record<Tool, string> = {
  templates: 'Browse starter templates.',
  elements: 'Drag elements onto the canvas.',
  text: 'Add headings, body text, and more.',
  shapes: 'Rectangles, circles, lines, and arrows.',
  uploads: 'Upload your own images.',
};

export function LeftSidebar() {
  const [active, setActive] = useState<Tool>('templates');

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
          <S.PanelTitle>{tools.find((t) => t.id === active)?.label}</S.PanelTitle>
        </S.PanelHeader>
        <S.PanelBody>
          <S.Placeholder>{placeholderText[active]}</S.Placeholder>
        </S.PanelBody>
      </S.Panel>
    </S.Sidebar>
  );
}
