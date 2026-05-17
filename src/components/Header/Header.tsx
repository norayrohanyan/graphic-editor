import { useRef, useState } from 'react';
import { useEditor } from '../../store/editorStore';
import { useDomEvent } from '../../hooks/useDomEvent';
import { exportArtboard, type ExportFormat } from '../../lib/export';
import * as S from './styles';

export function Header() {
  const canUndo = useEditor((s) => s.past.length > 0);
  const canRedo = useEditor((s) => s.future.length > 0);
  const undo = useEditor((s) => s.undo);
  const redo = useEditor((s) => s.redo);

  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useDomEvent<MouseEvent>(
    'mousedown',
    (e) => {
      if (!menuOpen) return;
      if (!dropdownRef.current?.contains(e.target as Node)) setMenuOpen(false);
    },
    document,
  );

  const onExport = (format: ExportFormat) => {
    setMenuOpen(false);
    void exportArtboard(format);
  };

  return (
    <S.Bar>
      <S.Left>
        <S.Logo>
          <S.LogoMark>G</S.LogoMark>
          <S.LogoText>Graphic Maker</S.LogoText>
        </S.Logo>
        <S.FileNameBtn title="Rename">Untitled design</S.FileNameBtn>
      </S.Left>

      <S.Center>
        <S.IconBtn title="Undo (⌘Z)" disabled={!canUndo} onClick={undo}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 14L4 9l5-5" />
            <path d="M4 9h11a5 5 0 0 1 0 10h-4" />
          </svg>
        </S.IconBtn>
        <S.IconBtn title="Redo (⌘⇧Z)" disabled={!canRedo} onClick={redo}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 14l5-5-5-5" />
            <path d="M20 9H9a5 5 0 0 0 0 10h4" />
          </svg>
        </S.IconBtn>
      </S.Center>

      <S.Right>
        <S.GhostBtn>Share</S.GhostBtn>
        <S.DropdownWrap ref={dropdownRef}>
          <S.PrimaryBtn onClick={() => setMenuOpen((v) => !v)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </S.PrimaryBtn>
          {menuOpen && (
            <S.Menu>
              <S.MenuItem onClick={() => onExport('png')}>PNG image</S.MenuItem>
              <S.MenuItem onClick={() => onExport('pdf')}>PDF document</S.MenuItem>
            </S.Menu>
          )}
        </S.DropdownWrap>
      </S.Right>
    </S.Bar>
  );
}
