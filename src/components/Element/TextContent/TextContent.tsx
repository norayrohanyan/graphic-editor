import type { TextElement } from '../../../types';
import * as S from './styles';

type Props = { el: TextElement };

export function TextContent({ el }: Props) {
  return (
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
  );
}
