import { useShallow } from 'zustand/react/shallow';
import { useEditor } from '../../../../store/editorStore';
import { ELEMENT_KIND, type CanvasElement, type Id } from '../../../../types';
import { Thumb } from './Thumb/Thumb';
import { eyeIcon, eyeOffIcon, lockedIcon, trashIcon, unlockedIcon } from './icons';
import * as S from './styles';

type Props = {
  id: Id;
  isDragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
};

export function LayerRow({ id, isDragging, onDragStart, onDragEnd }: Props) {
  const data = useEditor(
    useShallow((s) => {
      const el = s.elements.find((e) => e.id === id);
      if (!el) return null;
      return {
        kind: el.kind,
        hidden: el.hidden,
        locked: el.locked,
        text: el.kind === ELEMENT_KIND.TEXT ? el.text : null,
      };
    }),
  );
  const selected = useEditor((s) => s.selectedId === id);
  const selectElement = useEditor((s) => s.selectElement);
  const updateElement = useEditor((s) => s.updateElement);
  const deleteElement = useEditor((s) => s.deleteElement);

  if (!data) return null;
  const { kind, hidden, locked, text } = data;

  const toggleHidden = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateElement(id, { hidden: !hidden });
  };
  const toggleLocked = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateElement(id, { locked: !locked });
  };
  const onDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteElement(id);
  };

  return (
    <S.Row
      $selected={selected}
      $dragging={isDragging}
      onClick={() => selectElement(id)}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <Thumb id={id} />
      <S.Name $hidden={hidden}>{labelFor(kind, text)}</S.Name>
      <S.IconBtn $active={!hidden} onClick={toggleHidden} title={hidden ? 'Show' : 'Hide'}>
        {hidden ? eyeOffIcon : eyeIcon}
      </S.IconBtn>
      <S.IconBtn $active={locked} onClick={toggleLocked} title={locked ? 'Unlock' : 'Lock'}>
        {locked ? lockedIcon : unlockedIcon}
      </S.IconBtn>
      <S.IconBtn onClick={onDelete} title="Delete">
        {trashIcon}
      </S.IconBtn>
    </S.Row>
  );
}

function labelFor(kind: CanvasElement['kind'], text: string | null): string {
  switch (kind) {
    case ELEMENT_KIND.RECT:
      return 'Rectangle';
    case ELEMENT_KIND.CIRCLE:
      return 'Circle';
    case ELEMENT_KIND.TEXT:
      return text?.split('\n')[0] || 'Text';
    case ELEMENT_KIND.IMAGE:
      return 'Image';
  }
}
