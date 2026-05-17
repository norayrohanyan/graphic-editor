import { useShallow } from 'zustand/react/shallow';
import { useEditor } from '../../../store/editorStore';
import { Element } from '../../Element/Element';
import * as S from './styles';

export function ArtboardLayer() {
  const artboard = useEditor((s) => s.artboard);
  // Only the list of IDs — re-renders only on add/remove/reorder, not on
  // per-element position/property changes.
  const elementIds = useEditor(useShallow((s) => s.elements.map((e) => e.id)));
  const selectElement = useEditor((s) => s.selectElement);

  return (
    <S.Artboard
      data-artboard="canvas"
      style={{ width: artboard.width, height: artboard.height }}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) selectElement(null);
      }}
    >
      {elementIds.length === 0 && <S.Empty>Your design starts here</S.Empty>}
      {elementIds.map((id) => (
        <Element key={id} id={id} />
      ))}
    </S.Artboard>
  );
}
