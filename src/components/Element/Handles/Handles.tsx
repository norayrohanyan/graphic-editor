import { memo, useRef, type RefObject } from 'react';
import { useEditor } from '../../../store/editorStore';
import { tx } from '../../../store/transactions';
import type { Id } from '../../../types';
import * as S from './styles';
import { rad2deg } from '../../../lib/geometry';
import { applyResize, endDrag, type Bounds, type ResizeDir } from './utils';

type Props = {
  id: Id;
  wrapperRef: RefObject<HTMLDivElement | null>;
};

const ROT_HANDLE_OFFSET = 28;

const HANDLES: { dir: ResizeDir; top: string; left: string; cursor: string }[] = [
  { dir: 'nw', top: '0',   left: '0',    cursor: 'nwse-resize' },
  { dir: 'n',  top: '0',   left: '50%',  cursor: 'ns-resize' },
  { dir: 'ne', top: '0',   left: '100%', cursor: 'nesw-resize' },
  { dir: 'e',  top: '50%', left: '100%', cursor: 'ew-resize' },
  { dir: 'se', top: '100%', left: '100%', cursor: 'nwse-resize' },
  { dir: 's',  top: '100%', left: '50%', cursor: 'ns-resize' },
  { dir: 'sw', top: '100%', left: '0',   cursor: 'nesw-resize' },
  { dir: 'w',  top: '50%', left: '0',   cursor: 'ew-resize' },
];

type ResizeStart = Bounds & {
  pointerX: number;
  pointerY: number;
  dir: ResizeDir;
  rotation: number;
};

type RotateStart = {
  startAngleDeg: number;
  startRotation: number;
};

export const Handles = memo(HandlesBase);

function HandlesBase({ id, wrapperRef }: Props) {
  const updateElement = useEditor((s) => s.updateElement);
  const resizeStart = useRef<ResizeStart | null>(null);
  const rotateStart = useRef<RotateStart | null>(null);

  const wrapperCenter = () => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
  };

  // ── Resize ───────────────────────────────────────────────────────────────
  const onResizeDown = (dir: ResizeDir) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const el = useEditor.getState().elements.find((x) => x.id === id);
    if (!el) return;
    tx.begin();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    resizeStart.current = {
      dir,
      pointerX: e.clientX,
      pointerY: e.clientY,
      x: el.x,
      y: el.y,
      width: el.width,
      height: el.height,
      rotation: el.rotation,
    };
  };

  const onResizeMove = (e: React.PointerEvent) => {
    const start = resizeStart.current;
    if (!start) return;
    const zoom = useEditor.getState().zoom;
    const dx = (e.clientX - start.pointerX) / zoom;
    const dy = (e.clientY - start.pointerY) / zoom;
    updateElement(id, applyResize(start, start.dir, dx, dy, e.shiftKey, start.rotation));
  };

  // ── Rotate ───────────────────────────────────────────────────────────────
  const onRotateDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const el = useEditor.getState().elements.find((x) => x.id === id);
    if (!el) return;
    const center = wrapperCenter();
    if (!center) return;
    tx.begin();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    rotateStart.current = {
      startAngleDeg: rad2deg(Math.atan2(e.clientY - center.cy, e.clientX - center.cx)),
      startRotation: el.rotation,
    };
  };

  const onRotateMove = (e: React.PointerEvent) => {
    const start = rotateStart.current;
    if (!start) return;
    const center = wrapperCenter();
    if (!center) return;
    const angle = rad2deg(Math.atan2(e.clientY - center.cy, e.clientX - center.cx));
    updateElement(id, {
      rotation: start.startRotation + (angle - start.startAngleDeg),
    });
  };

  const endResize = (e: React.PointerEvent) => {
    if (!resizeStart.current) return;
    endDrag(resizeStart, e);
    tx.end();
  };
  const endRotate = (e: React.PointerEvent) => {
    if (!rotateStart.current) return;
    endDrag(rotateStart, e);
    tx.end();
  };

  return (
    <>
      <S.RotateStem
        style={{ left: '50%', top: -ROT_HANDLE_OFFSET, height: ROT_HANDLE_OFFSET }}
      />
      <S.RotateHandle
        style={{ left: '50%', top: -ROT_HANDLE_OFFSET }}
        onPointerDown={onRotateDown}
        onPointerMove={onRotateMove}
        onPointerUp={endRotate}
        onPointerCancel={endRotate}
      />
      {HANDLES.map((h) => (
        <S.ResizeHandle
          key={h.dir}
          style={{ top: h.top, left: h.left, cursor: h.cursor }}
          onPointerDown={onResizeDown(h.dir)}
          onPointerMove={onResizeMove}
          onPointerUp={endResize}
          onPointerCancel={endResize}
        />
      ))}
    </>
  );
}
