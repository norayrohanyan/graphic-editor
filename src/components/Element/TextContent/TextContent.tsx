import { useEffect, useRef } from 'react';
import { useEditor } from '../../../store/editorStore';
import { anchoredResize } from '../../../lib/geometry';
import { ELEMENT_KIND, type TextElement } from '../../../types';
import * as S from './styles';

type Props = { el: TextElement };

export function TextContent({ el }: Props) {
  const measureRef = useRef<HTMLDivElement>(null);
  const updateElement = useEditor((s) => s.updateElement);

  useEffect(() => {
    const node = measureRef.current;
    if (!node) return;
    const fit = () => {
      const measured = node.offsetHeight;
      const cur = useEditor.getState().elements.find((e) => e.id === el.id);
      if (!cur || cur.kind !== ELEMENT_KIND.TEXT) return;
      if (Math.abs(measured - cur.height) < 0.5) return;
      // Anchor the local-top edge so the box grows down in its own frame.
      const next = anchoredResize(
        { x: cur.x, y: cur.y, width: cur.width, height: cur.height },
        cur.width,
        measured,
        { fx: 0.5, fy: 0 },
        cur.rotation,
      );
      updateElement(cur.id, { x: next.x, y: next.y, height: next.height });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    return () => observer.disconnect();
  }, [el.id, updateElement]);

  return (
    <S.Text
      ref={measureRef}
      style={{
        color: el.fill,
        fontSize: el.fontSize,
        fontFamily: el.fontFamily,
        fontWeight: el.fontWeight,
        textAlign: el.textAlign,
      }}
    >
      {el.text}
    </S.Text>
  );
}
