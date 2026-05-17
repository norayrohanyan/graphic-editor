import { useLayoutEffect, useRef, useState } from 'react';
import { useEditor } from '../../store/editorStore';
import { useDomEvent } from '../../hooks/useDomEvent';
import { Element } from '../Element/Element';
import * as S from './styles';

const WHEEL_OPTS: AddEventListenerOptions = { passive: false };

export function CanvasArea() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const zoom = useEditor((s) => s.zoom);
  const pan = useEditor((s) => s.pan);
  const artboard = useEditor((s) => s.artboard);
  const elements = useEditor((s) => s.elements);
  const setPan = useEditor((s) => s.setPan);
  const zoomIn = useEditor((s) => s.zoomIn);
  const zoomOut = useEditor((s) => s.zoomOut);
  const resetView = useEditor((s) => s.resetView);
  const zoomAt = useEditor((s) => s.zoomAt);

  const [spaceHeld, setSpaceHeld] = useState(false);
  const [panning, setPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPan({
      x: (r.width - artboard.width) / 2,
      y: (r.height - artboard.height) / 2,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useDomEvent<KeyboardEvent>('keydown', (e) => {
    const target = e.target as HTMLElement | null;
    const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
    if (typing) return;

    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      setSpaceHeld(true);
    }
    if ((e.metaKey || e.ctrlKey) && (e.key === '=' || e.key === '+')) {
      e.preventDefault();
      zoomIn();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === '-') {
      e.preventDefault();
      zoomOut();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === '0') {
      e.preventDefault();
      resetView();
    }
  });

  useDomEvent<KeyboardEvent>('keyup', (e) => {
    if (e.code === 'Space') setSpaceHeld(false);
  });

  useDomEvent<WheelEvent>(
    'wheel',
    (e) => {
      e.preventDefault();
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pivot = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      if (e.ctrlKey || e.metaKey) {
        const multiplier = Math.exp(-e.deltaY * 0.0015);
        zoomAt(multiplier, pivot);
      } else {
        const { pan: p, setPan: sp } = useEditor.getState();
        sp({ x: p.x - e.deltaX, y: p.y - e.deltaY });
      }
    },
    viewportRef,
    WHEEL_OPTS,
  );

  const isPanTrigger = (e: React.PointerEvent) =>
    e.button === 1 || (e.button === 0 && spaceHeld);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!isPanTrigger(e)) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!panning || !panStart.current) return;
    setPan({
      x: panStart.current.panX + (e.clientX - panStart.current.x),
      y: panStart.current.panY + (e.clientY - panStart.current.y),
    });
  };

  const endPan = (e: React.PointerEvent) => {
    if (!panning) return;
    setPanning(false);
    panStart.current = null;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // pointer may have been released already
    }
  };

  return (
    <S.Workspace>
      <S.Viewport
        ref={viewportRef}
        data-viewport="canvas"
        $panning={panning}
        $spaceHeld={spaceHeld}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPan}
        onPointerCancel={endPan}
      >
        <S.TransformLayer
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          <S.Artboard style={{ width: artboard.width, height: artboard.height }}>
            {elements.length === 0 && (
              <S.Empty>Your design starts here</S.Empty>
            )}
            {elements.map((el) => (
              <Element key={el.id} el={el} />
            ))}
          </S.Artboard>
        </S.TransformLayer>
      </S.Viewport>

      <S.StatusBar>
        <S.Size>
          {artboard.width} × {artboard.height} px
        </S.Size>
        <S.Hint>
          <kbd>Space</kbd> + drag to pan · <kbd>⌘</kbd> + scroll to zoom
        </S.Hint>
        <S.Zoom>
          <S.ZoomBtn title="Zoom out (⌘−)" onClick={zoomOut}>
            −
          </S.ZoomBtn>
          <S.ZoomValue title="Fit (⌘0)" onClick={resetView}>
            {Math.round(zoom * 100)}%
          </S.ZoomValue>
          <S.ZoomBtn title="Zoom in (⌘+)" onClick={zoomIn}>
            +
          </S.ZoomBtn>
        </S.Zoom>
      </S.StatusBar>
    </S.Workspace>
  );
}
