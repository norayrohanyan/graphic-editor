import { useLayoutEffect, useRef, useState } from 'react';
import { useEditor } from '../../store/editorStore';
import { useDomEvent } from '../../hooks/useDomEvent';
import { ArtboardLayer } from './ArtboardLayer/ArtboardLayer';
import { StatusBar } from './StatusBar/StatusBar';
import * as S from './styles';

const WHEEL_OPTS: AddEventListenerOptions = { passive: false };

export function CanvasArea() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const transformRef = useRef<HTMLDivElement>(null);

  const artboard = useEditor((s) => s.artboard);
  const setPan = useEditor((s) => s.setPan);
  const zoomIn = useEditor((s) => s.zoomIn);
  const zoomOut = useEditor((s) => s.zoomOut);
  const resetView = useEditor((s) => s.resetView);
  const zoomAt = useEditor((s) => s.zoomAt);
  const selectElement = useEditor((s) => s.selectElement);
  const deleteElement = useEditor((s) => s.deleteElement);

  const [spaceHeld, setSpaceHeld] = useState(false);
  const [panning, setPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  useLayoutEffect(() => {
    const apply = (zoom: number, pan: { x: number; y: number }) => {
      const el = transformRef.current;
      if (el) {
        el.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;
      }
    };
    const initial = useEditor.getState();
    apply(initial.zoom, initial.pan);
    return useEditor.subscribe((state, prev) => {
      if (state.zoom !== prev.zoom || state.pan !== prev.pan) {
        apply(state.zoom, state.pan);
      }
    });
  }, []);

  // Center the artboard once the viewport has measurable size.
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
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const sel = useEditor.getState().selectedId;
      if (sel) {
        e.preventDefault();
        deleteElement(sel);
      }
    }
    if (e.key === 'Escape') {
      if (useEditor.getState().selectedId) selectElement(null);
    }
    if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ' && !e.shiftKey) {
      e.preventDefault();
      useEditor.getState().undo();
    }
    if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ' && e.shiftKey) {
      e.preventDefault();
      useEditor.getState().redo();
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
    const { pan } = useEditor.getState();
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
        <S.TransformLayer ref={transformRef}>
          <ArtboardLayer />
        </S.TransformLayer>
      </S.Viewport>

      <StatusBar />
    </S.Workspace>
  );
}
