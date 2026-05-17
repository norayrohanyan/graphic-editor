import { useEditor } from '../../../store/editorStore';
import { ELEMENT_KIND } from '../../../types';
import { CommonProperties } from './CommonProperties';
import { RectProperties } from './RectProperties';
import { TextProperties } from './TextProperties';
import * as S from './styles';

export function PropertiesPanel() {
  const selectedId = useEditor((s) => s.selectedId);
  const kind = useEditor((s) => {
    if (!s.selectedId) return null;
    return s.elements.find((e) => e.id === s.selectedId)?.kind ?? null;
  });

  if (!selectedId || !kind) {
    return <S.Empty>Select an element to edit its properties.</S.Empty>;
  }

  return (
    <>
      <CommonProperties id={selectedId} />
      {kind === ELEMENT_KIND.RECT && <RectProperties id={selectedId} />}
      {kind === ELEMENT_KIND.TEXT && <TextProperties id={selectedId} />}
    </>
  );
}
