import type { CircleElement } from '../../../types';
import * as S from './styles';

type Props = { el: CircleElement };

export function CircleContent({ el }: Props) {
  return <S.Circle style={{ background: el.fill }} />;
}
