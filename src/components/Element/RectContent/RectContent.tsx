import type { RectElement } from '../../../types';
import * as S from './styles';

type Props = { el: RectElement };

export function RectContent({ el }: Props) {
  return (
    <S.Rect style={{ background: el.fill, borderRadius: el.cornerRadius }} />
  );
}
