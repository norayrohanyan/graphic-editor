import { useRef } from 'react';
import { useEditor } from '../../store/editorStore';
import { ELEMENT_KIND, type Id } from '../../types';
import { RectContent } from './RectContent/RectContent';
import { CircleContent } from './CircleContent/CircleContent';
import { TextContent } from './TextContent/TextContent';
import * as S from './styles';

type Props = { id: Id };

type DragStart = {
  pointerX: number;
  pointerY: number;
  elX: number;
  elY: number;
};

export function Element({ id }: Props) {
  // Each element subscribes to its own slice — so a drag on one element
  // doesn't re-render any of its siblings.
  const el = useEditor((s) => s.elements.find((e) => e.id === id));
  const selected = useEditor((s) => s.selectedId === id);
  const selectElement = useEditor((s) => s.selectElement);
  const setElementPosition = useEditor((s) => s.setElementPosition);
  const dragStart = useRef<DragStart | null>(null);

  if (!el) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    selectElement(id);
    dragStart.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      elX: el.x,
      elY: el.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const zoom = useEditor.getState().zoom;
    const dx = (e.clientX - dragStart.current.pointerX) / zoom;
    const dy = (e.clientY - dragStart.current.pointerY) / zoom;
    setElementPosition(id, dragStart.current.elX + dx, dragStart.current.elY + dy);
  };

  const endDrag = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    dragStart.current = null;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // pointer already released
    }
  };

  const wrapperStyle: React.CSSProperties = {
    left: el.x,
    top: el.y,
    width: el.width,
    height: el.height,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
  };

  return (
    <S.Wrapper
      $selected={selected}
      style={wrapperStyle}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {el.kind === ELEMENT_KIND.RECT && <RectContent el={el} />}
      {el.kind === ELEMENT_KIND.CIRCLE && <CircleContent el={el} />}
      {el.kind === ELEMENT_KIND.TEXT && <TextContent el={el} />}
    </S.Wrapper>
  );
}
