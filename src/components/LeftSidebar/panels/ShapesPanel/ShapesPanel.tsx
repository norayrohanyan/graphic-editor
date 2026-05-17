import { useEditor } from '../../../../store/editorStore';
import { ELEMENT_KIND } from '../../../../types';
import * as S from './styles';

export function ShapesPanel() {
  const addElement = useEditor((s) => s.addElement);

  return (
    <S.TileGrid>
      <S.Tile onClick={() => addElement(ELEMENT_KIND.RECT)} title="Rectangle">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="#7c3aed">
          <rect x="6" y="10" width="28" height="20" rx="2" />
        </svg>
        Rectangle
      </S.Tile>
      <S.Tile onClick={() => addElement(ELEMENT_KIND.CIRCLE)} title="Circle">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="#f59e0b">
          <circle cx="20" cy="20" r="14" />
        </svg>
        Circle
      </S.Tile>
    </S.TileGrid>
  );
}
