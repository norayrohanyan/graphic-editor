import { useRef } from 'react';
import { useEditor } from '../../store/editorStore';
import { tx } from '../../store/transactions';
import { ELEMENT_KIND, type Id } from '../../types';
import { RectContent } from './RectContent/RectContent';
import { CircleContent } from './CircleContent/CircleContent';
import { TextContent } from './TextContent/TextContent';
import { ImageContent } from './ImageContent/ImageContent';
import { Handles } from './Handles/Handles';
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
  const updateElement = useEditor((s) => s.updateElement);
  const dragStart = useRef<DragStart | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  if (!el) return null;
  // Hidden elements don't render at all.
  if (el.hidden) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    selectElement(id);
    if (el.locked) return;
    tx.begin();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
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
    updateElement(id, {
      x: dragStart.current.elX + dx,
      y: dragStart.current.elY + dy,
    });
  };

  const endDrag = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    dragStart.current = null;
    tx.end();
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // pointer already released
    }
  };

  const wrapperStyle: React.CSSProperties = {
    width: el.width,
    height: el.height,
    opacity: el.opacity,
    // Composite-only transform: translate handles position (was top/left),
    // rotate handles rotation. Both stay on the GPU during drag/rotate.
    transform: `translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg)`,
  };

  return (
    <S.Wrapper
      ref={wrapperRef}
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
      {el.kind === ELEMENT_KIND.IMAGE && <ImageContent el={el} />}
      {selected && !el.locked && <Handles id={el.id} wrapperRef={wrapperRef} />}
    </S.Wrapper>
  );
}
