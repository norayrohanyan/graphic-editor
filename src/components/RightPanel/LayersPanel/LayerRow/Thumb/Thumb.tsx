import { useLayoutEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useEditor } from '../../../../../store/editorStore';
import { ELEMENT_KIND, type Id } from '../../../../../types';
import * as S from './styles';

const THUMB_INNER = 22;

type Props = { id: Id };

export function Thumb({ id }: Props) {
  const visual = useEditor(
    useShallow((s) => {
      const el = s.elements.find((e) => e.id === id);
      if (!el) return null;
      return {
        kind: el.kind,
        fill: el.kind === ELEMENT_KIND.IMAGE ? null : el.fill,
        src: el.kind === ELEMENT_KIND.IMAGE ? el.src : null,
        fontWeight: el.kind === ELEMENT_KIND.TEXT ? el.fontWeight : 400,
      };
    }),
  );

  const boxRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const apply = () => {
      const el = useEditor.getState().elements.find((e) => e.id === id);
      const inner = boxRef.current?.firstElementChild as HTMLElement | undefined;
      if (!el || !inner) return;
      // Text thumb shows fixed — no per-element sizing.
      if (el.kind === ELEMENT_KIND.TEXT) return;

      const scale = Math.min(THUMB_INNER / el.width, THUMB_INNER / el.height);
      const w = Math.max(2, el.width * scale);
      const h = Math.max(2, el.height * scale);
      inner.style.width = `${w}px`;
      inner.style.height = `${h}px`;
      if (el.kind === ELEMENT_KIND.RECT) {
        inner.style.borderRadius = `${el.cornerRadius * scale}px`;
      }
    };
    apply();
    return useEditor.subscribe((state, prev) => {
      const a = state.elements.find((e) => e.id === id);
      const b = prev.elements.find((e) => e.id === id);
      if (a !== b) apply();
    });
  }, [id, visual?.kind]);

  if (!visual) return null;

  return (
    <S.Box ref={boxRef}>
      {visual.kind === ELEMENT_KIND.RECT && (
        <div style={{ background: visual.fill ?? undefined }} />
      )}
      {visual.kind === ELEMENT_KIND.CIRCLE && (
        <div style={{ background: visual.fill ?? undefined, borderRadius: '50%' }} />
      )}
      {visual.kind === ELEMENT_KIND.TEXT && (
        <span
          style={{
            color: visual.fill ?? undefined,
            fontWeight: visual.fontWeight,
            fontSize: 11,
            lineHeight: 1,
            letterSpacing: -0.3,
          }}
        >
          T
        </span>
      )}
      {visual.kind === ELEMENT_KIND.IMAGE && visual.src && (
        <img
          src={visual.src}
          alt=""
          style={{ objectFit: 'cover', borderRadius: 2 }}
        />
      )}
    </S.Box>
  );
}
