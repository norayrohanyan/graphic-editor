import { ELEMENT_KIND, type CanvasElement } from '../../types';
import * as S from './styles';

type Props = { el: CanvasElement };

export function Element({ el }: Props) {
  const wrapper: React.CSSProperties = {
    left: el.x,
    top: el.y,
    width: el.width,
    height: el.height,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
  };

  switch (el.kind) {
    case ELEMENT_KIND.RECT:
      return (
        <S.Wrapper style={wrapper}>
          <S.Rect style={{ background: el.fill, borderRadius: el.cornerRadius }} />
        </S.Wrapper>
      );

    case ELEMENT_KIND.CIRCLE:
      return (
        <S.Wrapper style={wrapper}>
          <S.Circle style={{ background: el.fill }} />
        </S.Wrapper>
      );

    case ELEMENT_KIND.TEXT:
      return (
        <S.Wrapper style={wrapper}>
          <S.Text
            style={{
              color: el.fill,
              fontSize: el.fontSize,
              fontFamily: el.fontFamily,
              fontWeight: el.fontWeight,
              justifyContent:
                el.textAlign === 'center'
                  ? 'center'
                  : el.textAlign === 'right'
                    ? 'flex-end'
                    : 'flex-start',
              textAlign: el.textAlign,
            }}
          >
            {el.text}
          </S.Text>
        </S.Wrapper>
      );
  }
}
