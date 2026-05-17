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
        width: el.width,
        height: el.height,
        fill: el.fill,
        cornerRadius: el.kind === ELEMENT_KIND.RECT ? el.cornerRadius : 0,
        fontWeight: el.kind === ELEMENT_KIND.TEXT ? el.fontWeight : 400,
      };
    }),
  );

  if (!visual) return null;

  const scale = Math.min(THUMB_INNER / visual.width, THUMB_INNER / visual.height);
  const w = Math.max(2, visual.width * scale);
  const h = Math.max(2, visual.height * scale);

  return (
    <S.Box>
      {visual.kind === ELEMENT_KIND.RECT && (
        <div
          style={{
            width: w,
            height: h,
            background: visual.fill,
            borderRadius: visual.cornerRadius * scale,
          }}
        />
      )}
      {visual.kind === ELEMENT_KIND.CIRCLE && (
        <div
          style={{
            width: w,
            height: h,
            background: visual.fill,
            borderRadius: '50%',
          }}
        />
      )}
      {visual.kind === ELEMENT_KIND.TEXT && (
        <span
          style={{
            color: visual.fill,
            fontWeight: visual.fontWeight,
            fontSize: 11,
            lineHeight: 1,
            letterSpacing: -0.3,
          }}
        >
          T
        </span>
      )}
    </S.Box>
  );
}
