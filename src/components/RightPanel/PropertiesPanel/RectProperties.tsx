import { useEditor } from '../../../store/editorStore';
import { ELEMENT_KIND, type Id } from '../../../types';
import { NumberField } from './fields/NumberField';
import * as S from './styles';

type Props = { id: Id };

export function RectProperties({ id }: Props) {
  const updateElement = useEditor((s) => s.updateElement);
  const cornerRadius = useEditor((s) => {
    const el = s.elements.find((e) => e.id === id);
    return el?.kind === ELEMENT_KIND.RECT ? el.cornerRadius : 0;
  });

  return (
    <S.Section>
      <NumberField
        label="Corner Radius"
        value={cornerRadius}
        min={0}
        onChange={(cornerRadius) => updateElement(id, { cornerRadius })}
      />
    </S.Section>
  );
}
