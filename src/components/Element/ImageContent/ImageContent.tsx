import type { ImageElement } from '../../../types';
import * as S from './styles';

type Props = { el: ImageElement };

export function ImageContent({ el }: Props) {
  return <S.Image src={el.src} alt="" draggable={false} />;
}
